# QC Report — Secret Business Models Part 5
**Title:** How Car Dealers Profit Most From Your Loan
**Slug:** `secret-business-models-part-5` | **Channel:** `businessthingsxd` (Business Things)
**Status:** PASS

## Measured Technical Specs (`ffprobe` & `ebur128`)
- **Resolution / FPS:** `1080x1920`, `60/1` fps
- **Codecs:** Video `h264`, Audio `aac`
- **Duration:** `39.829s` (`2389` frames @ 60 FPS; VO `39.32s` + `0.50s` tail)
- **Integrated Loudness:** `-13.9 LUFS` (target `-13.5 ± 0.5 LUFS` — PASS)
- **True Peak:** `-1.2 dBFS` (`<= -0.5 dBFS` — PASS)
- **Voice-to-Music Separation:** `+19.7 dB` pre-master
- **File Size:** `6,575,705` bytes (`6.27 MB`)
- **Render Paths:**
  - `out/secret-business-models-part-5-master.mp4`
  - `videos/secret-business-models-part-5/renders/secret_business_models_part_5_master.mp4`
  - `studio/renders/secret-business-models-part-5-master.mp4`

## Automated & Visual Checks
- **Script Audit (`script.md` & `elevenlabs_script.txt`):** PASS (`100 / 100`, FK Grade `2.72`)
- **USA Localization Audit:** PASS (`0` errors, `0` warnings)
- **TypeScript (`npx tsc --noEmit`):** PASS (`0` errors in new files / `src/Root.tsx`)
- **Visual Check (`videos/secret-business-models-part-5/qc/qc_sheet.png`):** PASS
  - Frame 0.05s (`dark`): Car + `LOAN %` badge & headline visible (zero blank frame)
  - Frame 7.5s (`light`): Lemonade cup & straw visual clear, badges legible
  - Frame 30.8s (`light`): `+$1,699` / `+$1,700.` gold highlight box high-contrast and centered
  - Frame 37.8s (`dark`): `PRE-APPROVED` pill & mint `YOUR OWN LOAN.` crisp, no clipping
- **YouTube Video ID:** 4fqL9K4EBJw
- **Scheduled IST:** Thu, Dec 31, 2026, 4:45 AM IST
- **Upload Status:** scheduled
