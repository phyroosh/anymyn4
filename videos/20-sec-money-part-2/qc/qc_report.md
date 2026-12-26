# QC Report — 20-Sec Money Part 2 (`20-sec-money-part-2`)

- **Title:** How a $1,000 Stock Turns Into $100 Overnight
- **Series:** `20-sec-money` — Part 2 (`anymyn-finance` / Green Matter)
- **Composition ID:** `TwentySecMoneyPart2` (`src/twentySecMoneyPart2/entry.ts`)
- **Master Render:** `videos/20-sec-money-part-2/renders/20_sec_money_part_2_master.mp4`
- **Studio Copy:** `studio/renders/20_sec_money_part_2_master.mp4`
- **Contact Sheet:** `videos/20-sec-money-part-2/qc/contact_sheet.png`
- **Thumbnail:** `studio/control-center/data/thumb_20-sec-money-part-2.png`

## Technical Metrics (`ffprobe` + `ebur128`)
- **Video Stream:** `h264`, `1080×1920`, `60 fps`, `1968` frames
- **Audio Stream:** `aac`, `48000 Hz`, stereo (`2` channels)
- **Duration:** `32.811s` (`32.47s` Gemini TTS voiceover + `0.34s` tail)
- **File Size:** `6.26 MB` (`1.53 Mbps`)
- **Integrated Loudness:** **`-13.9 LUFS`** (Target: `-13.5 ± 0.5 LUFS` — **PASS**)
- **Loudness Range (LRA):** `2.5 LU`
- **True Peak:** **`-1.2 dBFS`** (Target: `<= -0.5 dBFS` — **PASS**)
- **Voice-to-Music Ratio:** `+25.1 dB` ducked (Target: `>= +14 dB` — **PASS**)

## Script & Localization Audits
- `python3 scripts/audit_script.py videos/20-sec-money-part-2/script/script.md` → **EXIT 0 (`100/100`, Grade `1.9`, 0 errors, 0 warnings)**
- `python3 scripts/audit_script.py videos/20-sec-money-part-2/voiceover/elevenlabs_script.txt --tts-only` → **EXIT 0 (`100/100`, Grade `1.9`, 0 errors, 0 warnings)**
- `node studio/control-center/localization_manager.js audit 20-sec-money-part-2` → **EXIT 0 (`PASS`, 0 errors, 0 warnings)**
- `npx tsc --noEmit` → **EXIT 0 (0 errors)**

## Visual QC Inspection (`contact_sheet.png`)
- **Zero-Blank-Frame (`localFrame = 0`):** Verified on `S1 f0000` and `S3 f0434` — hero + headline visible immediately (**PASS**).
- **Luminance Pendulum:** `dark -> light -> dark -> accent -> light -> dark -> light -> dark` — zero consecutive repeats (**PASS**).
- **Safe-Zone Compliance (`Y: 280–1280px`):** All 8 scenes keep hero visuals and typography comfortably inside the Golden Action Box with generous clean dead zones (**PASS**).
- **Contrast & Single Accent Rule:** Crisp typography across dark void, light studio, and emerald accent canvases; zero overlapping labels (**PASS**).
- **USD Localization:** `$1,000`, `$100`, `$0 LOST` — US Dollars only (**PASS**).

**Overall Verdict: PASS**
