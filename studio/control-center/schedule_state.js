const { google } = require('googleapis');
const { ChannelsDAO, ChannelScheduleState, YouTubeAuth } = require('./db');
const { getOAuthClient } = require('./youtube_client');

const IST_TIMEZONE = 'Asia/Kolkata';
const IST_OFFSET_MINUTES = 5 * 60 + 30; // +05:30 fixed (no DST)
const STAGGER_STEP_MINUTES = 5;

// Base fixed publish slots in IST (minutes since midnight IST)
// 4:30 AM, 8:30 AM, 10:30 PM IST
const FIXED_SLOTS_IST = [
  { hour: 4, minute: 30, label: '04:30' },
  { hour: 8, minute: 30, label: '08:30' },
  { hour: 22, minute: 30, label: '22:30' }
];

function getOrderedChannelIds() {
  const channels = ChannelsDAO.getAll({ status: 'all' });
  // Deterministic order: default channel first, then created_at ASC, then id ASC
  return [...channels]
    .sort((a, b) => {
      if ((b.is_default ? 1 : 0) !== (a.is_default ? 1 : 0)) {
        return (b.is_default ? 1 : 0) - (a.is_default ? 1 : 0);
      }
      const ca = String(a.created_at || '');
      const cb = String(b.created_at || '');
      if (ca !== cb) return ca.localeCompare(cb);
      return String(a.id || '').localeCompare(String(b.id || ''));
    })
    .map(c => c.id);
}

/**
 * Ensures a channel has a persistent entry in channel_schedule_state with a
 * deterministic staggered minute offset (0, 5, 10, 15, ... based on channel index).
 */
function ensureChannelScheduleState(channelKey) {
  const ch = channelKey ? ChannelsDAO.get(channelKey) : ChannelsDAO.getDefault();
  const resolvedId = channelKey || ch?.id || 'anymyn-finance';

  const existing = ChannelScheduleState.get(resolvedId);
  if (existing) {
    if (!existing.youtube_channel_id && ch?.youtube_channel_id) {
      return ChannelScheduleState.upsert({
        channel_id: resolvedId,
        youtube_channel_id: ch.youtube_channel_id
      });
    }
    return existing;
  }

  const orderedIds = getOrderedChannelIds();
  const idx = orderedIds.indexOf(resolvedId);
  const staggerMinutes = idx >= 0
    ? idx * STAGGER_STEP_MINUTES
    : orderedIds.length * STAGGER_STEP_MINUTES;

  return ChannelScheduleState.upsert({
    channel_id: resolvedId,
    youtube_channel_id: ch?.youtube_channel_id || null,
    last_scheduled_at: null,
    stagger_minutes: staggerMinutes,
    synced_from_youtube_at: null
  });
}

function formatIst(isoStr) {
  if (!isoStr) return null;
  try {
    return new Date(isoStr).toLocaleString('en-US', {
      timeZone: IST_TIMEZONE,
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    }) + ' IST';
  } catch (_) {
    return isoStr;
  }
}

/**
 * Computes the next free fixed publish slot strictly greater than:
 *   anchor = max(now + 30 minutes, last_scheduled_at + 1 minute)
 * in IST (Asia/Kolkata), using fixed slots 4:30 AM, 8:30 AM, 10:30 PM IST
 * plus the channel's staggered minute offset.
 */
function computeNextFreeSlot({
  channelKey = null,
  now = new Date(),
  lastScheduledAt = null,
  staggerMinutes = 0
} = {}) {
  const nowMs = now instanceof Date ? now.getTime() : new Date(now).getTime();
  if (isNaN(nowMs)) {
    throw new Error('Invalid `now` timestamp passed to computeNextFreeSlot.');
  }

  const minFromNowMs = nowMs + 30 * 60 * 1000;
  let anchorMs = minFromNowMs;

  let normalizedLastScheduledAt = null;
  let lastScheduledMs = null;
  if (lastScheduledAt) {
    const lastDate = new Date(lastScheduledAt);
    if (!isNaN(lastDate.getTime())) {
      lastScheduledMs = lastDate.getTime();
      normalizedLastScheduledAt = lastDate.toISOString();
      const minFromLastMs = lastScheduledMs + 1 * 60 * 1000;
      if (minFromLastMs > anchorMs) {
        anchorMs = minFromLastMs;
      }
    }
  }

  const safeStagger = Number.isFinite(Number(staggerMinutes))
    ? Math.max(0, Math.round(Number(staggerMinutes)))
    : 0;

  // Shift anchor into IST wall-clock coordinates using UTC getters
  const anchorIst = new Date(anchorMs + IST_OFFSET_MINUTES * 60 * 1000);
  const year = anchorIst.getUTCFullYear();
  const month = anchorIst.getUTCMonth();
  const day = anchorIst.getUTCDate();

  let chosenMs = null;
  let chosenSlotLabel = null;

  for (let dayOffset = 0; dayOffset <= 2 && chosenMs === null; dayOffset++) {
    for (const slot of FIXED_SLOTS_IST) {
      const baseMinutesIst = slot.hour * 60 + slot.minute;
      const slotMinutesIst = baseMinutesIst + safeStagger;
      // Convert IST wall-clock back to UTC epoch ms
      const baseUtcMs = Date.UTC(year, month, day + dayOffset, 0, baseMinutesIst - IST_OFFSET_MINUTES, 0, 0);
      const candidateUtcMs = baseUtcMs + safeStagger * 60 * 1000;
      const afterAnchor = candidateUtcMs > anchorMs;
      // Prevent re-using the same base slot window if an un-staggered upload already occupies it
      const afterLastBaseSlot = lastScheduledMs === null || baseUtcMs > lastScheduledMs;
      if (afterAnchor && afterLastBaseSlot) {
        chosenMs = candidateUtcMs;
        const totalMinWrapped = ((slotMinutesIst % 1440) + 1440) % 1440;
        const hh = String(Math.floor(totalMinWrapped / 60)).padStart(2, '0');
        const mm = String(totalMinWrapped % 60).padStart(2, '0');
        chosenSlotLabel = `${hh}:${mm}`;
        break;
      }
    }
  }

  const scheduledDate = new Date(chosenMs);
  const isoString = scheduledDate.toISOString();
  const chosenIst = new Date(chosenMs + IST_OFFSET_MINUTES * 60 * 1000);
  const yyyy = chosenIst.getUTCFullYear();
  const mm = String(chosenIst.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(chosenIst.getUTCDate()).padStart(2, '0');

  return {
    channelKey,
    isoString,
    scheduledDate: `${yyyy}-${mm}-${dd}`,
    scheduledTime: chosenSlotLabel,
    timezone: IST_TIMEZONE,
    istDisplay: formatIst(isoString),
    anchorIso: new Date(anchorMs).toISOString(),
    lastScheduledAt: normalizedLastScheduledAt,
    staggerMinutes: safeStagger
  };
}

/**
 * Fallback sync: queries the YouTube Data API v3 for a channel's latest scheduled
 * video (`status.publishAt`) and persists it as `last_scheduled_at` (or `null` if none exist).
 */
async function syncChannelLastScheduledFromYouTube({ channelKey, port = 4242 } = {}) {
  const state = ensureChannelScheduleState(channelKey);
  const resolvedId = state.channel_id;
  const oauth2Client = getOAuthClient(port, resolvedId);

  if (!oauth2Client) {
    return {
      synced: false,
      reason: 'not_connected',
      channelId: resolvedId,
      lastScheduledAt: state.last_scheduled_at || null,
      staggerMinutes: state.stagger_minutes
    };
  }

  const youtube = google.youtube({ version: 'v3', auth: oauth2Client });
  const nowIso = new Date().toISOString();

  // 1. Get authenticated channel's uploads playlist
  const chRes = await youtube.channels.list({
    part: ['contentDetails'],
    mine: true
  });

  const channelItem = chRes.data?.items?.[0];
  const uploadsPlaylistId = channelItem?.contentDetails?.relatedPlaylists?.uploads;
  const ytChannelId = channelItem?.id || state.youtube_channel_id || YouTubeAuth.get(resolvedId)?.channel_id || null;

  if (!uploadsPlaylistId) {
    ChannelScheduleState.upsert({
      channel_id: resolvedId,
      youtube_channel_id: ytChannelId,
      last_scheduled_at: null,
      stagger_minutes: state.stagger_minutes,
      synced_from_youtube_at: nowIso
    });
    return {
      synced: true,
      channelId: resolvedId,
      youtubeChannelId: ytChannelId,
      lastScheduledAt: null,
      staggerMinutes: state.stagger_minutes,
      syncedFromYoutubeAt: nowIso
    };
  }

  // 2. Collect recent video IDs from uploads playlist (scheduled videos are at the top)
  const videoIds = [];
  let nextPageToken = null;
  let pageCount = 0;

  do {
    pageCount++;
    const plRes = await youtube.playlistItems.list({
      playlistId: uploadsPlaylistId,
      part: ['contentDetails'],
      maxResults: 50,
      pageToken: nextPageToken || undefined
    });
    const items = plRes.data?.items || [];
    for (const item of items) {
      const vid = item.contentDetails?.videoId;
      if (vid) videoIds.push(vid);
    }
    nextPageToken = plRes.data?.nextPageToken;
  } while (nextPageToken && pageCount < 4); // Scan up to 200 most recent uploads

  // 3. Batch fetch status.publishAt for those videos
  let latestPublishAtMs = null;
  let latestPublishAtIso = null;
  let scheduledCount = 0;

  for (let i = 0; i < videoIds.length; i += 50) {
    const batch = videoIds.slice(i, i + 50);
    const vRes = await youtube.videos.list({
      part: ['status'],
      id: batch
    });
    const vItems = vRes.data?.items || [];
    for (const v of vItems) {
      const publishAt = v.status?.publishAt;
      if (!publishAt) continue;
      const ms = new Date(publishAt).getTime();
      if (isNaN(ms)) continue;
      scheduledCount++;
      if (latestPublishAtMs === null || ms > latestPublishAtMs) {
        latestPublishAtMs = ms;
        latestPublishAtIso = new Date(ms).toISOString();
      }
    }
  }

  const updated = ChannelScheduleState.upsert({
    channel_id: resolvedId,
    youtube_channel_id: ytChannelId,
    last_scheduled_at: latestPublishAtIso,
    stagger_minutes: state.stagger_minutes,
    synced_from_youtube_at: nowIso
  });

  return {
    synced: true,
    channelId: resolvedId,
    youtubeChannelId: ytChannelId,
    lastScheduledAt: updated.last_scheduled_at,
    staggerMinutes: updated.stagger_minutes,
    syncedFromYoutubeAt: updated.synced_from_youtube_at,
    scheduledVideosFound: scheduledCount
  };
}

/**
 * Returns the next free IST publish slot for a channel.
 * If no `last_scheduled_at` has been saved or synced yet, attempts a one-time
 * fallback sync against the YouTube Data API first.
 */
async function getNextFreeSlotForChannel({
  channelKey,
  port = 4242,
  syncIfMissing = true,
  now = new Date()
} = {}) {
  let state = ensureChannelScheduleState(channelKey);
  let syncedFromYouTube = false;
  let syncError = null;

  if (syncIfMissing && !state.last_scheduled_at && !state.synced_from_youtube_at) {
    try {
      const syncRes = await syncChannelLastScheduledFromYouTube({
        channelKey: state.channel_id,
        port
      });
      syncedFromYouTube = Boolean(syncRes.synced);
      state = ChannelScheduleState.get(state.channel_id) || state;
    } catch (err) {
      syncError = err.message;
      console.warn(`[Schedule State] YouTube fallback sync failed for "${state.channel_id}":`, err.message);
    }
  }

  const slot = computeNextFreeSlot({
    channelKey: state.channel_id,
    now,
    lastScheduledAt: state.last_scheduled_at,
    staggerMinutes: state.stagger_minutes
  });

  return {
    ...slot,
    syncedFromYouTube,
    syncError,
    syncedFromYoutubeAt: state.synced_from_youtube_at || null
  };
}

/**
 * Updates `last_scheduled_at` for a channel ONLY after YouTube confirms a video
 * has been scheduled with `publishAt`. Keeps the latest timestamp so the queue
 * pointer never moves backwards if an earlier slot is manually scheduled.
 */
function recordScheduledPublish({ channelKey, publishAt }) {
  if (!publishAt) return null;
  const parsed = new Date(publishAt);
  if (isNaN(parsed.getTime())) {
    throw new Error(`Invalid publishAt timestamp: ${publishAt}`);
  }
  const confirmedIso = parsed.toISOString();
  const state = ensureChannelScheduleState(channelKey);

  const existingMs = state.last_scheduled_at ? new Date(state.last_scheduled_at).getTime() : null;
  const nextIso = existingMs !== null && !isNaN(existingMs) && existingMs > parsed.getTime()
    ? new Date(existingMs).toISOString()
    : confirmedIso;

  return ChannelScheduleState.setLastScheduledAt(state.channel_id, nextIso, state.youtube_channel_id);
}

/**
 * Returns schedule queue state for all channels (auto-initializing missing entries
 * with deterministic stagger offsets).
 */
function getAllChannelScheduleStates({ now = new Date() } = {}) {
  const orderedIds = getOrderedChannelIds();
  return orderedIds.map((channelId) => {
    const ch = ChannelsDAO.get(channelId);
    const state = ensureChannelScheduleState(channelId);
    const nextSlot = computeNextFreeSlot({
      channelKey: channelId,
      now,
      lastScheduledAt: state.last_scheduled_at,
      staggerMinutes: state.stagger_minutes
    });
    return {
      channelId,
      channelName: ch?.name || channelId,
      youtubeChannelId: state.youtube_channel_id || ch?.youtube_channel_id || null,
      lastScheduledAt: state.last_scheduled_at || null,
      lastScheduledAtIst: formatIst(state.last_scheduled_at),
      staggerMinutes: state.stagger_minutes,
      syncedFromYoutubeAt: state.synced_from_youtube_at || null,
      updatedAt: state.updated_at,
      nextFreeSlot: nextSlot
    };
  });
}

module.exports = {
  IST_TIMEZONE,
  IST_OFFSET_MINUTES,
  STAGGER_STEP_MINUTES,
  FIXED_SLOTS_IST,
  ensureChannelScheduleState,
  computeNextFreeSlot,
  syncChannelLastScheduledFromYouTube,
  getNextFreeSlotForChannel,
  recordScheduledPublish,
  getAllChannelScheduleStates
};
