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
- **Audio** — generate narration with `python3 scripts/generate_gemini_tts.py`, align scene timing to real spoken audio (`extract_whisper_alignment.py` or `ffprobe` + Whisper), and keep zero blank frames (`localFrame = 0` visible)
- **Verify** — register in `src/Root.tsx`, run `npx tsc --noEmit`, render with `npx remotion render`, and inspect key rendered frames visually before declaring done.

## Studio & YouTube
- Launch local Control Center: `./studio.sh` (`http://127.0.0.1:4242`)
- Connected channels (`anymyn-finance` / Green Matter, `lifethingsxd` / Life Things), 5 series, and 42 episodes live in `studio/control-center/data/anymyn_studio.db`.

## Rules
- Never modify `/home/phyroosh/anymyn/`.
- Never print or commit `.env` secrets or OAuth tokens from `anymyn_studio.db`.
