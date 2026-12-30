# ANYMYN4 — Production Guide

This repository is the **clean, self-contained ANYMYN video engine**. Every video produced here uses the **exact ANYMYN editing direction** exemplified by [`src/howMoneyWorksTest/`](src/howMoneyWorksTest/HowMoneyWorksVideo.tsx) (`60 FPS`, `UnifiedSceneRenderer`, Luminance Pendulum, 4-Typeface Engine, Optical Transitions, Kinetic Word slams, Single Accent Rule, Gemini 3.8 Flash TTS).

## Active Skills (`.agents/skills/`)

| Skill | Owns |
| :--- | :--- |
| **`video-series-director`** | Series memory (`series_cli.js`), research & math verification, ELI10 scriptwriting (`audit_script.py`), USA localization, Gemini 3.8 Flash TTS (`scripts/generate_gemini_tts.py`), and Studio/YouTube handoff |
| **`creative-director-blueprint`** | **The core ANYMYN editing direction**: Luminance Pendulum (`dark -> light -> dark -> accent -> light -> dark`), 4-Typeface Engine (`authority` / `prestige` / `human` / `monument`), Optical Transition Grammar (`diagonal_slice`, `whip_pan_left`, etc.), Single Accent Rule, Camera Motion & Impulses, Kinetic Word slams, and Whisper-locked frame timing |
| **`longform-video-director`** | 16:9 Long-Form (`1920×1080` @ `60 FPS`) editorial hybrid pipeline |
| **`longform-thumbnail-director`** | VidIQ-backed `1280×720` high-CTR YouTube thumbnail system |
| **`real-world-visual-assets`** | Stock photo / cutout sourcing via `scripts/media/` (Unsplash configured in `.env`) |

## Golden Reference Video
- [`src/howMoneyWorksTest/HowMoneyWorksVideo.tsx`](src/howMoneyWorksTest/HowMoneyWorksVideo.tsx)
- [`src/howMoneyWorksTest/constants.ts`](src/howMoneyWorksTest/constants.ts)
- [`src/howMoneyWorksTest/HeroVisuals.tsx`](src/howMoneyWorksTest/HeroVisuals.tsx)

Follow this exact architecture for every new video:
- **60 FPS** (`1080×1920` for Shorts, `1920×1080` for Long-Form)
- Use **`UnifiedSceneRenderer`** from `src/kit/scene/UnifiedSceneRenderer.tsx` (Shorts) or `LongformSceneRenderer` / `HybridSceneRenderer` (Long-Form)
- **Luminance Pendulum** — alternate `dark` / `light` / `accent` across consecutive scenes (never repeat the same canvas back-to-back)
- **4-Typeface Engine** — combine `authority`, `prestige`, `human`, and `monument` spans with `emphasisTier: "ambient" | "anchor" | "peak"`, underlines, and kinetic `slam` triggers
- **Audio** — generate narration with `python3 scripts/generate_gemini_tts.py`, align scene timing and `.srt` captions with `extract_whisper_alignment.py --out-srt`, and master via the single shared pipeline **`python3 scripts/build_episode_audio.py --slug <slug>`** (never copy-paste per-episode sine-pad scripts).
- **Real-World Visual Assets (Mandatory for New Episodes)** — source **2–3 real-world photo cutouts/plates** via `uv run --project scripts/media python -m media.cli resolve` and verify with `python3 scripts/audit_assets.py src/<topic>/assetManifest.ts --min-assets 2` instead of shipping 100% vector clipart.
- **No Cross-Channel Topic Collisions** — always run `node studio/control-center/series_cli.js check-topic "<idea>" --channel <channelKey>` before scripting a new episode.
- **Closed-Loop Analytics** — run `node analytics/weekly_report.js` weekly to rank Shorts by **US/UK/CA/AU share**, **APV**, and **subs/1k views**, doubling down on winners.
- **Verify** — register in `src/Root.tsx`, run `npx tsc --noEmit`, render with `npx remotion render`, and inspect key rendered frames visually before declaring done.

## Studio & YouTube
- Launch local Control Center: `./studio.sh` (`http://127.0.0.1:4242`)
- Connected channels (`anymyn-finance` / Green Matter, `lifethingsxd` / Life Things, `techthingsxd` / Tech Things, `businessthingsxd` / Business Things, `spacethingsxd` / Space Things), 21 series, and episodes live in `studio/control-center/data/anymyn_studio.db`.

## Rules
- **US/UK-First Audience Lock (Mandatory for All 5 Channels):**
  - **Publish strictly in US/UK prime slots** (`schedule_state.js`, DST-aware `America/New_York`: **`15:00`, `18:00`, `20:00` ET** = `01:30`/`04:30`/`06:30` IST in winter EST, `00:30`/`03:30`/`05:30` IST in summer EDT). **Never** publish at `08:30 IST` (`03:00Z`) or `22:30 IST` (`17:00Z`) — those feed straight to India.
  - **Always lock each video's category** to its channel's `default_category_id` (`28` Science & Tech for `techthingsxd` and `spacethingsxd`; `27` Education for `anymyn-finance`, `lifethingsxd`, `businessthingsxd`) and enforce `defaultLanguage: 'en'` + `defaultAudioLanguage: 'en-US'`.
  - **Anchor topics, analogies, and units to US/UK everyday life** (so US/UK viewers watch and stay instead of global/India feed hijacking):
    - `anymyn-finance` (Green Matter): `401(k)`, `Roth IRA`, `HSA`, `IRS`, `FICO`, `W-4`, `Chase`, `US mortgages`.
    - `businessthingsxd` (Business Things): `Costco`, `Target`, `Trader Joe's`, `Delta SkyMiles`, `Planet Fitness`, `US tipping`, `Chick-fil-A`, `airline credit cards`.
    - `techthingsxd` (Tech Things): `Verizon / AT&T`, `iMessage green vs blue bubbles`, `Zelle / Venmo scams`, `FTC / FCC rules`, `AppleCare`.
    - `spacethingsxd` (Space Things): **miles, feet, Fahrenheit**, and US landmarks (**Empire State Building, Grand Canyon, Manhattan, Texas, NASA Houston**).
    - `lifethingsxd` (Life Things): US everyday settings (drive-thru, highway merge, office Slack, Thanksgiving/dinner table, American social norms).
- Never modify `/home/phyroosh/anymyn/`.
- Never print or commit `.env` secrets or OAuth tokens from `anymyn_studio.db`.
