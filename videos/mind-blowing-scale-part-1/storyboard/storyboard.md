# Production Storyboard — Mind-Blowing Scale, Part 1: Fold Paper 42 Times and You Reach the Moon

- **Channel:** Space Things (`spacethingsxd`)
- **Brand Theme:** Deep Violet `#5B21B6` (`accentSecondary: #DDD6FE`, `highlightColor: #A78BFA`)
- **Format:** 9:16 Vertical Short (`1080×1920` @ `60 FPS`)
- **Duration:** `54.00s` (`3240` frames @ `60 FPS`)
- **Audio Master:** `voiceover_paced.mp3` (`53.68s`, Gemini 3.8 Flash TTS `en-us-arlo`) + synthesized cosmic lo-fi pad + tactile SFX (`-13.5 LUFS ± 0.5`, TP `<= -0.5 dBFS`)
- **Luminance Pendulum:** `dark → light → dark → accent → light → dark → accent → light → dark → accent → dark` (zero consecutive repeats)

## Section A — Audio Alignment Summary
Full 152-word Whisper table and 28 breath pauses live in [`../audio/vocal_score.md`](../audio/vocal_score.md) and [`../audio/voiceover_alignment.json`](../audio/voiceover_alignment.json).

## Section B — Narrative Arc
1. **Hook (S1–S2, 0.00–9.50s):** Curiosity question + sharp reveal (`JUST 42`).
2. **Setup & Honest Limit (S3–S5, 9.50–24.97s):** Doubling `1 → 2 → 4 → 8`, looks tiny, real paper stops at ~7 folds — this is pure doubling math.
3. **The Doubling Ladder (S6–S8, 24.97–37.75s):** Escalating anchors: `10` folds = coffee mug (`4 in`), `20` folds = skyscraper (`344 ft`), `30` folds = Kármán line / edge of space (`67 mi`).
4. **Climax & Payoff (S9–S10, 37.75–48.07s):** `41` folds = halfway to Moon (`136.6K mi`), `42` folds = `273K MI` / `439,805 KM` — blasts clean past NASA mean lunar distance (`384,400 km`).
5. **Resolution (S11, 48.07–54.00s):** Exponential curve seal + violet glow (`42 STEPS.`).

## Section C — Scene-by-Scene Production Table (Safe-Zone `Y: 280–1280px`, Zero-Blank-Frame `localFrame=0`)

| # | Slug | Frames (60fps) | Duration | Luminance | Hero Visual (`src/mindBlowingScalePart1/HeroVisuals.tsx`) | On-Screen Text (≤ 7 words) | Transition Out (Pause) |
|---:|:---|:---|---:|:---|:---|:---|:---|
| 1 | `hook_moon` | `0–296` | 4.93s | `dark` | `PaperToMoonHookHero` — glowing thin `0.1 mm` sheet aiming along dotted orbital arc to a crisp violet-rimmed Moon | `fold one sheet` / `to the moon?` | `diagonal_slice` 12f (`f0284–f0304`) |
| 2 | `just_42` | `296–570` | 4.57s | `light` | `FortyTwoSlamHero` — giant geometric dial flipping past `1M?` / `1B?` and locking onto crisp `42` | `nope.` / `just 42.` | `whip_pan_left` 10f (`f0553–f0589`) |
| 3 | `double_stack` | `570–972` | 6.70s | `dark` | `DoublingStackHero` — live animated folding layers multiplying `1 → 2 → 4 → 8` with crisp thickness bar | `keeps doubling` / `1 → 2 → 4 → 8` | `floor_dive` 12f (`f0962–f0982`) |
| 4 | `tiny_boring` | `972–1136` | 2.73s | `accent` | `TinySheetHero` — microscopic `0.1 mm` caliper ruler showing almost flat line | `looks tiny.` / `almost boring.` | `diagonal_slice` 12f (`f1116–f1151`) |
| 5 | `real_limit` | `1136–1498` | 6.03s | `light` | `RealLimitHero` — paper wedge bending/stopping at `7 FOLDS` with clean stamp `PURE MATH` | `real max: ~7 folds` / `just pure math.` | `whip_pan_right` 10f (`f1487–f1506`) |
| 6 | `fold_10_mug` | `1498–1802` | 5.07s | `dark` | `Fold10MugHero` — rising paper stack matching a crisp white-outlined coffee mug (`4.0 IN / 10.2 CM`) | `10 folds` / `coffee mug` | `floor_dive` 12f (`f1792–f1811`) |
| 7 | `fold_20_tower` | `1802–2020` | 3.63s | `accent` | `Fold20SkyscraperHero` — glowing violet paper tower scaling beside a 30-story skyscraper silhouette (`344 FT / 105 M`) | `20 folds` / `344 ft tower` | `diagonal_slice` 12f (`f2010–f2030`) |
| 8 | `fold_30_space` | `2020–2265` | 4.08s | `light` | `Fold30SpaceHero` — curved Earth horizon with dashed Kármán line (`62 mi`) pierced by the stack (`67 mi / 107 km`) | `30 folds` / `edge of space` | `epiphany_flash` 10f (`f2255–f2275`) |
| 9 | `fold_41_half` | `2265–2584` | 5.32s | `dark` | `Fold41HalfwayHero` — orbital Earth-to-Moon bar lighting past `50%` (`136.6K MI`) | `41 folds` / `past halfway` | `whip_pan_left` 10f (`f2574–f2593`) |
| 10 | `fold_42_blast` | `2584–2884` | 5.00s | `accent` | `Fold42MoonBlastHero` — glowing beam bursting past the Moon at `273K MI / 439,805 KM` | `42 folds` / `273k miles` | `z_tumble` 12f (`f2872–f2894`) |
| 11 | `outro_scale` | `2884–3240` | 5.93s | `dark` | `ExponentialSealHero` — smooth hockey-stick exponential curve climbing to a bright violet star seal | `tiny at first.` / `42 steps.` | `resolving_fade` 45f |

## Section D — Transition Sequence Diagram
`S1 --[diagonal_slice]--> S2 --[whip_pan_left]--> S3 --[floor_dive]--> S4 --[diagonal_slice]--> S5 --[whip_pan_right]--> S6 --[floor_dive]--> S7 --[diagonal_slice]--> S8 --[epiphany_flash]--> S9 --[whip_pan_left]--> S10 --[z_tumble]--> S11 --[resolving_fade]--> END`

## Section E — Asset Manifest
- All hero visuals are bespoke Deep Violet (`#5B21B6` / `#A78BFA` / `#DDD6FE`) geometric/cosmic SVG compositions in `src/mindBlowingScalePart1/HeroVisuals.tsx`.
- Audio is 100% locally synthesized (`scripts/build_mind_blowing_scale_part_1_audio.py`) and mixed with `voiceover_paced.mp3`.
