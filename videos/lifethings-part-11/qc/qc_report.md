# QC Report — Lifethings Part 11 (`Why Songs You Hate Become Your Favorite`)

**Overall Verdict: PASS**

## Episode Identity
- **Channel:** `lifethingsxd` (Life Things) — Brand Accent `#1E4E79` (deep sapphire)
- **Series:** `the-hidden-rules-of-how-life-actually-works` — Part 11
- **Slug:** `lifethings-part-11` (`lifethings_part_11`)
- **Composition ID:** `LifethingsPart11` (standalone `src/lifethingsPart11/entry.ts`; `src/Root.tsx` NOT modified)
- **Public Title:** `Why Songs You Hate Become Your Favorite`

## Script & Localization Audit Results
- `python3 scripts/audit_script.py videos/lifethings-part-11/script/script.md` → **EXIT 0** (`PASS`, ELI10 Score `100/100`, Flesch-Kincaid Grade `1.75`, Avg Sentence `6.54` words, 0 errors, 0 warnings)
- `python3 scripts/audit_script.py videos/lifethings-part-11/voiceover/elevenlabs_script.txt --tts-only` → **EXIT 0** (`PASS`, ELI10 Score `100/100`, Grade `1.75`, 0 errors, 0 warnings)
- `node studio/control-center/localization_manager.js audit lifethings-part-11` → **EXIT 0** (`PASS`, 0 errors, 0 warnings)

## Rendered Video Verification (`ffprobe`)
- **Path:** `videos/lifethings-part-11/renders/lifethings_part_11_master.mp4`
- **Copies:** `out/lifethings-part-11-master.mp4`, `studio/renders/lifethings_part_11_master.mp4`
- **Video Stream:** `h264`, `1080×1920`, `60/1` FPS (`3,462` frames)
- **Audio Stream:** `aac`, `48000 Hz`, Stereo
- **Duration:** `57.707s` (VO ends `56.920s`, resolving tail hold `0.78s`)
- **File Size:** `10,069,909` bytes (`9.6 MB`, `1,396 kbps`)

## Audio Loudness (`ffmpeg ebur128=peak=true`)
- **Integrated Loudness:** `-13.5 LUFS` (target `-13.5 ± 0.5 LUFS`) — **PASS**
- **Loudness Range (LRA):** `3.3 LU` — **PASS**
- **True Peak:** `-1.6 dBFS` (target `<= -0.5 dBFS`) — **PASS**
- **BGM / SFX:** Synthesized warm lo-fi Rhodes chord bed (Fmaj7–Em7–Dm7–Cmaj7, LP @ `2.2 kHz`, vocal pocket carved `-4.5 dB` @ `2.2 kHz`, RMS-ducked under speech) + tactile SFX aligned to Whisper transitions and peak slams.

## Visual QC Inspection (`videos/lifethings-part-11/qc/contact_sheet.png`)
- **Luminance Pendulum:** `dark -> light -> dark -> accent -> light -> dark -> accent -> light -> dark -> light -> dark` (zero consecutive repeats).
- **Safe-Zone Compliance (`Y: 280–1280px`, `X: 90–990px`):** All 12 milestone frames cleanly centered inside Golden Action Box with generous top/bottom dead-zone padding.
- **Zero-Blank-Frame:** Confirmed active hero & Line 1 span visible at `localFrame = 0`.
- **Fix Applied During QC:** First visual inspection caught minor overlap between sticker #0 (`SAFE!`) and the right edge of the roll cylinder in `GoldStickersHero` (`S5`). Shifted stickers right (`sx = 326 + i * 108`, roll `cx = 148`), verified clean `28px` clearance across all 3 gold stickers, re-rendered, and re-inspected `contact_sheet.png` — **12/12 frames crisp & clean**.
- **Thumbnail Still:** `studio/control-center/data/thumb_lifethings-part-11.png` (Triple Sticker Stamp `f1804`).
- **Isolation Confirmed:** `src/Root.tsx` untouched (`git status -s src/Root.tsx` clean). No YouTube upload or `series_cli.js update-episode` executed.
