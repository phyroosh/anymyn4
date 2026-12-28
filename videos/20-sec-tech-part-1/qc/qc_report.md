# QC Report — 20-Sec Tech Part 1 (`Why Airplane Mode Charges Your Phone Faster`)

**Channel:** Tech Things (`techthingsxd`) · Accent: Indigo `#3730A3`  
**Composition ID:** `TwentySecTechPart1` (isolated `src/twentySecTechPart1/entry.ts`)  
**Master Render:** `videos/20-sec-tech-part-1/renders/20_sec_tech_part_1_master.mp4`  
**Studio Render Copy:** `studio/renders/20_sec_tech_part_1_master.mp4`  
**Thumbnail:** `studio/control-center/data/thumb_20-sec-tech-part-1.png`  
**Contact Sheet:** `videos/20-sec-tech-part-1/qc/contact_sheet.png`  

## Technical Verification
| Metric | Result | Target | Status |
| :--- | :--- | :--- | :--- |
| Resolution & FPS | `1080×1920` @ `60 FPS` (`1860` frames) | `1080×1920` @ `60 FPS` | PASS |
| Duration | `31.02s` (VO `30.42s` + `0.60s` tail) | `24–33s` | PASS |
| File Size / Codec | `5.86 MB` (`h264` + `aac` `48000 Hz`) | Clean H.264/AAC | PASS |
| Integrated Loudness | **`-13.80 LUFS`** | `-13.5 ± 0.5 LUFS` | PASS |
| True Peak | **`-1.20 dBFS`** | `<= -0.5 dBFS` | PASS |
| Voice-to-Music Ratio | **`+21.77 dB`** | `>= +14 dB` | PASS |
| Script Audit (`script.md`) | `100/100`, Grade `4.12`, 0 errors/warnings | Exit 0 | PASS |
| TTS Hygiene (`elevenlabs_script.txt`) | `100/100`, Grade `4.12`, 0 errors/warnings | Exit 0 | PASS |
| USA Localization Audit | `PASS`, 0 errors, 0 warnings | Exit 0 | PASS |
| TypeScript (`npx tsc --noEmit`) | `0 errors` | `0 errors` | PASS |
| `src/Root.tsx` untouched | Verified (`entry.ts` isolated) | Untouched | PASS |

## Visual Inspection Summary (12-Frame 4×3 Contact Sheet)
Inspected `videos/20-sec-tech-part-1/qc/contact_sheet.png` via `read_file`:
- **Zero-Blank-Frame (`f0000`):** Dark-mode phone (`14%` red battery) and opening word `need` both render crisp and immediately visible.
- **Luminance Pendulum:** Clean alternation `dark -> light -> dark -> light -> dark -> accent (#3730A3) -> light -> dark -> light`. Zero consecutive repeats.
- **Brand Accent:** Scene 6 (`airplane_toggle_on`) and Scene 9 (`flip_little_plane_loop`) showcase `techthingsxd` Indigo `#3730A3` with high contrast and clean white/soft-indigo typography.
- **Safe-Zone & Typography:** All Hero SVGs (`Y: 300–780px`) and 4-Typeface headline stacks (`Y: 820–1240px`) stay cleanly inside the Golden Action Box with generous dead-zone margins and `<= 7` words per screen.
- **Minor cosmetic note:** In Scene 4 (`f0870`), the pulsing red signal ring sweeps lightly across the `1 BAR · HIGH POWER` pill at peak radius — readable and cohesive with the sonar effect, no blocking defect.

**Overall Verdict: PASS**
