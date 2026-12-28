# Phase 0–5 Creative Director Storyboard — How Your Feed Knows You Before You Click

- **Slug:** `how-ai-actually-works-part-2` (`how_ai_actually_works_part_2`)
- **Channel:** `techthingsxd` ("Tech Things") — Brand Theme Indigo (`#3730A3` / `#818CF8` / `#C7D2FE`)
- **Voice:** Gemini 3.8 Flash TTS `en-us-arlo` (`53.291s`, `145` words, `21` breath pauses)
- **Format:** `1080×1920` (9:16 Vertical Short) @ `60 FPS` | Total Master: **`54.50s` (`3270` frames)**
- **Audio Master Target:** **`-13.5 LUFS ± 0.5`**, True Peak **`<= -0.5 dBFS`**, V-M **`>= +14 dB`**

## OUTPUT SECTION A: AUDIO ALIGNMENT SUMMARY & VOCAL SCORE
Exact word-level timestamps live in `videos/how-ai-actually-works-part-2/audio/voiceover_alignment.json` and `vocal_score.md`. Speech runs `0.000s (f0000)` to `53.140s (f3188)` with a `1.36s` resolving fade tail to `54.50s (f3270)`.

## OUTPUT SECTION B: NARRATIVE ARC & LUMINANCE PENDULUM
`dark -> light -> dark -> accent -> light -> dark -> accent -> light -> dark`
Zero consecutive luminance repeats. Every transition executes inside a detected `[▮▮]` / `[▮▮▮]` breath pause (`>= 480ms`). Zero-blank-frame guaranteed at `localFrame = 0` for every scene. All hero visuals and typography remain strictly inside the Golden Action Box (`X: 90–990px`, `Y: 280–1280px`).

## OUTPUT SECTION C: SHOT-BY-SHOT PRODUCTION STORYBOARD

| # | Slug | Frames (60fps) | Duration | Luminance | Accent | Transition Out | Pause Window | Peak Kinetic |
|---:|:---|:---|---:|:---|:---|:---|:---|:---|
| 1 | `feed_pause_hook` | `f0000–f0311` | `5.18s` | `dark` | `#818CF8` | `whip_pan_left` (10f) | `f0292–f0330` (640ms) | `PAUSE` (`slam`) |
| 2 | `no_heart_no_follow` | `f0311–f0633` | `5.37s` | `light` | `#D32F2F` | `diagonal_slice` (12f) | `f0610–f0656` (780ms) | `heart.` (`type_strike`) |
| 3 | `silent_stopwatch` | `f0633–f0879` | `4.10s` | `dark` | `#818CF8` | `black_hole_iris` (10f) | `f0857–f0901` (740ms) | `STOPWATCH.` (`slam`) |
| 4 | `flick_vs_freeze` | `f0879–f1341` | `7.70s` | `accent` | `#C7D2FE` | `whip_pan_right` (10f) | `f1324–f1358` (580ms) | `0.5s` (`slam`) |
| 5 | `finish_and_loop` | `f1341–f1768` | `7.12s` | `light` | `#3730A3` | `floor_dive` (12f) | `f1747–f1789` (700ms) | `EYES` (`collide`) |
| 6 | `secret_scoreboard` | `f1768–f2195` | `7.12s` | `dark` | `#22A06B` | `epiphany_flash` (10f) | `f2176–f2215` (660ms) | `SCOREBOARD` (`slam`) |
| 7 | `magnetic_feed_refill` | `f2195–f2462` | `4.45s` | `accent` | `#C7D2FE` | `z_tumble` (12f) | `f2431–f2492` (1020ms) | `REFILLS` (`stretch`) |
| 8 | `scroll_reset_shield` | `f2462–f2773` | `5.18s` | `light` | `#3730A3` | `diagonal_slice` (12f) | `f2744–f2802` (960ms) | `3 SECONDS` (`slam`) |
| 9 | `attention_takeaway` | `f2773–f3270` | `8.28s` | `dark` | `#818CF8` | `resolving_fade` (45f) | End tail `f3188–f3270` | `PAUSE` (`slam`) |

### Visual Prop & Kit Spec (`pure_svg` custom bespoke editorial graphics)
1. **`FeedPauseHookHero`** — Phone silhouette with scrolling feed cards that brake smoothly and lock onto one weird clip with a subtle radar/pause ring.
2. **`NoHeartNoFollowHero`** — Heart icon + Follow badge cleanly struck through with animated crimson lines while a subtle signal wave pulses behind.
3. **`SilentStopwatchHero`** — Minimal precision stopwatch with rotating sweep hand, glowing Indigo crown & tick marks.
4. **`FlickVsFreezeHero`** — Split comparison: fast-flick card flying away (`0.1s`) vs thumb-freeze card pulsing with stopwatch lock (`0.5s`).
5. **`FinishAndLoopHero`** — Full completion progress bar + `2× LOOP` circular arrow + crisp eye glyph outweighing a tiny faded heart.
6. **`SecretScoreboardHero`** — Glass scoreboard card comparing relative bar lengths for `PAUSE`, `REWATCH`, `FINISH` vs short `LIKE` bar (zero invented percentages).
7. **`MagneticFeedRefillHero`** — Stylized magnet/funnel pulling matching clip cards down into a refilling phone stack.
8. **`ScrollResetShieldHero`** — Two-state rule card: `FAST SCROLL -> FORGETS` vs `3s FREEZE -> REMEMBERS`.
9. **`AttentionTakeawayHero`** — Final serene glowing stopwatch + eye iris focus badge over warm `#FFF0BD` subtle backlight and `PAUSE > LIKE` pill.

## OUTPUT SECTION D: TRANSITION SEQUENCE
`S1 --whip_pan_left--> S2 --diagonal_slice--> S3 --black_hole_iris--> S4 --whip_pan_right--> S5 --floor_dive--> S6 --epiphany_flash--> S7 --z_tumble--> S8 --diagonal_slice--> S9 --resolving_fade--> END`

## OUTPUT SECTION E: PRODUCTION ASSET MANIFEST
- **Graphics:** Custom pure SVG components in `src/howAiActuallyWorksPart2/HeroVisuals.tsx` (crisp vector lines, generous padding in every pill/card, zero clipping).
- **Audio:** `scripts/build_how_ai_actually_works_part_2_audio.py` -> stereo 48 kHz master with ducked Indigo lo-fi pad + Whisper-locked SFX + 2-pass `loudnorm` to `-13.5 LUFS`.
- **Fonts:** 4-Typeface Engine (`authority`, `prestige`, `human`, `monument`) from `src/kit/scene/fonts.ts`.
