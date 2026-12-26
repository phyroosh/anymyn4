# Phase 0–5 Creative Director Storyboard — 20-Sec Money Part 2

- **Title:** How a $1,000 Stock Turns Into $100 Overnight
- **Composition ID:** `TwentySecMoneyPart2` (`1080×1920`, `60 FPS`, `1968` frames = **`32.80s`**)
- **Audio Source:** `videos/20-sec-money-part-2/audio/voiceover_gemini_original.mp3` (`32.47s`, `en-us-koda`)
- **Luminance Pendulum:** `dark -> light -> dark -> accent -> light -> dark -> light -> dark` (ZERO consecutive repeats)
- **Safe Zone:** Golden Action Box `X: 90–990px`, `Y: 280–1280px` | Zero-Blank-Frame at `localFrame = 0` on ALL 8 scenes

---

## OUTPUT SECTION A — AUDIO ALIGNMENT SUMMARY
- Full 88-word Whisper table & vocal score saved to [`vocal_score.md`](../audio/vocal_score.md) and [`voiceover_alignment.json`](../audio/voiceover_alignment.json).
- Emphasis RMS Threshold: `-22.72 dBFS`.
- Transitions land inside measured breath pauses (`300–700ms [▮▮]`).

## OUTPUT SECTION B — NARRATIVE ARC
1. **HOOK** (`f0000–f0318`, `dark`, crimson `#D32F2F`): `$1,000 → $100` ticker drop shock.
2. **REVERSAL** (`f0318–f0434`, `light`, mint `#22A06B`): `NOPE! 0% LOST` relief stamp.
3. **TOY SETUP** (`f0434–f0706`, `dark`, mint `#22A06B`): One giant `$1,000` whole pizza (`1 share`).
4. **THE CUT** (`f0706–f1006`, `accent` emerald `#085B3A`, glow `#FFF0BD`): Laser cut slices pizza into `10` equal pieces at `$100`.
5. **PROOF** (`f1006–f1206`, `light`, mint `#22A06B`): Balanced scale `10 × $100 = $1,000`.
6. **WHY** (`f1206–f1480`, `dark`, cyan `#00E5FF`): Mini wallets slide toward an affordable `$100` slice.
7. **LABEL-LAST** (`f1480–f1722`, `light`, mint `#22A06B`): `"stock split"` reveal card — slice size changes, never the pizza.
8. **RESOLUTION** (`f1722–f1968`, `dark`, resolution cyan `#38E1E5` + `#FFF0BD`): Iconic `SAME PIZZA` emerald seal.

## OUTPUT SECTION C — CHRONOLOGICAL SHOT-BY-SHOT STORYBOARD

| # | Slug | Frames (Duration) | Luminance | Single Accent | Transition Out | Hero Visual (SVG 2.5D, visible at `f0`) | Max On-Screen Words |
|---:|:---|:---|:---|:---|:---|:---|:---:|
| 1 | `ticker_drop` | `f0000–f0318` (5.30s) | `dark` | Crimson `#D32F2F` | `whip_pan_left` (10f) | Dramatic stock ticker plunging `$1,000 → $100` with glowing red chart drop & `-90%` tag | 6 |
| 2 | `nope_stamp` | `f0318–f0434` (1.93s) | `light` | Mint `#22A06B` | `diagonal_slice` (12f) | Sculpted `$0 LOST` emerald wax/badge stamp slamming cleanly onto studio card | 5 |
| 3 | `whole_pizza` | `f0434–f0706` (4.53s) | `dark` | Mint `#22A06B` | `floor_dive` (12f) | Rich golden whole pizza rotating gently with floating `$1,000` / `1 SHARE` badge | 5 |
| 4 | `pizza_slice` | `f0706–f1006` (5.00s) | `accent` | Warm Glow `#FFF0BD` | `epiphany_flash` (10f) | Golden laser slice lines cutting the pizza into 10 equal glowing wedges labeled `$100` | 6 |
| 5 | `same_total` | `f1006–f1206` (3.33s) | `light` | Mint `#22A06B` | `whip_pan_right` (10f) | Crisp emerald balance scale weighing `1 × $1,000` == `10 × $100` perfectly level | 6 |
| 6 | `more_buyers` | `f1206–f1480` (4.57s) | `dark` | Cyan `#00E5FF` | `diagonal_slice` (12f) | Glowing `$100` slice surrounded by sliding mini wallets/coins (`+MORE BUYERS`) | 6 |
| 7 | `stock_split_reveal` | `f1480–f1722` (4.03s) | `light` | Mint `#22A06B` | `black_hole_iris` (10f) | Split-card graphic showing 1 whole share transforming cleanly into 10 mini shares | 6 |
| 8 | `same_pizza_seal` | `f1722–f1968` (4.10s) | `dark` | Cyan `#38E1E5` + `#FFF0BD` | `resolving_fade` (40f) | Luminous resolution seal: `SAME PIZZA` with `10 × $100 = 1 × $1,000` ring | 6 |

## OUTPUT SECTION D — TRANSITION SEQUENCE DIAGRAM
`[1: dark] --whip_pan_left--> [2: light] --diagonal_slice--> [3: dark] --floor_dive--> [4: accent] --epiphany_flash--> [5: light] --whip_pan_right--> [6: dark] --diagonal_slice--> [7: light] --black_hole_iris--> [8: dark]`

## OUTPUT SECTION E — ASSET MANIFEST
- **Visuals:** 100% crisp sculpted editorial 2.5D SVG heroes in `src/twentySecMoneyPart2/HeroVisuals.tsx` (zero external watermarked stock, guaranteed instant render & zero blank frames).
- **Audio:** `public/audio/20-sec-money-part-2/master_audio.mp3` mastered from Gemini TTS + synthesized warm lo-fi Rhodes bed + tactile foley SFX (`-13.5 LUFS` ± 0.5, True Peak `<= -0.5 dBFS`).
- **Typography:** 4-Typeface Engine (`authority`, `prestige`, `human`, `monument`) from `src/kit/scene/fonts.ts`.
