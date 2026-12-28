# QC Report — Hidden Privacy Traps (Part 1)

**Title:** Why Free VPN Apps Cost More Than Paid Ones  
**Slug:** `hidden-privacy-traps-part-1`  
**Channel:** `techthingsxd` ("Tech Things") · **Accent:** Indigo `#3730A3`  
**Master Render:** `videos/hidden-privacy-traps-part-1/renders/hidden_privacy_traps_part_1_master.mp4`  
**Studio Render:** `studio/renders/hidden_privacy_traps_part_1_master.mp4`  
**Contact Sheet:** `videos/hidden-privacy-traps-part-1/qc/contact_sheet.png`  
**Thumbnail:** `studio/control-center/data/thumb_hidden-privacy-traps-part-1.png`

---

## Technical Verification
- **Resolution / FPS:** `1080×1920` (9:16), `60 FPS`, `3360` frames (`56.00s`)
- **Video Codec:** `h264`, `yuv420p`, `10.6 MB` (`10,596,088` bytes)
- **Audio Codec:** `aac`, `48000 Hz`, stereo
- **Integrated Loudness:** **`-14.0 LUFS`** (target `-13.5 ± 0.5 LUFS`) — PASS
- **True Peak:** **`-1.2 dBFS`** (`<= -0.5 dBFS`) — PASS
- **LRA:** **`2.8 LU`**
- **Voice-to-Music Margin:** **`+25.24 dB`** (`>= +14 dB`) — PASS
- **TypeScript (`npx tsc --noEmit`):** **0 errors** — PASS
- **`src/Root.tsx` Isolation:** Untouched (`entry.ts` standalone `registerRoot`) — PASS

## Script & Localization Audits
- **ELI10 Script Audit (`script.md`):** **100 / 100**, Grade `3.32`, 0 errors, 0 warnings — PASS
- **TTS Hygiene Audit (`elevenlabs_script.txt --tts-only`):** **100 / 100**, Grade `3.32`, 0 errors, 0 warnings — PASS
- **USA Localization Audit:** **0 errors, 0 warnings** — PASS

## Visual Inspection Summary (12-Frame Contact Sheet + S8 Peak Check)
- **Safe-Zone (`Y: 280–1280px`):** All 11 bespoke SVG hero visuals and 4-typeface headlines remain cleanly inside the Golden Action Box with ample negative space.
- **Luminance Pendulum:** Strict alternation verified (`dark -> light -> dark -> accent -> light -> dark -> accent -> light -> dark -> light -> dark`) with zero back-to-back repeats.
- **Brand Identity:** Indigo `#3730A3` / `#818CF8` / `#C7D2FE` applied consistently across accent canvases, underlines, highlights, and UI chrome.
- **Typography & Kinetic Slams:** Sharp legibility, clean highlight box wipes (`$0`, `SOLD`, `7 IN 10`, `PRIVATE DNS.`, `PAYS THE BILL.`), and particle accents.
- **USD Localization:** `$0.00 FARE`, `$0 BUCKS.`, `$12/mo`, `$ AD BUYERS`.
- **Minor Notes (non-blocking):** `STRANGER` circle text in S9 (`share_speed`) is slightly snug against its circular border; S1 shield flap rotates dramatically across the `FREE VPN` badge on reveal.

## Overall Verdict: PASS
