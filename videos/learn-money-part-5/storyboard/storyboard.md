# Production Storyboard — Why Selling $100 of Lemonade Leaves You Broke

**Slug:** `learn-money-part-5`
**Channel:** `anymyn-finance` (Green Matter)
**Series:** `learn-money-like-a-baby` — Part 5
**Format:** `1080×1920` (9:16) @ `60 FPS` | **Total Frames:** `3840` (`64.00s`)
**Audio Master:** `-13.5 LUFS` ± 0.5, True Peak `<= -0.5 dBFS`
**Luminance Pendulum:** `dark → light → dark → accent → light → dark → light → accent → light → dark` (0 consecutive repeats)

## Section A — Audio Alignment Summary
- Source: `videos/learn-money-part-5/audio/voiceover_gemini_original.mp3` (`63.02s`, `192` words, `32` pauses)
- Full word-level timestamps & RMS peaks: [`videos/learn-money-part-5/audio/vocal_score.md`](../audio/vocal_score.md)

## Section B — Narrative Arc & Emotional Timeline
1. **Hook (S1, 0.00–6.53s):** Shocking contradiction ($100 sold, almost nothing left)
2. **Rich Jar (S2, 6.53–14.37s):** Tangible joy of ten crisp $10 bills filling a glass jar
3. **The Drain (S3, 14.37–26.27s):** Five real costs grab bills right back out
4. **Vanished (S4, 26.27–31.37s):** Nine bills gone — $90 vanished
5. **One Lonely Bill (S5, 31.37–36.53s):** Quiet reveal of the single $10 bill left
6. **Label-Last Trio (S6–S8, 36.53–48.20s):** Revenue (in), Expenses (out), Profit (kept)
7. **Real-World Mirror (S9, 48.20–55.63s):** Huge grocery store keeping just a 2–3% sliver
8. **Resolution (S10, 55.63–64.00s):** Don't get fooled by a full jar — wealth lives in PROFIT

## Section C — Shot-by-Shot 60 FPS Breakdown

| Scene | Slug | Frames (Duration) | Time | Luminance | Single Accent | Transition Out | Hero Visual (Golden Box Y: 300–780) | Kinetic Peak Word(s) |
| :---: | :--- | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| 1 | `hook_lemonade` | `0–392` (`392f`) | `0.00–6.53s` | `dark` | `#D32F2F` / `#22A06B` | `diagonal_slice` (`12f`) | Glowing `$100` glass jar slamming onto void, tipping into `?` | `nothing.` (`slam`), `money go?` (`hinge_3d`) |
| 2 | `jar_fills` | `392–862` (`470f`) | `6.53–14.37s` | `light` | `#22A06B` | `whip_pan_left` (`10f`) | Sculptural clear glass jar filling with 10 stacked `$10` USD bills + counter | `rich?` (`slam`) |
| 3 | `costs_drain` | `862–1576` (`714f`) | `14.37–26.27s` | `dark` | `#D32F2F` | `epiphany_flash` (`10f`) | Animated `$10` bills flying out into 5 price-tag chips: Lemons `$22`, Sugar/Ice `$15`, Cups `$13`, Sign `$10`, Helper `$30` | `gone.` (`slam`), `paid.` (`type_strike`) |
| 4 | `ninety_vanished` | `1576–1882` (`306f`) | `26.27–31.37s` | `accent` | `#FFF0BD` glow | `floor_dive` (`12f`) | Emerald meter draining rapidly from `100%` down to `10%` with 9 ghosted bills | `vanished.` (`stretch`) |
| 5 | `one_bill_left` | `1882–2192` (`310f`) | `31.37–36.53s` | `light` | `#22A06B` | `diagonal_slice` (`12f`) | Quiet glass jar bottom holding one crisp emerald `$10` bill | `$10.` (`slam`) |
| 6 | `label_revenue` | `2192–2504` (`312f`) | `36.53–41.73s` | `dark` | `#00E5FF` | `whip_pan_right` (`10f`) | Luminous cyan inflow funnel pouring bills into `$100` tank labeled `REVENUE` | `REVENUE.` (`hinge_3d`) |
| 7 | `label_expenses` | `2504–2692` (`188f`) | `41.73–44.87s` | `light` | `#D32F2F` | `whip_pan_left` (`10f`) | Bold crimson outflow arrow draining `-$90` tank labeled `EXPENSES` | `EXPENSES.` (`slam`) |
| 8 | `label_profit` | `2692–2892` (`200f`) | `44.87–48.20s` | `accent` | `#FFF0BD` glow | `black_hole_iris` (`10f`) | Glowing slice & emerald vault seal keeping `+$10` labeled `PROFIT` | `PROFIT.` (`stretch`) |
| 9 | `grocery_mirror` | `2892–3338` (`446f`) | `48.20–55.63s` | `light` | `#22A06B` | `diagonal_slice` (`12f`) | Stacked retail bar comparison: Full Cart `$1,000` vs thin `2–3%` kept sliver (`$20–$30`) | `door.` (`slam`) |
| 10 | `final_takeaway` | `3338–3840` (`502f`) | `55.63–64.00s` | `dark` | `#38E1E5` + `#FFF0BD` | `resolving_fade` (`45f`) | Empty glowing jar fading into luminous emerald-cyan Profit Seal | `PROFIT.` (`slam`) |

## Section D — Zero-Blank-Frame & Safe-Zone Guarantees
- Every scene renders its Hero SVG at `opacity > 0` and initial headline `spans1[0]` at `sceneFrameOffset: 0`.
- All Hero props live inside `Y: 300–780px`; all Typography stacks live inside `Y: 820–1240px`; Dead Zones (`Y: 0–260px` and `Y: 1350–1920px`) remain clean canvas only.
- USD (`$`) currency exclusively. Max 5–7 words visible simultaneously.

## Section E — Production Asset Manifest
- **Hero Visuals:** 10 bespoke animated 2.5D/editorial SVG scenes in `src/learnMoneyPart5/HeroVisuals.tsx`.
- **Fonts:** `src/kit/scene/fonts.ts` (`authority`, `prestige`, `human`, `monument`).
- **Audio:** Gemini 3.8 Flash TTS (`en-us-koda`) + synthesized warm lo-fi Rhodes bed & tactile foley (`videos/learn-money-part-5/audio/build_audio.py`) mastered to `-13.5 LUFS`.
