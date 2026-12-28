# QC Report — Why $1 Buys Half as Much Today (`learn-money-part-8`)

**Overall Verdict:** **PASS**  
**Channel:** Green Matter (`anymyn-finance`) | **Series:** `learn-money-like-a-baby` (Part 8)  
**Composition:** `LearnMoneyPart8` (`src/learnMoneyPart8/`)

## Technical Metrics
- **Master MP4:** `videos/learn-money-part-8/renders/learn_money_part_8_master.mp4`
- **Studio Copy:** `studio/renders/learn_money_part_8_master.mp4`
- **File Size:** `10.6 MB` (`10,592,362` bytes)
- **Resolution / FPS:** `1080×1920` (9:16), `60 fps`
- **Duration / Frames:** `56.21s` / `3,372` frames (H.264 + AAC 48 kHz stereo)
- **Loudness (`ebur128`):** **`-13.9 LUFS`** (target `-13.5 ± 0.5 LUFS`), LRA `2.8 LU`
- **True Peak:** **`-1.2 dBFS`** (limit `<= -0.5 dBFS`)
- **Pre-master V-M Separation:** **`+22.2 dB`** (target `>= +14 dB`)

## Visual Inspection (`contact_sheet.png`, 4×3 grid, 12 milestone frames)
- **Zero-Blank-Frame (`01_s1_f0`):** PASS — shoebox, crisp `$1` bill, and `"keep a crisp"` visible on frame 0.
- **Luminance Pendulum:** PASS — `dark → light → dark → accent → light → dark → light → accent → dark` (zero back-to-back repeats).
- **Golden Action Box (`X: 90–990px, Y: 280–1280px`):** PASS — all hero SVGs and text sit cleanly inside safe margins with zero clipping.
- **Typography & Localization:** PASS — 4-typeface hierarchy, crisp USD `$` / `¢` formatting, single accent rule respected.
- **Visual Fix Applied:** Switched `VANISHES` (S1) and `53¢` (S5) from `shatter` to `slam` with particles so both peak punchline words stay 100% legible at peak impact; re-rendered and re-verified on rebuilt `contact_sheet.png`.
- **Hero Thumbnail:** Saved to `studio/control-center/data/thumb_learn-money-part-8.png` (S4 Emerald `$1.87` price-tag flip).

## Script & Compliance Audits
- ELI10 Script Audit: **PASS (100/100, Grade 2.92)**
- TTS-Only Audit: **PASS (100/100, Grade 2.92)**
- USA Localization Audit: **PASS (0 errors, 0 warnings)**
- TypeScript / ESLint (`npm run lint`): **PASS (0 errors)**
