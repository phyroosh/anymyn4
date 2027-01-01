# ANYMYN4 — Automated 60 FPS YouTube Video Engine & Studio Control Center

A self-contained multi-channel YouTube production engine built on **Remotion 4 (`60 FPS`)**, **Gemini 3.8 Flash TTS**, **Whisper word-level alignment + `.srt` captions**, **real-world stock media sourcing**, and a **local Express + React YouTube Control Center** (`http://127.0.0.1:4242`).

Every video follows the ANYMYN editorial direction exemplified by [`src/howMoneyWorksTest/`](src/howMoneyWorksTest/HowMoneyWorksVideo.tsx): alternating **Luminance Pendulum** canvases (`dark` / `light` / `accent`), the **4-Typeface Engine** (`authority` / `prestige` / `human` / `monument`), optical transitions, beat-locked kinetic word slams, and `-13.5 LUFS` mastered audio.

> [!IMPORTANT]
> **Security Note:** This repository never commits secrets, OAuth tokens, API keys, SQLite databases (`*.db`), `client_secret*.json`, or heavy rendered `.mp4`/`.mp3`/`.wav` files. See [Security & Cross-Machine Cloning](#security--cross-machine-cloning) before pushing changes.

---

## Table of Contents
- [Channels & Voice Lock](#channels--voice-lock)
- [Prerequisites](#prerequisites)
- [Quick Start (Fresh Clone)](#quick-start-fresh-clone)
- [Repository Structure](#repository-structure)
- [End-to-End Video Production Pipeline](#end-to-end-video-production-pipeline)
- [Local Studio Control Center & YouTube Scheduling](#local-studio-control-center--youtube-scheduling)
- [Editing Direction & Design Grammar](#editing-direction--design-grammar)
- [Agent Skills (`.agents/skills/`)](#agent-skills-agentsskills)
- [Security & Cross-Machine Cloning](#security--cross-machine-cloning)

---

## Channels & Voice Lock

Secret-free channel definitions live in [`studio/config/channels_registry.json`](studio/config/channels_registry.json). All 5 channels target **US/UK English (`en` / `en-US`)** audiences and lock both YouTube categories and Gemini TTS voices per channel:

| Channel Key | Name | Niche | Category ID | Accent | Fixed Gemini Voice | US/UK Audience Anchors |
| :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| `anymyn-finance` | **Green Matter** | Personal Finance | `27` (Education) | `#085B3A` | `en-us-koda` | `401(k)`, `Roth IRA`, `HSA`, `IRS`, `FICO`, `W-4`, `US mortgages` |
| `lifethingsxd` | **Life Things** | Psychology & Behavior | `27` (Education) | `#1E4E79` | `en-us-arlo` (`temp: 1`) | Drive-thru, highway merge, office Slack, dinner table norms |
| `techthingsxd` | **Tech Things** | Tech, AI & Privacy | `28` (Science & Tech) | `#3730A3` | `en-us-arlo` (`temp: 1`) | `Verizon`/`AT&T`, `iMessage`, `Zelle`/`Venmo`, `FTC`/`FCC`, `AppleCare` |
| `businessthingsxd` | **Business Things** | Business Models | `27` (Education) | `#881337` | `en-us-koda` | `Costco`, `Target`, `Trader Joe's`, `Delta SkyMiles`, `Planet Fitness`, US tipping |
| `spacethingsxd` | **Space Things** | Physics & Scale | `28` (Science & Tech) | `#5B21B6` | `en-us-arlo` (`temp: 1`) | **Miles, feet, Fahrenheit**, Empire State Building, Grand Canyon, NASA Houston |

---

## Prerequisites

- **Node.js** `>= 20.19.0` (uses built-in `node:sqlite`)
- **Python** `3.10+` with `ffmpeg` and `ffprobe` on `PATH`
- **Whisper** (for `scripts/extract_whisper_alignment.py` word alignment & `.srt` caption generation)
- **Optional:** [`uv`](https://docs.astral.sh/uv/) for the isolated real-world media pipeline under `scripts/media/`
- **API Keys:**
  - `GEMINI_API_KEY` (Gemini 3.8 Flash TTS + optional metadata refinement / Imagen fallback)
  - `UNSPLASH_ACCESS_KEY` (and optional `PEXELS_API_KEY` / `OPENAI_API_KEY`) for real-world stock sourcing
  - Google Cloud **YouTube Data API v3**, **YouTube Analytics API**, and **YouTube Reporting API** OAuth credentials (configured locally inside Studio Settings — never committed)

---

## Quick Start (Fresh Clone)

### 1. Clone & install dependencies
```bash
git clone https://github.com/phyroosh/anymyn4.git
cd anymyn4

# Root Remotion engine
npm install

# Local Studio Control Center (backend + React UI)
cd studio/control-center && npm install && npm run build && cd ../..
```

### 2. Configure local environment variables
```bash
cp .env.example .env
```
Edit `.env` with your local keys (`.env` is gitignored):
- `GEMINI_API_KEY` — required for Gemini TTS voiceovers
- `UNSPLASH_ACCESS_KEY` — stock photography sourcing
- `GEMINI_TTS_MODEL` — defaults to `gemini-3.8-flash-tts`
- `GEMINI_TTS_VOICE` — overridden per channel by `channels_registry.json` (`en-us-koda` / `en-us-arlo`)

### 3. Launch the Local Studio Control Center
```bash
./studio.sh
```
Open **`http://127.0.0.1:4242`**.
- The server binds strictly to `127.0.0.1` (localhost-only CORS).
- On boot, it syncs series metadata from `series/` into `studio/control-center/data/anymyn_studio.db` and reaps any stale `'uploading'` rows older than 15 minutes.
- Reconnect each channel's Google account in **Settings** (OAuth tokens live exclusively in your local SQLite DB).

### 4. Preview & verify Remotion compositions
```bash
# Open Remotion Studio preview
npm run dev

# Typecheck & lint
npx tsc --noEmit
npm run lint
```

---

## Repository Structure

```text
anymyn4/
├── .agents/skills/               # Workflow & editorial blueprint skills
├── scripts/
│   ├── audit_script.py           # ELI10 readability, US/UK localization, word-budget & CTA audit
│   ├── generate_gemini_tts.py    # Channel-aware Gemini 3.8 Flash TTS w/ WPM guard & safe retry
│   ├── extract_whisper_alignment.py # 60 FPS word timestamps, breath pauses & --out-srt captions
│   ├── audio_mixer.py            # Loudness normalization (-13.5 LUFS), ducking & temp-safe mixing
│   ├── sfx_library.py            # Studio SFX placement helpers
│   ├── audit_assets.py           # Validates real-world assetManifest.ts bundles & cutout alpha
│   ├── media/                    # Stock photo sourcing (Unsplash, Pexels, Wikimedia, Openverse, AI)
│   └── build_*_audio.py          # Per-episode audio build scripts
├── series/                       # Tracked series manifests & episode metadata (21 series)
├── src/
│   ├── Root.tsx                  # Registers all Remotion compositions
│   ├── kit/                      # Shared scene renderer, 4-typeface engine, kinetic physics, safe zones
│   ├── howMoneyWorksTest/        # Golden reference implementation
│   └── <episodeCamelCase>/       # Per-episode compositions, constants.ts & HeroVisuals.tsx
├── studio/
│   ├── config/
│   │   ├── channels_registry.json # Secret-free channel definitions & voice locks
│   │   └── localization.json     # US/UK localization rules & TTS presets
│   └── control-center/
│       ├── server.js             # Local Express API (127.0.0.1:4242)
│       ├── db.js                 # Built-in node:sqlite schema & DAOs
│       ├── schedule_state.js     # DST-aware America/New_York prime slot scheduler
│       ├── youtube.js            # Resumable upload, duplicate lock, captions & banned-slot guard
│       ├── youtube_sync.js       # Per-channel video sync
│       ├── youtube_manage.js     # Paginated playlist & metadata management
│       ├── youtube_analytics.js  # Analytics & clear 403/quota diagnostics
│       ├── metadata_generator.js # Hook-first titles, tags, chapters & quality audit
│       ├── localization_manager.js # Forbidden-token & US/UK audit
│       └── series_cli.js         # CLI for series/episode tracking
├── videos/                       # Per-episode scripts, storyboards, alignment JSONs & metadata
├── AGENTS.md                     # Core production rules & US/UK audience lock
├── studio.sh                     # Single-command Control Center launcher
└── package.json                  # Root Remotion scripts & dependencies
```

---

## End-to-End Video Production Pipeline

### 1. Check channels & prevent cross-channel topic collisions
```bash
node studio/control-center/series_cli.js channels --json
node studio/control-center/series_cli.js check-topic "<topic idea>" --channel <channel-key>
```

### 2. Audit the spoken script (ELI10 + US/UK + duration + CTA)
```bash
python3 scripts/audit_script.py --slug <video-slug>
```
Checks Flesch-Kincaid grade (`<= 5.5`, target `<= 4.5`), sentence length, number diet (`<= 6` unique numbers, `<= 2` `%` claims), US/UK localization (blocks `₹`, `INR`, `lakhs`, `crores`, `km`, `°C`, and India-only brands), series-aware word budgets (`20-sec-*` vs standard Shorts), and spoken CTA/loop cues.

### 3. Generate channel-locked Gemini TTS voiceover
```bash
python3 scripts/generate_gemini_tts.py --slug <video-slug> --channel <channel-key>
```
- Reads voice, style, language, and temperature automatically from the channel profile.
- Writes RIFF PCM WAV safely regardless of API response `mimeType` (`audio/wav`, `audio/L16`, `audio/mpeg`, `audio/ogg`).
- Runs **natural dead-pause tightening** (`> 0.35s → 0.24s` breath) and a **gentle pitch-preserving `atempo` pace floor** (target **`185 WPM`**, capped at `1.15x`) for Shorts, plus a WPM sanity check (`150–225 WPM`) with one safe backup/restore retry.
- Uses SHA-256 script fingerprinting for idempotent caching (pass `--force` to regenerate).

### 4. Extract Whisper 60 FPS word timing & `.srt` captions
```bash
python3 scripts/extract_whisper_alignment.py \
  --audio videos/<video-slug>/audio/voiceover_gemini_original.mp3 \
  --fps 60 \
  --out-json videos/<video-slug>/audio/voiceover_alignment.json \
  --out-srt videos/<video-slug>/audio/captions.srt
```
Clamps timestamps monotonically, prevents Whisper hallucination loops (`condition_on_previous_text=False`), and emits `captions.srt` which `youtube.js` uploads automatically via `youtube.captions.insert`.

### 4b. Master audio (`-13.5 LUFS`, shared pipeline)
```bash
python3 scripts/build_episode_audio.py --slug <video-slug>
```
Reads lossless `voiceover_gemini_raw.wav` first (no double-MP3 encode), trims runaway silence tails, layers a niche-tuned ducked music bed, places transition/impact SFX on a separate stem, and masters to **`-13.5 LUFS`**.

### 5. Source real-world photo cutouts (`scripts/media/`, mandatory for new episodes)
```bash
uv run --project scripts/media python -m media.cli resolve \
  --brief scripts/<topic>_visual_brief.json \
  --topic <topic> \
  --out-manifest src/<topic>/assetManifest.ts

python3 scripts/audit_assets.py src/<topic>/assetManifest.ts --min-assets 2
```
Non-200 HTTP errors and request failures log directly to `stderr` across Unsplash, Pexels, Wikimedia, Openverse, and AI fallback providers.

### 5b. Weekly closed-loop US/UK analytics report
```bash
node analytics/weekly_report.js --days 28
```
Ranks every channel and Short strictly by **US/UK/CA/AU share**, **median APV**, and **subs per 1,000 views** (`WINNER` / `PROMISING` / `STEADY` / `WEAK`).

### 6. Typecheck & render at 60 FPS
```bash
npx tsc --noEmit
npx remotion render <CompositionId> out/<topic>-master.mp4
```

### 7. Upload / schedule via Local Studio
Run `./studio.sh`, review the rendered video & metadata in `http://127.0.0.1:4242`, approve metadata, and upload/schedule.

---

## Local Studio Control Center & YouTube Scheduling

- **US/UK Prime Slot Scheduling (`America/New_York`, DST-aware):**
  Slots are defined in US Eastern wall time inside [`studio/control-center/schedule_state.js`](studio/control-center/schedule_state.js) so they automatically shift between winter **EST** and summer **EDT**:
  - `15:00 ET` (`20:00 UTC` EST / `19:00 UTC` EDT) — UK prime + US afternoon
  - `18:00 ET` (`23:00 UTC` EST / `22:00 UTC` EDT) — US East Coast prime
  - `20:00 ET` (`01:00 UTC` EST / `00:00 UTC` EDT) — US coast-to-coast prime
  - Explicit schedules falling in **`08:00–09:00 IST`** or **`22:00–23:00 IST`** are blocked by `isBannedIndiaSlotUtc()`.
- **Upload Safety Guards:**
  - Per-slug in-flight & DB duplicate lock (`allowDuplicate=true` required to re-upload).
  - Automatic startup reaper marks stale `'uploading'` rows (`> 15 min`) as `'interrupted'`.
  - Sets `categoryId` from the channel profile, `defaultLanguage: 'en'`, `defaultAudioLanguage: 'en-US'`, `containsSyntheticMedia`, strips `<>` from titles/tags, caps tags at 480 chars, and strips `#Shorts`/`shorts` tags unconditionally.
  - Auto-uploads `videos/<slug>/audio/captions.srt` when present and auto-files into the linked series playlist.
- **Paginated Sync & Clear Diagnostics:**
  - Per-channel sync lock `Map` prevents parallel channel syncs from clobbering each other.
  - `nextPageToken` pagination on playlist & playlist-item syncs.
  - Distinguishes `accessNotConfigured` (disabled API), `quotaExceeded`, and `insufficientPermissions` in Analytics 403 errors.

---

## Editing Direction & Design Grammar

Reference implementation: [`src/howMoneyWorksTest/HowMoneyWorksVideo.tsx`](src/howMoneyWorksTest/HowMoneyWorksVideo.tsx)

- **Format:** `1080×1920` @ `60 FPS` (Shorts) or `1920×1080` @ `60 FPS` (Long-Form).
- **Luminance Pendulum:** Alternate `dark` / `light` / `accent` across consecutive scenes — never repeat the same canvas back-to-back.
- **4-Typeface Engine:** Combine `authority`, `prestige`, `human`, and `monument` spans with `emphasisTier: "ambient" | "anchor" | "peak"`.
- **Sub-Beat Timing:** `KineticWord.tsx`, `Typography.tsx`, and `physics.ts` offset triggers by `beatStartFrame` so kinetic slams land on the exact spoken syllable.
- **Zero Blank Frames:** `localFrame = 0` renders crisp (`opacity: 1`, `blur: 0`, `scale: 1`).
- **Safe Zones:** Default `SafeZoneContainer` side margin is `110px` to clear right-side Shorts UI overlays.
- **Audio Target:** `-13.5 LUFS` (±0.5 LUFS), true peak `<= -0.5 dBFS`, BGM ducked under speech.

---

## Agent Skills (`.agents/skills/`)

| Skill | Owns |
| :--- | :--- |
| `video-series-director` | Series memory, research & math verification, ELI10 scripts, USA localization, Gemini TTS, Studio handoff |
| `creative-director-blueprint` | Luminance Pendulum, 4-Typeface Engine, optical transitions, kinetic word slams, Whisper-locked frame timing |
| `longform-video-director` | 16:9 widescreen editorial hybrid pipeline |
| `longform-thumbnail-director` | `1280×720` high-CTR thumbnail workflow |
| `real-world-visual-assets` | Contextual stock photo / cutout sourcing & compositing |

---

## Security & Cross-Machine Cloning

The following files are **strictly gitignored** and must stay local:
- `.env` (API keys)
- `studio/control-center/data/` and all `*.db` / `*.db-wal` / `*.db-shm` files (SQLite DB + OAuth tokens)
- `client_secret*.json` (Google Cloud OAuth client secrets)
- `out/`, `studio/renders/`, `videos/**/*.mp4`, `videos/**/audio/**/*.mp3`, `*.wav`, and frame dumps

When moving to another machine:
1. Pull `main` and install dependencies (`npm install` at root and in `studio/control-center`).
2. Copy your `.env` securely (never commit it).
3. Start `./studio.sh` — `series/` manifests and `studio/config/channels_registry.json` restore all channel profiles and series definitions automatically.
4. Re-authorize your Google accounts in **Studio Settings** (ensure your Google Cloud OAuth Consent Screen is set to **In production** so refresh tokens don't expire after 7 days).
