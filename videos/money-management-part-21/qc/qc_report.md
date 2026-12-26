# QC Report — Wait 72 Hours Before Buying (The $26,000 Trick)

**Episode:** `money-management-part-21` (Series: `money-management-skills-you-need-to-know`, Part 21)  
**Channel:** `anymyn-finance` (Green Matter)  
**Composition ID:** `MoneyManagementPart21` (standalone `src/moneyManagementPart21/entry.ts` — `src/Root.tsx` untouched)  
**Overall Verdict:** **PASS**

---

## 1. Script, Math & Localization Audits
| Check | Result |
| :--- | :--- |
| Python `Decimal` math (`verify_calculations.py`) | **PASS** — `$150/mo` (`$5/day`) @ `7%` compounded monthly for `10 yrs` (`120 mos`): Ordinary FV **`$25,962.72`** (`$18,000` principal + `$7,962.72` growth); Annuity Due FV **`$26,114.17`** |
| `audit_script.py` (`script/script.md`) | **PASS** (exit `0`) — ELI10 Score `100/100`, Grade `1.73`, `0` errors, `0` warnings |
| `audit_script.py --tts-only` (`voiceover/elevenlabs_script.txt`) | **PASS** (exit `0`) — ELI10 Score `100/100`, Grade `1.73`, `0` errors, `0` warnings |
| `localization_manager.js audit money-management-part-21` | **PASS** (exit `0`) — `0` errors, `0` warnings (USD `$` / `en-US`) |
| TypeScript (`npx tsc --noEmit`) | **PASS** — `0` errors in `src/moneyManagementPart21/` |

## 2. Technical Stream & Audio Verification (`ffprobe` + `ebur128`)
- **Video:** `h264`, `1080×1920` (9:16), **`60/1 fps`**, `3600` frames
- **Audio:** `aac`, `48000 Hz`, stereo (`2 ch`)
- **Duration:** **`60.011s`** (`10,747,975` bytes / `10.7 MB`, `1,432,800 bps`)
- **Integrated Loudness:** **`-13.8 LUFS`** (target `-13.5 ± 0.5 LUFS` — PASS)
- **Loudness Range (LRA):** **`3.1 LU`**
- **True Peak:** **`-0.9 dBFS`** (target `<= -0.5 dBFS` — PASS)
- **Mix Headroom:** Voice-to-Music **`+15.8 dB`** (`>= +14 dB` — PASS), Voice-to-SFX **`+19.3 dB`** (`>= +10 dB` — PASS)

## 3. Visual QC Inspection (`qc/contact_sheet.png` + `qc/frames/frame_13_resolution.png`)
- **Zero-Blank-Frame:** Frame 01 (`00.05s`) displays glowing `BUY NOW` pill, `YOUR WALLET` green meter, and `"one tiny"` clearly visible.
- **Luminance Pendulum:** Strictly alternates `dark → light → dark → accent → light → dark → light → accent → dark → light → dark` (zero consecutive repeats).
- **Safe-Zone Compliance:** All 11 custom SVG hero props remain centered inside `Y: 300–780px` and all typography stacks stay inside `Y: 820–1240px` (`X: 90–990px`), leaving top/bottom dead zones clean.
- **Contrast & Typography:** High contrast on all 3 canvases; 4-Typeface Engine (`authority`, `prestige`, `human`, `monument`) clean and legible; max 1–2 `"peak"` kinetic actors per scene; `<= 7` simultaneous words on screen; USD `$` only.
- **Transitions:** Every optical transition executes cleanly inside a real Whisper breath pause (`>= 420ms`).
- **Artifacts Verified:**
  - `out/money-management-part-21-master.mp4`
  - `videos/money-management-part-21/renders/money_management_part_21_master.mp4`
  - `studio/renders/money_management_part_21_master.mp4`
  - `public/audio/money-management-part-21/master_audio.mp3`
  - `videos/money-management-part-21/audio/master_audio.mp3`
  - `videos/money-management-part-21/qc/contact_sheet.png`
  - `studio/control-center/data/thumb_money-management-part-21.png`
