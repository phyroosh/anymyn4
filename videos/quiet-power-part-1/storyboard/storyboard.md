# Storyboard & Production Blueprint — Quiet Power Part 1: The 3-Second Pause That Wins Hard Talks

**Channel:** Life Things (`lifethingsxd`) · **Accent:** Sapphire `#1E4E79`
**Format:** YouTube Short (9:16, `1080×1920` @ `60 FPS`)
**Audio:** `videos/quiet-power-part-1/audio/voiceover_gemini_original.mp3` (`58.47s`, `en-us-arlo`)
**Total Timeline:** `3540 frames` (`59.00s` @ `60 FPS`, resolving hold after VO ends at `58.34s`)
**Safe-Zone:** `X: 90–990px`, `Y: 280–1280px` | **Zero-Blank-Frame:** `opacity > 0` at `localFrame = 0` in every scene.

---

## Section A: Audio Alignment Summary
- Total Spoken Words: `165`
- Detected Breath Pauses (`>=200ms`): `24`
- Full word-level timestamp table: [`videos/quiet-power-part-1/audio/vocal_score.md`](../audio/vocal_score.md)

## Section B: Luminance Pendulum & Narrative Arc
`S1 dark -> S2 light -> S3 dark -> S4 accent (#1E4E79) -> S5 light -> S6 accent (#1E4E79) -> S7 dark -> S8 light -> S9 accent (#1E4E79) -> S10 dark`

*(Zero consecutive luminance repeats. Max 1 non-neutral accent per scene. Max 7 simultaneous words on screen.)*

## Section C: Shot-by-Shot Frame-Locked Production Table

| Scene | Slug | Frames (60fps) | Duration | Luminance | Accent | Hero Visual (`HeroVisuals.tsx`) | On-Screen Peak Copy | Transition Out (Pause Window) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| S1 | `hook_rush` | `0–358` | 5.97s | `dark` | Crimson `#D32F2F` | Frantic red rush meter vs calm `3s` sapphire ring | `rush -> yes.` / `count to THREE.` | `diagonal_slice` (12f) in `f0338–f0377` |
| S2 | `three_pressures` | `358–762` | 6.73s | `light` | Sapphire `#1E4E79` | 3 stacked pressure cards (BOSS / FRIEND / GUILT) | `boss deadline` / `huge favor` / `GUILT.` | `whip_pan_left` (10f) in `f0738–f0784` |
| S3 | `rush_vs_pause` | `762–1142` | 6.33s | `dark` | Crimson `#D32F2F` | Split-screen: jagged red rush wave vs calm flat blue wave | `rush to fill` / `BABBLE.` / `FOLD.` | `floor_dive` (12f) in `f1120–f1163` |
| S4 | `hands_away_power` | `1142–1324` | 3.03s | `accent` | Gold `#F4C44E` | Power dial draining away when rushing | `rushing hands away` / `POWER.` | `epiphany_flash` (10f) in `f1301–f1346` |
| S5 | `heavy_ball` | `1324–1898` | 9.57s | `light` | Sapphire `#1E4E79` | Animated pressure-transfer seesaw & heavy ball rolling back | `heavy ball` / `catch it` / `ROLLS BACK.` | `diagonal_slice` (12f) in `f1879–f1916` |
| S6 | `countdown_321` | `1898–2176` | 4.63s | `accent` | Gold `#F4C44E` | Animated 3-2-1 pulse countdown ring synced to VO (`f2011`/`f2047`/`f2116`) | `count slowly` / `1 · 2 · 3` | `whip_pan_right` (10f) in `f2154–f2198` |
| S7 | `calm_posture` | `2176–2442` | 4.43s | `dark` | Cyan `#00E5FF` | Minimalist calm-posture check (no sigh / no grin / steady eyes) | `no sighing` / `no grin` / `STEADY EYES.` | `epiphany_flash` (10f) in `f2420–f2465` |
| S8 | `watch_shift` | `2442–2856` | 6.90s | `light` | Mint `#22A06B` | Pressure gauge dropping smoothly from HIGH to SMALLER ASK | `scramble` / `soften voice` / `SHRINKS.` | `z_tumble` (12f) in `f2839–f2873` |
| S9 | `script_card` | `2856–3150` | 4.90s | `accent` | Gold `#F4C44E` | Word-for-word reusable boundary script card | `one clean line` / *"get back tomorrow."* | `black_hole_iris` (10f) in `f3127–f3172` |
| S10 | `closing_shield` | `3150–3540` | 6.50s | `dark` | Res Cyan `#38E1E5` + `#FFF0BD` | Breathing calm shield / compass resolving hold | `never rush silence` / `3 SECONDS.` | `resolving_fade` (45f) |

## Section D: Transition Sequence Diagram
```
S1 [dark] --(diagonal_slice)--> S2 [light] --(whip_pan_left)--> S3 [dark]
  --(floor_dive)--> S4 [accent] --(epiphany_flash)--> S5 [light]
  --(diagonal_slice)--> S6 [accent] --(whip_pan_right)--> S7 [dark]
  --(epiphany_flash)--> S8 [light] --(z_tumble)--> S9 [accent]
  --(black_hole_iris)--> S10 [dark] --(resolving_fade)--> END
```

## Section E: Production Asset Manifest
- **Visual Mode:** `pure_svg` bespoke animated geometric motion graphics (`src/quietPowerPart1/HeroVisuals.tsx`).
- **Brand Theme:** `LIFETHINGS_THEME` (`#1E4E79` Sapphire accent canvas, `#FFFFFF` primary, `#CBE1F4` secondary).
- **Audio:** Synthesized warm ambient lo-fi pad + tactile SFX mixed with Gemini TTS (`build_audio.py`), mastered to `-13.5 LUFS ± 0.5`, TP `<= -0.5 dBFS`.
- **Fonts:** 4-Typeface Engine (`authority`, `prestige`, `human`, `monument`) via `src/kit/scene/fonts.ts`.
