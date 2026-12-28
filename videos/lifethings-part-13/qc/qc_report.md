# QC Report — Life Things Part 13
**Title:** Why Being Almost First Hurts Most  
**Slug:** `lifethings-part-13` | **Composition:** `LifethingsPart13`  
**Channel:** `lifethingsxd` ("Life Things", Sapphire `#1E4E79`)  
**Series:** `the-hidden-rules-of-how-life-actually-works` — Part 13  

## Technical Verification
- **Resolution / FPS / Codec:** `1080×1920` (9:16), `60/1 fps`, `H.264` + `AAC 48 kHz Stereo`
- **Duration:** `55.40s` (`3324` frames) | **File Size:** `8.61 MB` (`8,610,765` bytes)
- **Audio Mastering:** `-13.8 LUFS` integrated, `-1.2 dBFS` True Peak, `3.3 LU` LRA, `+17.73 dB` Voice-to-Music separation (active speech)
- **Master Paths:**
  - `out/lifethings-part-13-master.mp4`
  - `videos/lifethings-part-13/renders/lifethings_part_13_master.mp4`
  - `studio/renders/lifethings_part_13_master.mp4`
- **Hero Thumbnail:** `studio/control-center/data/thumb_lifethings-part-13.png`
- **Contact Sheet:** `videos/lifethings-part-13/qc/contact_sheet.png` (4×3 grid, 12 milestone frames)

## Code & Content Gates
- **TypeScript & Lint:** `npx tsc --noEmit` & `npm run lint` — **PASS** (`0` errors)
- **ELI10 Script Audit:** `100 / 100`, Grade `2.02`, Avg Sentence `6.77w`, `0` errors, `0` warnings
- **USA Localization Audit:** **PASS** (`0` errors, `0` warnings)

## Visual Frame Audit (4×3 Contact Sheet)
- **Safe Zones:** All hero visuals & typography stay strictly inside `X: 90–990px`, `Y: 280–1280px`.
- **Zero-Blank-Frame:** Every scene opens visible at `localFrame = 0`.
- **Luminance Pendulum:** `dark -> light -> dark -> accent -> dark -> light -> accent -> dark -> light -> dark` (zero consecutive repeats).
- **Clipping / Overlap / Padding:** None detected. Every card, pill (`#3 BRONZE`, `#2 SILVER`, `"almost lost"`, `1 pt shy of A`, `missed by 1s`), podium step, arrow, and closing gleaming `#2` seal is crisp and legible.

## Overall Verdict: PASS
