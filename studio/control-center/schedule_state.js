const { google } = require('googleapis');
const { ChannelsDAO, ChannelScheduleState, YouTubeAuth } = require('./db');
const { getOAuthClient } = require('./youtube_client');

const IST_TIMEZONE = 'Asia/Kolkata';
const NY_TIMEZONE = 'America/New_York';
const IST_OFFSET_MINUTES = 5 * 60 + 30; // +05:30 fixed (no DST)
const STAGGER_STEP_MINUTES = 5;

// Base fixed publish slots in US Eastern Time (America/New_York, DST-aware!):
//   15:00 ET (3:00 PM) = 20:00 UTC in EST (winter) / 19:00 UTC in EDT (summer) — UK Prime + US afternoon
//   18:00 ET (6:00 PM) = 23:00 UTC in EST / 22:00 UTC in EDT — US East Coast Prime
//   20:00 ET (8:00 PM) = 01:00 UTC next day in EST / 00:00 UTC in EDT — US Coast-to-Coast Prime
const FIXED_SLOTS_NY = [
  { hour: 15, minute: 0, label: '15:00' },
  { hour: 18, minute: 0, label: '18:00' },
  { hour: 20, minute: 0, label: '20:00' }
];
// Kept exported for backwards compatibility with any external callers
const FIXED_SLOTS_IST = [
  { hour: 1, minute: 30, label: '01:30' },
  { hour: 4, minute: 30, label: '04:30' },
  { hour: 6, minute: 30, label: '06:30' }
];

const _nyPartsFmt = new Intl.DateTimeFormat('en-US', {
  timeZone: NY_TIMEZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false
});

function getTzParts(date, timeZone = NY_TIMEZONE) {
  const fmt = timeZone === NY_TIMEZONE ? _nyPartsFmt : new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });
  const out = {};
  for (const p of fmt.formatToParts(date)) {
    if (p.type !== 'literal') out[p.type] = Number(p.value);
  }
  // Intl can return hour 24 at midnight in some locales
  if (out.hour === 24) out.hour = 0;
  return out;
}

/**
 * Converts a wall-clock date/time in an IANA timezone (DST-aware) to UTC epoch ms.
 */
function zonedWallTimeToUtcMs(year, month1, day, hour, minute, timeZone = NY_TIMEZONE) {
  const guessUtc = Date.UTC(year, month1 - 1, day, hour, minute, 0, 0);
  const parts = getTzParts(new Date(guessUtc), timeZone);
  const asIfUtc = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, 0, 0);
  const offsetMs = asIfUtc - guessUtc;
  let candidate = guessUtc - offsetMs;
  // Re-evaluate once to handle exact DST boundary transitions cleanly
  const verify = getTzParts(new Date(candidate), timeZone);
  const verifyAsUtc = Date.UTC(verify.year, verify.month - 1, verify.day, verify.hour, verify.minute, 0, 0);
  candidate -= (verifyAsUtc - guessUtc);
  return candidate;
}

/**
 * Returns true if the timestamp falls in banned India-feed publish windows:
 *   08:00–09:00 IST (02:30–03:30 UTC) — India morning commute
 *   22:00–23:00 IST (16:30–17:30 UTC) — India late-night peak
 */
function isBannedIndiaSlotUtc(isoOrDate) {
  const d = isoOrDate instanceof Date ? isoOrDate : new Date(isoOrDate);
  if (isNaN(d.getTime())) return false;
  const ist = new Date(d.getTime() + IST_OFFSET_MINUTES * 60 * 1000);
  const mins = ist.getUTCHours() * 60 + ist.getUTCMinutes();
  return (mins >= 8 * 60 && mins < 9 * 60) || (mins >= 22 * 60 && mins < 23 * 60);
}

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
 * in IST (Asia/Kolkata), using US/UK prime slots 1:30 AM, 4:30 AM, 6:30 AM IST
 * (3:00 PM EST / 8:00 PM GMT, 6:00 PM EST, 8:00 PM EST / 5:00 PM PST)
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

  // Evaluate anchor in America/New_York wall-clock coordinates (DST-aware!)
  const anchorNy = getTzParts(new Date(anchorMs), NY_TIMEZONE);

  let chosenMs = null;
  let chosenSlotLabel = null;

  for (let dayOffset = 0; dayOffset <= 3 && chosenMs === null; dayOffset++) {
    const baseDayUtc = new Date(Date.UTC(anchorNy.year, anchorNy.month - 1, anchorNy.day + dayOffset, 12, 0, 0));
    const y = baseDayUtc.getUTCFullYear();
    const m = baseDayUtc.getUTCMonth() + 1;
    const d = baseDayUtc.getUTCDate();
    for (const slot of FIXED_SLOTS_NY) {
      const baseUtcMs = zonedWallTimeToUtcMs(y, m, d, slot.hour, slot.minute, NY_TIMEZONE);
      const candidateUtcMs = baseUtcMs + safeStagger * 60 * 1000;
      const afterAnchor = candidateUtcMs > anchorMs;
      // Prevent re-using the same base slot window if an un-staggered upload already occupies it
      const afterLastBaseSlot = lastScheduledMs === null || baseUtcMs > lastScheduledMs;
      if (afterAnchor && afterLastBaseSlot) {
        chosenMs = candidateUtcMs;
        const chosenNyParts = getTzParts(new Date(candidateUtcMs), NY_TIMEZONE);
        chosenSlotLabel = `${String(chosenNyParts.hour).padStart(2, '0')}:${String(chosenNyParts.minute).padStart(2, '0')}`;
        break;
      }
    }
  }

  const scheduledDate = new Date(chosenMs);
  const isoString = scheduledDate.toISOString();
  const chosenNy = getTzParts(scheduledDate, NY_TIMEZONE);
  const yyyy = chosenNy.year;
  const mm = String(chosenNy.month).padStart(2, '0');
  const dd = String(chosenNy.day).padStart(2, '0');

  return {
    channelKey,
    isoString,
    scheduledDate: `${yyyy}-${mm}-${dd}`,
    scheduledTime: chosenSlotLabel,
    timezone: NY_TIMEZONE,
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
  NY_TIMEZONE,
  IST_OFFSET_MINUTES,
  STAGGER_STEP_MINUTES,
  FIXED_SLOTS_IST,
  FIXED_SLOTS_NY,
  isBannedIndiaSlotUtc,
  ensureChannelScheduleState,
  computeNextFreeSlot,
  syncChannelLastScheduledFromYouTube,
  getNextFreeSlotForChannel,
  recordScheduledPublish,
  getAllChannelScheduleStates
};
