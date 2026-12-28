# QC Report — How AI Actually Works Part 2

**Slug:** `how-ai-actually-works-part-2`  
**Channel:** Tech Things (`techthingsxd`, Indigo `#3730A3`)  
**Composition ID:** `HowAiActuallyWorksPart2`  
**Overall Verdict: PASS**

---

## 1. Technical Stream Verification
- **Master File:** `out/how-ai-actually-works-part-2-master.mp4` (`9.8 MB`)
  - Mirror 1: `videos/how-ai-actually-works-part-2/renders/how_ai_actually_works_part_2_master.mp4`
  - Mirror 2: `studio/renders/how_ai_actually_works_part_2_master.mp4`
- **Video Stream:** `h264`, `1080×1920` (9:16 vertical), `60/1 fps`, `3270` frames, `54.500s`
- **Audio Stream:** `aac`, `48000 Hz`, stereo (`2 ch`), `317 kbps`, `54.507s`
- **Loudness (`ebur128`):**
  - Integrated Loudness: **`-13.9 LUFS`** (target `-13.0` to `-14.0 LUFS`) ✅
  - True Peak: **`-1.2 dBFS`** (target `<= -0.5 dBFS`) ✅
  - LRA: **`3.6 LU`** ✅

## 2. Visual QC (4×3 Contact Sheet — 12 Milestone Frames)
- Contact sheet inspected: `videos/how-ai-actually-works-part-2/qc/contact_sheet.png`
- Hero thumbnail saved: `studio/control-center/data/thumb_how-ai-actually-works-part-2.png`
- **Issue Found & Fixed During QC:**
  - `frame_02_f380` (`HeroVisuals.tsx`): `YET FEED STILL KNEW` indigo pill (`240×42`) slightly clipped text edges.
  - **Fix:** Widened pill to `340×46` (`rx=23`), `fontSize=19`, re-passed ESLint, re-rendered, and visually re-verified `frame_02_f380.png` — completely clean ✅

## 3. Code & Audit Gates
- Fixed 4 invalid `CameraMotionType` values in `src/howAiActuallyWorksPart2/constants.ts` (`float_gentle` → `float_rise`, `drift_right` → `pan_lr`, `drift_left` → `pan_rl`).
- `npx eslint src/howAiActuallyWorksPart2/ src/Root.tsx`: 0 errors, 0 warnings ✅
