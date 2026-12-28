# QC Report — 20-Sec Tech Part 2

**Slug:** `20-sec-tech-part-2`  
**Channel:** Tech Things (`techthingsxd`, Indigo `#3730A3`)  
**Composition ID:** `TwentySecTechPart2`  
**Overall Verdict: PASS**

---

## 1. Technical Stream Verification
- **Master File:** `out/20-sec-tech-part-2-master.mp4` (`5.1 MB`)
  - Mirror 1: `videos/20-sec-tech-part-2/renders/20_sec_tech_part_2_master.mp4`
  - Mirror 2: `studio/renders/20_sec_tech_part_2_master.mp4`
- **Video Stream:** `h264`, `1080×1920` (9:16 vertical), `60/1 fps`, `1740` frames, `29.000s`
- **Audio Stream:** `aac`, `48000 Hz`, stereo (`2 ch`), `317 kbps`, `29.013s`
- **Loudness (`ebur128`):**
  - Integrated Loudness: **`-13.7 LUFS`** (target `-13.0` to `-14.0 LUFS`) ✅
  - True Peak: **`-1.2 dBFS`** (target `<= -0.5 dBFS`) ✅
  - LRA: **`2.3 LU`** ✅

## 2. Visual QC (4×3 Contact Sheet — 12 Milestone Frames)
- Contact sheet inspected: `videos/20-sec-tech-part-2/qc/contact_sheet.png`
- Hero thumbnail saved: `studio/control-center/data/thumb_20-sec-tech-part-2.png`
- **Zero clipping, zero overlap, generous padding on every pill/card, crisp Luminance Pendulum contrast** ✅
- **Safe Zone & Zero-Blank-Frame:** Confirmed ✅

## 3. Code & Audit Gates
- `npx eslint src/twentySecTechPart2/ src/Root.tsx`: 0 errors, 0 warnings ✅
- `npx tsc --noEmit`: 0 errors in `src/twentySecTechPart2/` and `src/Root.tsx` ✅
