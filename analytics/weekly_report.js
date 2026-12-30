#!/usr/bin/env node
/**
 * ANYMYN4 — Weekly Closed-Loop US/UK Analytics Scorer
 *
 * Ranks every channel and recent Short strictly by Tier-1 US/UK/CA/AU share,
 * Average Percentage Viewed (APV), and subscribers per 1,000 views so topic
 * selection compounds on real winners instead of chasing raw India views.
 *
 * Usage:
 *   node analytics/weekly_report.js
 *   node analytics/weekly_report.js --days 14 --json
 *   node analytics/weekly_report.js --days 28 --out analytics/weekly_report_latest.md
 */

'use strict';

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const { google } = require(path.join(ROOT_DIR, 'studio/control-center/node_modules/googleapis'));
const { ChannelsDAO, YouTubeVideos } = require(path.join(ROOT_DIR, 'studio/control-center/db'));
const { getOAuthClient } = require(path.join(ROOT_DIR, 'studio/control-center/youtube_client'));

const TIER1_COUNTRIES = new Set(['US', 'GB', 'CA', 'AU']);

function parseArgs(argv) {
  const out = { days: 28, channel: null, json: false, outFile: null };
  for (let i = 0; i < argv.length; i++) {
    const t = argv[i];
    if (t === '--days' && argv[i + 1]) {
      out.days = Math.max(1, Math.min(365, Number(argv[++i]) || 28));
    } else if (t === '--channel' && argv[i + 1]) {
      out.channel = argv[++i];
    } else if (t === '--out' && argv[i + 1]) {
      out.outFile = argv[++i];
    } else if (t === '--json') {
      out.json = true;
    }
  }
  return out;
}

function getDateRange(days) {
  const end = new Date();
  end.setDate(end.getDate() - 1); // Account for YouTube Analytics reporting lag
  const start = new Date(end);
  start.setDate(end.getDate() - (days - 1));
  const fmt = (d) => d.toISOString().split('T')[0];
  return { startDate: fmt(start), endDate: fmt(end) };
}

function rowsToObjects(res) {
  const headers = (res?.data?.columnHeaders || []).map((c) => c.name);
  return (res?.data?.rows || []).map((row) => {
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h] = row[idx];
    });
    return obj;
  });
}

function classifyTier(v) {
  const views = Number(v.views || 0);
  const apv = Number(v.averageViewPercentage || 0);
  const subs = Number(v.subscribersGained || 0);
  if (views < 50) return 'TEST';
  if ((views >= 250 && apv >= 65) || (subs >= 1 && apv >= 55)) return 'WINNER';
  if (apv >= 60) return 'PROMISING';
  if (views >= 100 && apv < 45) return 'WEAK';
  return 'STEADY';
}

function median(nums) {
  if (!nums.length) return 0;
  const s = [...nums].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

async function queryChannelReport(channel, startDate, endDate) {
  const oauth2Client = getOAuthClient(4242, channel.id);
  if (!oauth2Client) {
    return { channelId: channel.id, channelName: channel.name, connected: false, error: 'Not connected' };
  }

  const ytAnalytics = google.youtubeAnalytics({ version: 'v2', auth: oauth2Client });

  // 1. Country breakdown
  const geoRes = await ytAnalytics.reports.query({
    ids: 'channel==MINE',
    startDate,
    endDate,
    dimensions: 'country',
    metrics: 'views,estimatedMinutesWatched,averageViewPercentage,subscribersGained',
    sort: '-views',
    maxResults: 50
  });
  const geoRows = rowsToObjects(geoRes);

  let totalViews = 0;
  let tier1Views = 0;
  let usViews = 0;
  let ukViews = 0;
  let inViews = 0;
  let totalSubs = 0;
  for (const r of geoRows) {
    const v = Number(r.views || 0);
    const c = String(r.country || '').toUpperCase();
    totalViews += v;
    totalSubs += Number(r.subscribersGained || 0);
    if (TIER1_COUNTRIES.has(c)) tier1Views += v;
    if (c === 'US') usViews += v;
    if (c === 'GB') ukViews += v;
    if (c === 'IN') inViews += v;
  }

  // 2. Per-video metrics (try engagedViews first, fallback cleanly if unsupported)
  let videoRows = [];
  try {
    const vRes = await ytAnalytics.reports.query({
      ids: 'channel==MINE',
      startDate,
      endDate,
      dimensions: 'video',
      metrics: 'views,engagedViews,estimatedMinutesWatched,averageViewDuration,averageViewPercentage,subscribersGained,likes,comments,shares',
      sort: '-views',
      maxResults: 30
    });
    videoRows = rowsToObjects(vRes);
  } catch (_) {
    const vRes = await ytAnalytics.reports.query({
      ids: 'channel==MINE',
      startDate,
      endDate,
      dimensions: 'video',
      metrics: 'views,estimatedMinutesWatched,averageViewDuration,averageViewPercentage,subscribersGained,likes,comments,shares',
      sort: '-views',
      maxResults: 30
    });
    videoRows = rowsToObjects(vRes);
  }

  const videos = videoRows.map((v) => {
    const dbVid = YouTubeVideos.get(v.video);
    const views = Number(v.views || 0);
    const likes = Number(v.likes || 0);
    const comments = Number(v.comments || 0);
    const shares = Number(v.shares || 0);
    const subs = Number(v.subscribersGained || 0);
    const enriched = {
      videoId: v.video,
      title: dbVid?.title || v.video,
      publishedAt: dbVid?.published_at || null,
      views,
      engagedViews: v.engagedViews !== undefined ? Number(v.engagedViews) : null,
      avgViewDurationSec: Number(v.averageViewDuration || 0),
      averageViewPercentage: Number(Number(v.averageViewPercentage || 0).toFixed(1)),
      subscribersGained: subs,
      subsPer1k: views > 0 ? Number(((subs / views) * 1000).toFixed(2)) : 0,
      engagementPct: views > 0 ? Number((((likes + comments + shares) / views) * 100).toFixed(2)) : 0,
      likes,
      comments,
      shares
    };
    enriched.tier = classifyTier(enriched);
    return enriched;
  });

  const tier1Pct = totalViews > 0 ? Number(((tier1Views / totalViews) * 100).toFixed(1)) : 0;
  const usPct = totalViews > 0 ? Number(((usViews / totalViews) * 100).toFixed(1)) : 0;
  const ukPct = totalViews > 0 ? Number(((ukViews / totalViews) * 100).toFixed(1)) : 0;
  const inPct = totalViews > 0 ? Number(((inViews / totalViews) * 100).toFixed(1)) : 0;
  const medianApv = Number(median(videos.filter((x) => x.views >= 25).map((x) => x.averageViewPercentage)).toFixed(1));
  const winners = videos.filter((v) => v.tier === 'WINNER');
  const weak = videos.filter((v) => v.tier === 'WEAK');

  // Composite score prioritizes Tier-1 share (50%), median APV (35%), and subs/1k (15%)
  const subsPer1kChannel = totalViews > 0 ? (totalSubs / totalViews) * 1000 : 0;
  const compositeScore = Number((tier1Pct * 0.5 + Math.min(100, medianApv) * 0.35 + Math.min(20, subsPer1kChannel * 2) * 0.75).toFixed(1));

  return {
    channelId: channel.id,
    channelName: channel.name,
    connected: true,
    startDate,
    endDate,
    totals: {
      views: totalViews,
      subscribersGained: totalSubs,
      tier1Views,
      tier1Pct,
      usPct,
      ukPct,
      inPct,
      medianApv,
      subsPer1k: Number(subsPer1kChannel.toFixed(2))
    },
    compositeScore,
    winners: winners.slice(0, 5),
    promising: videos.filter((v) => v.tier === 'PROMISING').slice(0, 5),
    weak: weak.slice(0, 5),
    topVideos: videos.slice(0, 15)
  };
}

function formatMarkdown(report) {
  const lines = [];
  lines.push(`# ANYMYN4 Weekly US/UK Analytics Report`);
  lines.push(`Range: **${report.startDate}** to **${report.endDate}** (${report.days}d)`);
  lines.push('');
  lines.push(`## Channel Scorecard (Ranked by US/UK/CA/AU Share + Retention)`);
  lines.push('');
  lines.push(`| Rank | Channel | Score | Views | US+UK+CA+AU % | US % | UK % | India % | Median APV | Subs/1k |`);
  lines.push(`| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |`);
  report.channels.forEach((ch, idx) => {
    if (!ch.connected) {
      lines.push(`| ${idx + 1} | **${ch.channelName}** | — | — | — | — | — | — | — | *(error: ${ch.error})* |`);
      return;
    }
    const t = ch.totals;
    lines.push(
      `| ${idx + 1} | **${ch.channelName}** | **${ch.compositeScore}** | ${t.views.toLocaleString()} | **${t.tier1Pct}%** | ${t.usPct}% | ${t.ukPct}% | ${t.inPct}% | ${t.medianApv}% | ${t.subsPer1k} |`
    );
  });
  lines.push('');

  for (const ch of report.channels) {
    if (!ch.connected) continue;
    lines.push(`## ${ch.channelName} (\`${ch.channelId}\`)`);
    if (ch.winners.length) {
      lines.push(`- **Winners (repeat this hook/format):**`);
      ch.winners.forEach((w) => {
        lines.push(`  - \`${w.title}\` — ${w.views} views, **${w.averageViewPercentage}% APV**, ${w.subscribersGained} subs (${w.videoId})`);
      });
    } else if (ch.promising.length) {
      lines.push(`- **Promising (strong retention — test sharper US/UK hook):**`);
      ch.promising.forEach((p) => {
        lines.push(`  - \`${p.title}\` — ${p.views} views, **${p.averageViewPercentage}% APV** (${p.videoId})`);
      });
    } else {
      lines.push(`- *No clear Winner yet in this window — keep posting in US/UK prime slots & compare 14-day APV.*`);
    }
    if (ch.weak.length) {
      lines.push(`- **Weak (tighten hook or drop angle):**`);
      ch.weak.slice(0, 3).forEach((w) => {
        lines.push(`  - \`${w.title}\` — ${w.views} views, ${w.averageViewPercentage}% APV (${w.videoId})`);
      });
    }
    lines.push('');
  }
  return lines.join('\n');
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const { startDate, endDate } = getDateRange(args.days);
  const allChannels = ChannelsDAO.getAll({ status: 'active' });
  const targets = args.channel ? allChannels.filter((c) => c.id === args.channel) : allChannels;

  const results = [];
  for (const ch of targets) {
    try {
      results.push(await queryChannelReport(ch, startDate, endDate));
    } catch (err) {
      results.push({ channelId: ch.id, channelName: ch.name, connected: false, error: err.message });
    }
  }

  results.sort((a, b) => (b.compositeScore || -1) - (a.compositeScore || -1));
  const payload = { generatedAt: new Date().toISOString(), days: args.days, startDate, endDate, channels: results };

  if (args.outFile) {
    const outPath = path.isAbsolute(args.outFile) ? args.outFile : path.join(ROOT_DIR, args.outFile);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, args.outFile.endsWith('.json') ? JSON.stringify(payload, null, 2) : formatMarkdown(payload), 'utf8');
  }

  if (args.json) {
    console.log(JSON.stringify(payload, null, 2));
  } else {
    console.log(formatMarkdown(payload));
  }
}

main().catch((err) => {
  console.error('Weekly report failed:', err.message);
  process.exit(1);
});
