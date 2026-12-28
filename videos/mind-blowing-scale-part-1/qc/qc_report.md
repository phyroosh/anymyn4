# QC Report — Mind-Blowing Scale, Part 1 (`mind-blowing-scale-part-1`)

- **Overall Verdict:** **PASS**
- **Channel:** Space Things (`spacethingsxd`) · Accent: Deep Violet `#5B21B6`
- **Title:** `Fold Paper 42 Times and You Reach the Moon`
- **Format:** 1080×1920 @ 60 FPS (H.264 / AAC 48 kHz stereo)
- **Duration:** `54.016s` (`3240` frames, `9,165,707` bytes / ~9.2 MB)

## Audio Verification (`ebur128`)
- **Integrated Loudness:** `-13.7 LUFS` (target `-13.5 ± 0.5 LUFS`) — **PASS**
- **True Peak:** `-0.8 dBFS` (target `<= -0.5 dBFS`) — **PASS**
- **Loudness Range (LRA):** `2.8 LU` — **PASS**
- **Voice-to-Music Active Ratio:** `+22.05 dB` (target `>= +14 dB`) — **PASS**

## Script & Math Verification
- **ELI10 Script Audit (`script.md`):** `PASS` — Grade `2.76`, Score `100 / 100`, `6` distinct numbers, `0` errors, `0` warnings.
- **TTS Hygiene Audit (`elevenlabs_script.txt --tts-only`):** `PASS` — Grade `2.76`, Score `100 / 100`, `0` errors, `0` warnings.
- **USA Localization Audit:** `PASS` — `0` errors, `0` warnings.
- **Python `Decimal` Verification:** `10` folds = `10.24 cm` (`4.03 in`), `20` folds = `104.86 m` (`344.0 ft`), `30` folds = `107.37 km` (`66.7 mi`, past `100 km` Kármán line), `41` folds = `219,902.33 km` (`136,641 mi`), `42` folds = `439,804.65 km` (`273,282 mi`, `+55,404.7 km` past NASA mean lunar distance `384,400 km`).

## Visual QC (`contact_sheet.png` — 12 frames inspected)
- **Zero-Blank-Frame (`S1_HOOK_F0` @ 0.05s):** Paper sheet, orbital arc, Moon, and `fold` typography all immediately visible. **PASS**
- **Luminance Pendulum:** `dark → light → dark → accent → light → dark → accent → light → dark → accent → dark` (zero consecutive repeats). **PASS**
- **Safe-Zone Compliance (`Y: 280–1280px`):** All hero visuals and 4-typeface stacks stay comfortably inside safe bounds with clean margins. **PASS**
- **Brand Palette & Readability:** Deep Violet `#5B21B6`, soft violet `#A78BFA`, pale violet `#DDD6FE`, crisp contrast on all dark/light/accent canvases. Zero clipping or overlaps. **PASS**
- **Pacing Note:** `S8_30_SPC` sampled at `36.9s` precedes the Whisper-locked `SPACE.` slam at `37.0s` (`f2218`); `S10_42_MN` sampled at `46.8s` precedes `past the moon.` at `46.82s` (`f2809`). Both animate cleanly onto exact spoken words.

## Output Files
- `out/mind-blowing-scale-part-1-master.mp4`
- `videos/mind-blowing-scale-part-1/renders/mind_blowing_scale_part_1_master.mp4`
- `studio/renders/mind_blowing_scale_part_1_master.mp4`
- `public/audio/mind-blowing-scale-part-1/master_audio.mp3`
- `videos/mind-blowing-scale-part-1/audio/master_audio.mp3`
- `videos/mind-blowing-scale-part-1/qc/contact_sheet.png`
- `studio/control-center/data/thumb_mind-blowing-scale-part-1.png`
- `videos/mind-blowing-scale-part-1/qc/qc_report.md`

## Isolation Check
- `src/Root.tsx` untouched (isolated `src/mindBlowingScalePart1/entry.ts` used).
- No YouTube upload/schedule commands run; no `series_cli.js update-episode` called.
