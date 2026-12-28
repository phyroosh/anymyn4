# QC Report — 20-Sec Business Part 1: Why Printers Are Cheap and Ink Costs Gold

- **Composition:** `TwentySecBusinessPart1` (`src/twentySecBusinessPart1/entry.ts`)
- **Channel:** `businessthingsxd` ("Business Things") · Accent: Burgundy `#881337`
- **Master MP4:** `videos/20-sec-business-part-1/renders/20_sec_business_part_1_master.mp4`
- **Studio Copy:** `studio/renders/20_sec_business_part_1_master.mp4`
- **Contact Sheet:** `videos/20-sec-business-part-1/qc/contact_sheet.png` (1440×1920, 4×3 labeled)
- **Thumbnail:** `studio/control-center/data/thumb_20-sec-business-part-1.png`

## Technical Checks
| Check | Measured | Target | Status |
| :--- | :--- | :--- | :--- |
| Resolution & FPS | `1080×1920 @ 60 fps` (`h264`) | `1080×1920 @ 60 fps` | PASS |
| Duration | `27.605s` (`1656` frames) | `24–33s` | PASS |
| File Size | `4.96 MB` | `< 50 MB` | PASS |
| Audio Codec | `aac`, `48000 Hz`, stereo | `aac`, `48000 Hz` | PASS |
| Integrated Loudness | `-13.7 LUFS` | `-13.5 ± 0.5 LUFS` | PASS |
| True Peak | `-1.3 dBFS` | `<= -0.5 dBFS` | PASS |
| Voice-to-Music Ducking | `+21.67 dB` | `>= +14.0 dB` | PASS |
| ELI10 Script Audit | `100/100`, Grade `3.8`, `0` errors | Exit `0`, Grade `<= 5.5` | PASS |
| USA Localization Audit | `0` errors, `0` warnings | Exit `0` | PASS |
| `src/twentySecBusinessPart1/` TS Check | `0` errors | `0` errors | PASS |
| `src/Root.tsx` Isolation | Untouched | Untouched | PASS |

## Visual Inspection Summary (`contact_sheet.png`)
- **Zero-Blank-Frame (`localFrame = 0`):** Verified on S1 `f0000`, S2 `f0258`, S3 `f0372`, S4 `f0670`, S5 `f0886` — every scene opens with hero prop and initial typography visible.
- **Luminance Pendulum:** Strict `dark → light → dark → accent (#881337) → light → dark → accent (#881337)` alternation; zero consecutive repeats.
- **Safe-Zone Compliance:** Hero visuals (`Y: 300–780px`) and 4-Typeface spans (`Y: 820–1240px`) stay cleanly inside the Golden Action Box (`Y: 280–1280px`).
- **Typography & Branding:** Burgundy `#881337`, rose `#FB7185`, and blush `#FECDD3` used consistently with zero overlaps or clipping.
- **Illustrative Math Note:** Scene 5 gallon jug explicitly includes `*Illustrative US retail benchmark` matching `verified_calculations.json` (`$9,463.53/gal` from `$30 / 12 mL × 3,785.41 mL/gal`).
- **Minor Visual Note (Non-Blocking):** On Scene 5's opening frame (`f0886`), the white jug price text has low contrast against the unfilled white body during the first few frames before the burgundy ink level sweeps upward; peaks cleanly by `f1110` (`$9,463 PER GALLON*`).

## Overall Verdict: PASS
