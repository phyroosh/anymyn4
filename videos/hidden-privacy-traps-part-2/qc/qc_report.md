# QC Report — Hidden Privacy Traps Part 2

**Slug:** `hidden-privacy-traps-part-2`  
**Title:** `Incognito Mode Doesn't Hide You at All`  
**Channel:** Tech Things (`techthingsxd`, Indigo `#3730A3`)  
**Composition ID:** `HiddenPrivacyTrapsPart2`  
**Overall Verdict: PASS**

---

## 1. Technical Stream Verification
- **Master File:** `out/hidden-privacy-traps-part-2-master.mp4` (`8.9 MB`)
  - Mirror 1: `videos/hidden-privacy-traps-part-2/renders/hidden_privacy_traps_part_2_master.mp4`
  - Mirror 2: `studio/renders/hidden_privacy_traps_part_2_master.mp4`
- **Video Stream:** `h264`, `1080×1920` (9:16 vertical), `60/1 fps`, `2850` frames, `47.500s`
- **Audio Stream:** `aac`, `48000 Hz`, stereo (`2 ch`), `317 kbps`, `47.509s`
- **Loudness (`ebur128`):**
  - Integrated Loudness: **`-13.8 LUFS`** (target `-13.0` to `-14.0 LUFS`) ✅
  - True Peak: **`-1.2 dBFS`** (target `<= -0.5 dBFS`) ✅
  - LRA: **`3.4 LU`** ✅
  - Voice-to-Music Margin (active speech): **`+30.13 dB`** (target `>= +14 dB`) ✅

## 2. Visual QC (4×3 Contact Sheet — 12 Milestone Frames)
- Contact sheet inspected: `videos/hidden-privacy-traps-part-2/qc/contact_sheet.png`
- Hero thumbnail saved: `studio/control-center/data/thumb_hidden-privacy-traps-part-2.png`
- **Luminance Pendulum:** `dark -> light -> accent -> light -> dark -> light -> dark -> accent -> light -> dark` — zero consecutive repeats ✅
- **Safe Zone (`Y: 280–1280px`):** All heroes and typography comfortably inside action box ✅
- **Zero-Blank-Frame:** Every scene displays hero + initial headline at `localFrame = 0` ✅
- **Issue Found & Fixed During QC:**
  - `frame_10_f2210` (`WatcherIspHero`): `INTERNET PROVIDER` pill (`width=224`) slightly clipped text edges.
  - **Fix:** Widened pill to `312×44` (`rx=22`) with generous horizontal padding, re-passed ESLint, re-rendered, and visually re-verified `frame_10_f2210.png` — completely clean ✅

## 3. Code & Audit Gates
- `npx tsc --noEmit`: 0 errors in `src/hiddenPrivacyTrapsPart2/` and `src/Root.tsx` (4 unrelated errors in staged `src/howAiActuallyWorksPart2/constants.ts` ignored as instructed)
- `npx eslint src/hiddenPrivacyTrapsPart2/ src/Root.tsx`: 0 errors, 0 warnings ✅
- `audit_script.py`: **100 / 100** (Grade `3.22`, 0 errors, 0 warnings) on both `script.md` and `elevenlabs_script.txt` ✅
- `localization_manager.js audit hidden-privacy-traps-part-2`: **PASS** (0 errors, 0 warnings) ✅
