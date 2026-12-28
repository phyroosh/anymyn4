# Storyboard — Why $1 Buys Half as Much Today (`learn-money-part-8`)

**Channel:** Green Matter (`anymyn-finance`) | **Brand Theme:** Emerald (`#085B3A`)  
**Format:** 9:16 Vertical Short (`1080×1920`, `60 FPS`, `3372` frames = `56.20s`)  
**Voice:** `en-us-koda` (`gemini-3.8-flash-tts`), real speech end `55.60s` (`f3336`)  
**Luminance Pendulum:** `dark → light → dark → accent → light → dark → light → accent → dark` (zero consecutive repeats)  
**Golden Action Box:** `X: 90–990px`, `Y: 280–1280px` | **Zero-Blank-Frame:** Hero & Line 1 visible at `localFrame = 0`.

| Scene | Slug | Frame Window | Canvas | Accent | Transition Out | Hero Visual | Kinetic Peak / Impulse |
|---:|:---|:---|:---|:---|:---|:---|:---|
| S1 | `hook_shoebox` | `f0000–f0424` (7.07s) | `dark` | `#D32F2F` | `diagonal_slice` | `ShoeboxDollarHero`: 2.5D shoebox with crisp green `$1` bill whose right half ghosts out at `f0322` | `vanishes.` (`f0370`) `shatter` + `shake` |
| S2 | `snack_basket_then` | `f0424–f0865` (7.35s) | `light` | `#22A06B` | `whip_pan_left` | `SnackBasketThenHero`: Full 2000 movie-snack basket (striped popcorn, soda cup, candy bar) + emerald `$1.00` badge | `whole` (`f0689`) `punch_in` |
| S3 | `open_lid_today` | `f0865–f1332` (7.78s) | `dark` | `#00E5FF` | `floor_dive` | `OpenLidTodayHero`: Shoebox lid flips open revealing crisp `$1` bill + `25 YEARS` stamp + counter grid | `today.` (`f0954`) `slam` + `cold.` (`f1286`) `tilt_kick` |
| S4 | `price_tag_flip` | `f1332–f1530` (3.30s) | `accent` | `#FFFFFF` | `diagonal_slice` | `PriceTagFlipHero`: Giant swinging price tag flipping `$1.00` → **`$1.87`** over snack silhouette | `$1.87` (`f1478`) `slam` + `punch_in` |
| S5 | `fifty_three_cents` | `f1530–f1798` (4.47s) | `light` | `#D32F2F` | `whip_pan_right` | `ShrinkingBasketHero`: Snack basket bar shrinks from `100%` to **`53¢`** with crimson hatched missing half | `53¢` (`f1610`) `shatter` + `gone.` (`f1762`) `shake` |
| S6 | `no_thief_closet` | `f1798–f2008` (3.50s) | `dark` | `#00E5FF` | `epiphany_flash` | `NoThiefClosetHero`: Magnifying glass over locked closet door + dashed thief silhouette crossed out | `NO THIEF` (`f1908`) `slam` |
| S7 | `twenty_five_steps` | `f2008–f2708` (11.67s) | `light` | `#D32F2F` | `diagonal_slice` | `TwentyFiveStepsHero`: Escalator of 25 tiny rising steps (`2000 → 2025`, `~+2.5%/yr`) building into a steep wall | `BOOM` (`f2551`) `collide` + `shake` |
| S8 | `inflation_stamp` | `f2708–f3074` (6.10s) | `accent` | `#FFFFFF` | `black_hole_iris` | `InflationSealHero`: Crisp intact `$1` bill beside rising price tags stamped **`INFLATION`** | `INFLATION` (`f2790`) `slam` + `punch_in` |
| S9 | `final_loop_seal` | `f3074–f3372` (4.97s) | `dark` | `#38E1E5` | `resolving_fade` | `FinalLoopSealHero`: Balanced split emblem: `SAME $1` (untouched emerald) vs `HALF POWER` (shrinking cyan meter) | `real power` (`f3187`) `gentle_pullback` |

## Audio Mix Spec
- Warm emerald-friendly lo-fi Rhodes chord pad (Dm9 → Bbmaj7 → Fmaj7 → Cmaj7 → Gm7), low-passed at `1450 Hz`, sidechain-ducked under `en-us-koda` (`V-M >= +14 dB`).
- Crisp tactile SFX (whooshes at breath transitions, shoebox lid pop, price-tag flip tick, sub-thud on `$1.87` & `BOOM`, glass chime on `INFLATION` & loop seal).
- 2-pass `ffmpeg loudnorm` → **`-13.5 LUFS ± 0.5`**, True Peak **`<= -0.5 dBFS`**.
