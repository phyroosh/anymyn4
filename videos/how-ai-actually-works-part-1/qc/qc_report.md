# QC Report — AI Doesn't Think—It Plays This Word Game (`how-ai-actually-works-part-1`)

**Overall Verdict: PASS**

## Technical Verification
| Metric | Result | Target | Status |
| :--- | :--- | :--- | :---: |
| Resolution & Aspect | `1080×1920` (9:16) | `1080×1920` | PASS |
| Frame Rate | `60/1` FPS | `60` FPS | PASS |
| Duration | `59.01s` (`3540` frames, speech ends `57.72s`) | `~48–58s` + resolving fade | PASS |
| File Size | `9.4 MB` (`9,841,124` bytes) | H.264 + AAC 48 kHz | PASS |
| Integrated Loudness | **`-13.8 LUFS`** | `-13.5 LUFS ± 0.5` | PASS |
| True Peak | **`-1.0 dBFS`** | `<= -0.5 dBFS` | PASS |
| Loudness Range (LRA) | `3.1 LU` | Clean Short-form dynamics | PASS |
| TypeScript (`tsc --noEmit`) | `0` errors | `0` errors | PASS |
| `src/Root.tsx` | Untouched (`git status --short src/Root.tsx` empty) | Untouched | PASS |

## Script & Localization Audits
- `script/script.md`: **PASS — 100 / 100** (Grade `2.66`, `0` errors, `0` warnings)
- `voiceover/elevenlabs_script.txt --tts-only`: **PASS — 100 / 100** (Grade `2.66`, `0` errors, `0` warnings)
- `localization_manager.js audit how-ai-actually-works-part-1`: **PASS** (`0` errors, `0` warnings)
- `verify_calculations.py`: **PASS** (`62 + 21 + 16 + 1 = 100%`)

## Visual QC (`contact_sheet.png` + Scene 10 Still)
- **Zero-Blank-Frame:** Confirmed at `00.05s` (`f0003`) — dark-mode chat window and `"AI writes"` immediately visible.
- **Luminance Pendulum:** `dark → light → dark → accent (#3730A3) → light → dark → accent → light → dark → accent` (zero consecutive repeats).
- **Safe Zone (`Y: 280–1280px`):** All 10 scenes' hero visuals and 4-Typeface typography stay cleanly inside safe margins with zero clipping.
- **Signature Visual (`probability_bars`):** `mat 62%`, `couch 21%`, `moon 1%`, and `ILLUSTRATIVE SCORES · OTHER WORDS 16%` render sharply and legibly.
- **Scene 10 (`double_check_takeaway`):** Verified separately at `56.9s` — magnifying-glass verify badge + `"ALWAYS DOUBLE-CHECK."` crisp and balanced on `#3730A3` Indigo canvas.
- **Minor Observation (non-blocking):** At `37.60s` (`S7 Glue Loop`), the small green orbiting dot briefly passes across the `"A"` of `"ONE PIECE AT A TIME"` along its circular orbit.
