# QC Report — 20-Sec Life Part 4
**Title:** Why Mirroring People Works in 10 Seconds
**Slug:** `20-sec-life-part-4` (`ep_d58ebf7df216`)
**Channel:** Life Things (`lifethingsxd`) — Sapphire `#1E4E79`
**Composition:** `TwentySecLifePart4`

## Technical Specs
- **Resolution:** `1080×1920` (9:16 vertical)
- **Frame Rate:** `60 fps` (`2004` frames)
- **Duration:** `33.41s` (`33.408s` container, VO speech ends `32.46s` = `f1948`)
- **Video Codec:** H.264 (`avc1`), `6.3 MB`
- **Audio Codec:** AAC stereo, `48000 Hz`
- **Loudness:** Integrated **`-13.9 LUFS`**, LRA `2.6 LU`, True Peak **`-1.2 dBFS`** (`PASS` vs `-13.5 ± 0.5 LUFS`, `<= -0.5 dBFS`)

## Creative & Visual Checks
- **Luminance Pendulum:** `dark -> light -> accent -> dark -> light -> accent -> dark` (zero consecutive repeats) — **PASS**
- **Whisper Pause Transitions:** All 6 transitions land cleanly inside measured `[▮]/[▮▮]` breath pauses — **PASS**
- **Zero-Blank-Frame (`f0012`):** Hero twin silhouettes and opening typography visible immediately — **PASS**
- **Golden Action Box (`Y: 280–1280px`):** All heroes and headlines cleanly framed with generous negative space — **PASS**
- **Visual Polish Re-Render Fix Verified:**
  - Widened S3 `ThirtyDialHero` gold pill (`196px -> 268px`) so `"30% SWEET SPOT"` has generous symmetrical padding — verified in `qc/frames/frame_0835.png`.
  - Tightened S2 `"MIRRORING."` size/stretch (`118 -> 108`, `intensity 0.65 -> 0.45`) for clean typographic balance — verified in `qc/frames/frame_0350.png`.
- **Contact Sheet & Hero Thumbnail:**
  - `videos/20-sec-life-part-4/qc/contact_sheet.png`
  - `studio/control-center/data/thumb_20-sec-life-part-4.png`

## Script & Research Checks
- **Research Grounding:** Chartrand & Bargh (1999) *JPSP* ("The Chameleon Effect"); zero fake lab percentages; zero author/study names in spoken VO — **PASS**
- **ELI10 Script Audit:** `100 / 100` (Grade `3.44`, `0` errors, `0` warnings) — **PASS**
- **USA Localization Audit:** `PASS` (`0` errors, `0` warnings)

## Overall Verdict: PASS
