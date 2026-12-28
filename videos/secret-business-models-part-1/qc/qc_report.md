# QC Report — Secret Business Models Part 1

**Overall Verdict: PASS**

## Episode Summary
- **Channel:** `businessthingsxd` ("Business Things") · Accent: Burgundy `#881337`
- **Series:** `secret-business-models` — Part 1
- **Title:** `Airlines Aren't Travel Companies—They're Banks`
- **Composition:** `SecretBusinessModelsPart1` (`src/secretBusinessModelsPart1/entry.ts` — `src/Root.tsx` untouched)
- **Format:** `1080×1920` (9:16), `60 FPS`, H.264 / AAC, `3858` frames (`64.32s`, `12.9 MB`)

## Gate Verification
| Check | Target | Measured | Result |
| :--- | :--- | :--- | :--- |
| Research & Math (`verify_calculations.py`) | Decimal-verified SEC 10-K | Delta FY2024 `$7.4B` Amex vs `$3.46B` net profit (`2.14×`), `5.61%` net margin | **PASS** |
| ELI10 Script Audit (`script.md`) | Grade `<= 5.5`, 0 errors | **100/100**, Grade `3.97`, 6 numbers, 0 errors/warnings | **PASS** |
| TTS Hygiene Audit (`elevenlabs_script.txt`) | `--tts-only`, 0 errors | **100/100**, Grade `3.97`, 0 errors/warnings | **PASS** |
| USA Localization Audit | 0 errors | 0 errors, 0 warnings | **PASS** |
| Audio Mastering (`ebur128`) | `-13.5 ± 0.5 LUFS`, TP `<= -0.5 dBFS` | **`-13.5 LUFS`**, TP **`-1.0 dBFS`**, LRA `3.2 LU`, V/M `+19.68 dB` | **PASS** |
| TypeScript (`npx tsc --noEmit`) | 0 errors | 0 errors | **PASS** |
| Luminance Pendulum | Zero consecutive repeats | `dark→light→dark→accent→light→dark→accent→light→dark→light→dark` | **PASS** |
| Zero-Blank-Frame (`localFrame=0`) | Hero + Line 1 visible | Verified visually in `01 S1_f000_hook` | **PASS** |
| Visual Contact Sheet (`4×3`, 12 frames) | Safe-Zone, contrast, zero overlap | Fixed S8 `2.1× BIGGER` badge overlap; re-rendered & verified **12/12 PASS** | **PASS** |
