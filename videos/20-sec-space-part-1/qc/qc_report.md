# QC Report — `20-sec-space-part-1`

- **Title:** `1 Day on Venus Is Longer Than Its Whole Year`
- **Channel:** `spacethingsxd` ("Space Things") · **Accent:** Deep Violet `#5B21B6`
- **Composition:** `TwentySecSpacePart1` (`src/twentySecSpacePart1/entry.ts`)
- **Duration:** `30.912s` (`1854` frames @ `60 FPS`, `1080×1920`, H.264 + AAC 48 kHz stereo)
- **File Size:** `5,492,822` bytes (`5.5 MB`)
- **Overall Verdict: PASS**

## Audio Verification (`ffmpeg ebur128`)
- **Integrated Loudness:** **`-13.7 LUFS`** (target `-13.5 ± 0.5 LUFS`) — **PASS**
- **True Peak:** **`-1.2 dBFS`** (target `<= -0.5 dBFS`) — **PASS**
- **Loudness Range (LRA):** `2.6 LU`
- **Pre-Master Separation:** Voice `-21.6 dB` | Music (ducked) `-42.3 dB` (**`+20.7 dB` V-M**, target `>= +14 dB`) | SFX `-42.1 dB` — **PASS**
- **Voiceover:** Gemini TTS `en-us-arlo` (`30.56s`), zero clipping, zero NaN artifacts.

## Script & Localization Audits
- `scripts/audit_script.py script/script.md`: **PASS** — `100/100`, Grade `2.46`, `0` errors, `0` warnings.
- `scripts/audit_script.py voiceover/elevenlabs_script.txt --tts-only`: **PASS** — `100/100`, Grade `2.46`, `0` errors, `0` warnings.
- `localization_manager.js audit 20-sec-space-part-1`: **PASS** — `0` errors, `0` warnings.

## Scientific Accuracy (`verify_calculations.py` — NASA Planetary Fact Sheet)
- Venus sidereal rotation (1 full spin, retrograde): **`-243.025` Earth days** (rounded `243`)
- Venus orbital period (1 full year): **`224.701` Earth days** (rounded `225`)
- Difference: **`+18.324` Earth days** (rounded **`+18` days**)
- Nuance documented in `research_notes.md`: solar (sunrise-to-sunrise) day is **`116.75` Earth days** due to retrograde spin; narration accurately states **"one full spin"** vs **"one year"**.

## Visual Inspection (`videos/20-sec-space-part-1/qc/contact_sheet.png`)
All 12 milestone frames inspected directly:
- **Luminance Pendulum:** `dark -> light -> dark -> accent (#5B21B6) -> light -> dark -> light -> dark` — zero consecutive repeats.
- **Zero-Blank-Frame (`S1 f0000`):** Golden Venus globe, retrograde arrow, and `"on"` text all visible on frame 0.
- **Safe Zone (`Y: 280–1280px`):** All hero SVGs and typography sit cleanly inside the golden action box across all 8 scenes.
- **Typography & Contrast:** Crisp 4-Typeface Engine pairing, max 5–7 words per sub-beat, strong contrast on all 3 surfaces (`#080808`, `#EBEBEB`, `#5B21B6`).
- **Hero Visuals:** Custom golden Venus globe with cloud bands, side-by-side `ORBIT`/`SPIN` clocks, sweeping Sun-orbit `225 DAYS` ring, retrograde progress bar to `243d`, dual-bar `YEAR 225 DAYS` vs `SPIN 243 DAYS` with `+18 DAYS` bracket & birthday cake, and closing `243 > 225` cosmic loop seal.
- **Minor Observation:** `S6` `1 YEAR (225d)` label sits close to the bottom border of its rounded card (`y=352` vs `y=358`) but remains fully legible with zero clipping or overlap.

## Artifact Paths
- Master MP4: `videos/20-sec-space-part-1/renders/20_sec_space_part_1_master.mp4`
- Studio Mirror: `studio/renders/20_sec_space_part_1_master.mp4`
- Contact Sheet: `videos/20-sec-space-part-1/qc/contact_sheet.png`
- Thumbnail: `studio/control-center/data/thumb_20-sec-space-part-1.png`
- Master Audio: `public/audio/20-sec-space-part-1/master_audio.mp3` & `videos/20-sec-space-part-1/audio/master_audio.mp3`
