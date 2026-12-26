# QC Report — Learn Money Part 5

**Title:** Why Selling $100 of Lemonade Leaves You Broke
**Slug:** `learn-money-part-5`
**Channel:** `anymyn-finance` (Green Matter)
**Series:** `learn-money-like-a-baby` — Part 5
**Composition ID:** `LearnMoneyPart5` (`src/learnMoneyPart5/entry.ts`)
**Master Render:** `videos/learn-money-part-5/renders/learn_money_part_5_master.mp4`
**Studio Copy:** `studio/renders/learn_money_part_5_master.mp4`
**Studio Thumbnail:** `studio/control-center/data/thumb_learn-money-part-5.png`

## Technical Specs (`ffprobe`)
- **Resolution:** `1080 × 1920` (9:16 Vertical Short)
- **Frame Rate:** `60/1 fps` (`3840` frames)
- **Duration:** `64.000s` (speech ends `62.90s`, resolving tail `1.10s`)
- **Video Codec:** `h264`
- **Audio Codec:** `aac`, `48000 Hz`, stereo
- **File Size:** `10,210,338` bytes (`~10.2 MB`)

## Audio Loudness (`ffmpeg ebur128`)
- **Master MP3 Integrated Loudness:** `-13.9 LUFS` (target `-13.5 ± 0.5 LUFS`) — **PASS**
- **Muxed MP4 True Peak:** `-1.0 dBFS` (target `<= -0.5 dBFS`) — **PASS**
- **Pre-master Voice-to-Music Ratio:** `+17.6 dB` (target `>= +14.0 dB`) — **PASS**
- **Loudness Range (LRA):** `2.6 LU` — **PASS**

## Deterministic Audits
| Check | Command | Exit Code | Result |
| :--- | :--- | :---: | :--- |
| Decimal Math Verification | `verify_calculations.py` | `0` | **PASS** (`$100 - $90 = $10`, `10.0%`) |
| ELI10 Script Audit | `audit_script.py script.md` | `0` | **PASS** (100/100, Grade `1.25`, 0 errors) |
| TTS Hygiene Audit | `audit_script.py elevenlabs_script.txt --tts-only` | `0` | **PASS** (100/100, Grade `1.25`, 0 errors) |
| USA Localization Audit | `localization_manager.js audit learn-money-part-5` | `0` | **PASS** (0 errors, 0 warnings) |
| TypeScript Compile | `npx tsc --noEmit` | `0` | **PASS** (0 errors) |
| Remotion Render | `npx remotion render src/learnMoneyPart5/entry.ts LearnMoneyPart5` | `0` | **PASS** (`3840` frames) |

## Visual Inspection (`contact_sheet.png` + Scene 9 Extra Still)
Inspected 12 milestone frames in [`contact_sheet.png`](contact_sheet.png) plus [`extra_s9_grocery.png`](frames/extra_s9_grocery.png):
- **Zero-Blank-Frame (`f0000`):** PASS — glowing `$100` jar, lemon badge, and `"sell"` visible on frame 0.
- **Luminance Pendulum:** PASS — `dark → light → dark → accent → light → dark → light → accent → light → dark` (0 consecutive repeats).
- **Safe-Zone Compliance:** PASS — all heroes inside `Y: 300–780px`, typography inside `Y: 820–1240px`, top/bottom dead zones clean.
- **Contrast, Clipping & Overlap:** PASS — zero clipping, zero text overlap, crisp legible contrast on all 3 canvas types.
- **USD Localization:** PASS — `$` exclusively across every frame.

## Isolation Verification
- `src/Root.tsx`: **NOT modified** (uses standalone `src/learnMoneyPart5/entry.ts`).
- SQLite DB / YouTube upload: **NOT modified** (ready for parent registration & scheduling).

## Overall Verdict: **PASS**
