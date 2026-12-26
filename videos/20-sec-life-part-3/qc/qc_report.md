# QC Report — 20-Sec Life Part 3 (`20-sec-life-part-3`)

**Composition:** `TwentySecLifePart3` (`src/twentySecLifePart3/entry.ts`)
**Channel:** `lifethingsxd` ("Life Things") — Sapphire Brand Accent `#1E4E79`
**Series:** `20-sec-life` — Part 3
**Public Title:** `The Trick That Gets You a Yes 3x More`

## 1. Automated Gate Results
- **Math Verification (`verify_calculations.py`):** PASS (`4/24 = 16.67%` reported `16.7%` vs `12/24 = 50.00%` -> exact ratio `3.00×`, from `16.7%` = `2.99× ≈ 3×`)
- **ELI10 Script Audit (`script.md`):** EXIT `0` — **100/100**, Grade `2.13`, 0 errors, 0 warnings
- **TTS Hygiene Audit (`elevenlabs_script.txt --tts-only`):** EXIT `0` — **100/100**, Grade `2.13`, 0 errors, 0 warnings
- **USA Localization Audit (`localization_manager.js`):** EXIT `0` — **PASS**, 0 errors, 0 warnings
- **TypeScript (`npx tsc --noEmit`):** EXIT `0` — 0 errors
- **Isolation Check:** `src/Root.tsx` was NOT modified.

## 2. Final MP4 Technical Metrics (`ffprobe`)
- **File:** `out/20-sec-life-part-3-master.mp4` (`6,037,949` bytes, ~`5.76 MiB`)
- **Copied to:**
  - `videos/20-sec-life-part-3/renders/20_sec_life_part_3_master.mp4`
  - `studio/renders/20_sec_life_part_3_master.mp4`
- **Video:** `h264`, `1080×1920`, `60 fps`, `2130` frames (`35.50s`)
- **Audio:** `aac`, `48000 Hz`, stereo, container duration `35.52s`
- **Bitrate:** `1,359,898 bps`

## 3. Broadcast Audio Loudness (`ffmpeg -af ebur128=peak=true`)
- **Integrated Loudness:** `-13.6 LUFS` (Target: `-13.5 ± 0.5 LUFS` — **PASS**)
- **Loudness Range (LRA):** `3.3 LU` (**PASS**)
- **True Peak:** `-1.2 dBFS` (Target: `<= -0.5 dBFS` — **PASS**)
- **Pre-master Balance:** VO `-23.0 dBFS` | Music `-39.7 dBFS` (**`+16.7 dB` V/M**) | SFX `-40.4 dBFS` (**`+17.5 dB` V/SFX**)

## 4. Visual QC Inspection (`videos/20-sec-life-part-3/qc/contact_sheet.png`)
All 12 milestone frames inspected visually:
- **Zero-Blank-Frame:** Confirmed visible hero + typography at `S1_f0000`, `S2_f0415`, and `S3_f0800`.
- **Luminance Pendulum:** `dark -> light -> accent (#1E4E79) -> light -> dark -> light -> dark` — zero consecutive repeats.
- **Safe-Zone Compliance (`Y: 280–1280px`):** All heroes & typography sit comfortably inside the Golden Action Box with generous top/bottom dead-zones.
- **Typography & Contrast:** Crisp 4-typeface hierarchy, single accent per scene, highlight wipe contrast immaculate (`shrink it.` on sapphire `#1E4E79`).
- **Visual Polish:** Door hook, `2 YEARS` + Crimson `NO` stamp, shrinking `ZOO TRIP · 2 HRS` ticket, 100-dot `17%` meter, `17% vs 50% (3×)` bar chart, reciprocity bridge, and balanced trust compass all render cleanly with zero clipping or overlap.

**Overall Verdict: PASS**
