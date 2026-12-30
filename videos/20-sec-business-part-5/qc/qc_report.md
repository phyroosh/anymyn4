# QC Report — 20-Sec Business Part 5
**Title:** Why Casinos Never Put Clocks on the Wall
**Slug:** `20-sec-business-part-5` | **Channel:** `businessthingsxd` (Business Things)
**Status:** PASS

## Measured Technical Specs (`ffprobe` & `ebur128`)
- **Resolution / FPS:** `1080x1920`, `60/1` fps
- **Codecs:** Video `h264`, Audio `aac`
- **Duration:** `31.915s` (`1914` frames @ 60 FPS; VO `31.42s` + `0.48s` tail)
- **Integrated Loudness:** `-13.9 LUFS` (target `-13.5 ± 0.5 LUFS` — PASS)
- **True Peak:** `-1.2 dBFS` (`<= -0.5 dBFS` — PASS)
- **Voice-to-Music Separation:** `+19.2 dB` pre-master
- **File Size:** `5,462,580` bytes (`5.21 MB`)
- **Render Paths:**
  - `out/20-sec-business-part-5-master.mp4`
  - `videos/20-sec-business-part-5/renders/20_sec_business_part_5_master.mp4`
  - `studio/renders/20_sec_business_part_5_master.mp4`

## Automated & Visual Checks
- **Script Audit (`script.md` & `elevenlabs_script.txt`):** PASS (`100 / 100`, FK Grade `1.86`)
- **USA Localization Audit:** PASS (`0` errors, `0` warnings)
- **TypeScript (`npx tsc --noEmit`):** PASS (`0` errors in new files / `src/Root.tsx`)
- **Visual Check (`videos/20-sec-business-part-5/qc/qc_sheet.png`):** PASS
  - Frame 0.05s (`dark`): Clock SVG & headline visible (zero blank frame)
  - Frame 7.8s (`light`): Blacked-out window & `DAY & NIGHT.` sharp and balanced
  - Frame 19.6s (`light`): `2 HRS` -> `4 HRS` bar & `INTO FOUR.` gold highlight crisp
  - Frame 29.6s (`accent`): Burgundy canvas with gold watch SVG & `TIME GONE.` slam crisp
- **YouTube Video ID:** Zmehff6iYeY
- **Scheduled IST:** Thu, Dec 31, 2026, 8:45 AM IST
- **Upload Status:** scheduled
