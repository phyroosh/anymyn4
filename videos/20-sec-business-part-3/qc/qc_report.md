# QC Report — 20-Sec Business Part 3
**Slug:** `20-sec-business-part-3` | **Comp:** `TwentySecBusinessPart3` | **Channel:** `businessthingsxd`
**Overall Verdict:** PASS

## Technical Verification
- **Resolution & FPS:** `1080×1920`, `60/1` fps, `29.200s` (`1752` frames)
- **File Size:** `5.2 MB` (`out/20-sec-business-part-3-master.mp4`, copied to `videos/20-sec-business-part-3/renders/20_sec_business_part_3_master.mp4` and `studio/renders/20_sec_business_part_3_master.mp4`)
- **Audio (`ebur128`):** `-13.9 LUFS` integrated, `-1.1 dBFS` True Peak, `LRA 3.2 LU`, `+21.2 dB` V-M separation
- **Visual Inspection (`contact_sheet.png`):** 12/12 frames crisp — initial pass caught low-contrast label overlap in `CandleAddOnHero` (`F06`); fixed by moving `"$15 AWAY FROM FREE SHIPPING"` cleanly below the progress bar, re-rendered, and re-verified 12/12 spotless. Strict Luminance Pendulum (`dark/light/accent #7C2D12`), zero blank frames, generous padding.
- **ELI10 Script Audit:** `100/100` PASS (`Grade 3.76`, 0 errors, 0 warnings)
