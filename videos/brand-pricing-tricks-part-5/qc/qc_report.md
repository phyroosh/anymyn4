# QC Report — Brand Pricing Tricks Part 5
**Title:** Why Fancy Menus Hide the Dollar Sign
**Slug:** `brand-pricing-tricks-part-5` | **Channel:** `businessthingsxd` (Business Things)
**Status:** PASS

## Measured Technical Specs (`ffprobe` & `ebur128`)
- **Resolution / FPS:** `1080x1920`, `60/1` fps
- **Codecs:** Video `h264`, Audio `aac`
- **Duration:** `39.893s` (`2393` frames @ 60 FPS; VO `39.40s` + `0.48s` tail)
- **Integrated Loudness:** `-13.8 LUFS` (target `-13.5 ± 0.5 LUFS` — PASS)
- **True Peak:** `-1.2 dBFS` (`<= -0.5 dBFS` — PASS)
- **Voice-to-Music Separation:** `+21.2 dB` pre-master
- **File Size:** `6,714,483` bytes (`6.40 MB`)
- **Render Paths:**
  - `out/brand-pricing-tricks-part-5-master.mp4`
  - `videos/brand-pricing-tricks-part-5/renders/brand_pricing_tricks_part_5_master.mp4`
  - `studio/renders/brand_pricing_tricks_part_5_master.mp4`

## Automated & Visual Checks
- **Script Audit (`script.md` & `elevenlabs_script.txt`):** PASS (`100 / 100`, FK Grade `3.85`)
- **USA Localization Audit:** PASS (`0` errors, `0` warnings)
- **TypeScript (`npx tsc --noEmit`):** PASS (`0` errors in new files / `src/Root.tsx`)
- **Visual Check (`videos/brand-pricing-tricks-part-5/qc/qc_sheet.png`):** PASS
  - Frame 0.05s (`dark`): Dinner menu SVG & headline visible (zero blank frame)
  - Frame 11.5s (`dark`): Wallet + rising `$` bill sharp, readable contrast
  - Frame 29.5s (`accent`): Burgundy canvas with `$100` vs `$108` (`+8% MORE`) crisp
  - Frame 37.5s (`light`): Magnifying glass `$` icon & burgundy underline balanced, no clipping
- **YouTube Video ID:** El10-BWzPiM
- **Scheduled IST:** Wed, Dec 30, 2026, 10:45 PM IST
- **Upload Status:** scheduled
