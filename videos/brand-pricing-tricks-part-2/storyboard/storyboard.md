# Creative Director Visual Editing Blueprint — brand-pricing-tricks-part-2

**Title:** Why Movie Popcorn Costs 10x More Than Corn  
**Channel:** Business Things (`businessthingsxd`) — Burgundy Accent System (`#881337` / `#FB7185` / `#FECDD3`)  
**Format:** Short-Form 9:16 Vertical (`1080×1920` @ `60 FPS`)  
**Total Duration:** `48.30s` (`2898` frames; VO ends at `47.16s` / `f2830` + `1.14s` resolving tail)  
**Luminance Pendulum:** `dark → light → accent → dark → light → accent → dark → light → dark → accent`  
**Golden Action Box:** `X: 90–990px`, `Y: 280–1280px` (Hero `Y: 300–780px`, Type `Y: 820–1240px`)

## Section A — Breath-Pause Cut Schedule (Real Whisper Timing)

| Scene | Slug | Frames (60 FPS) | Time (s) | Dur (s) | Luminance | Transition Out | Pause Window |
|---:|:---|:---|:---|:---:|:---|:---|:---|
| 1 | `popcorn_vs_ticket` | `f0000–f0291` | `0.00–4.85s` | 4.85 | `dark` | `whip_pan_left` (10f) | `[▮▮]` `f0270–f0312` |
| 2 | `corn_markup` | `f0291–f0644` | `4.85–10.73s` | 5.88 | `light` | `diagonal_slice` (12f) | `[▮▮]` `f0624–f0664` |
| 3 | `two_registers` | `f0644–f0908` | `10.73–15.13s` | 4.40 | `accent` | `floor_dive` (12f) | `[▮▮]` `f0887–f0929` |
| 4 | `register_hollywood` | `f0908–f1280` | `15.13–21.33s` | 6.20 | `dark` | `whip_pan_right` (10f) | `[▮]` `f1272–f1288` |
| 5 | `opening_weekend` | `f1280–f1425` | `21.33–23.75s` | 2.42 | `light` | `black_hole_iris` (10f) | `[▮▮▮]` `f1400–f1450` |
| 6 | `register_snacks` | `f1425–f1670` | `23.75–27.83s` | 4.08 | `accent` | `epiphany_flash` (10f) | `[▮▮]` `f1656–f1685` |
| 7 | `eighty_cents` | `f1670–f1941` | `27.83–32.35s` | 4.52 | `dark` | `diagonal_slice` (12f) | `[▮▮]` `f1920–f1962` |
| 8 | `pays_the_lights` | `f1941–f2375` | `32.35–39.58s` | 7.23 | `light` | `whip_pan_left` (10f) | `[▮▮▮]` `f2350–f2400` |
| 9 | `not_snack_shops` | `f2375–f2578` | `39.58–42.97s` | 3.38 | `dark` | `black_hole_iris` (10f) | `[▮▮]` `f2566–f2591` |
| 10 | `marquee_seal` | `f2578–f2898` | `42.97–48.30s` | 5.33 | `accent` | `resolving_fade` (42f) | end tail `f2830–f2898` |

## Section B — Narrative Arc & Visual Assets

1. **Hook (`popcorn_vs_ticket` — dark):** Giant red-and-cream striped movie popcorn bucket overflowing with golden popped corn towering over a modest cinema ticket stub. Peak word `MORE` slams at `f0148`.
2. **Price Gap (`corn_markup` — light):** Tiny golden corn kernel (`<$1`) paired with a clean 10× towering price bar rising into Burgundy `#881337`. Peak `10×` slams at `f0565`.
3. **Pivot (`two_registers` — accent):** Crisp architectural split showing two vintage-modern cash registers side by side (`REG 1` Tickets vs `REG 2` Snacks) with generous internal padding. Peak `TWO` slams at `f0776`.
4. **Register 1 (`register_hollywood` — dark):** Classic perforated movie ticket feeding a clean horizontal split bar sending ~50% away along a dotted flight arc to a film reel (`HOLLYWOOD`). Peak `HALF` slams at `f1068`.
5. **Opening Weekend (`opening_weekend` — light):** Calendar weekend badge + rising studio-share bar sliding past 50%. Peak `MORE.` uses `stretch` across `f1376–f1400`.
6. **Register 2 (`register_snacks` — accent):** Warm buttered popcorn bucket + tall striped soda cup with straw glowing inside a plush cream highlight plate. Peak `TWO` uses `type_strike` at `f1470`.
7. **Margin Payoff (`eighty_cents` — dark):** Live profit-margin slice bar: `20¢` corn/cup vs glowing `80¢` kept inside the theater. Peak `80¢` slams at `f1801`.
8. **Real Business (`pays_the_lights` — light):** Three crisp icon cards powered by golden popcorn energy — `RENT`, `SCREEN`, `LIGHTS` — anchored below a doorway ticket pull arrow. Peak `LIGHTS.` slams at `f2327`.
9. **Myth Flip (`not_snack_shops` — dark):** Crossed-out "SNACK SHOP" awning icon morphing into balanced film reel + popcorn emblem. Peak `AREN'T` slams at `f2429`.
10. **Loop Seal (`marquee_seal` — accent):** Glowing retro cinema marquee ring with pulsing warm bulbs (`#FDE68A`) framing `OPEN FOR BUSINESS` seal. Peak `OPEN.` slams at `f2812`.

## Section C — Constraints Checklist
- Zero consecutive identical luminances (`dark`/`light`/`accent` strictly alternating).
- Zero blank frames at `localFrame = 0` (hero + first text span visible immediately).
- Single Accent Rule per scene (`#FB7185` on dark, `#881337` on light, `#FECDD3`/`#FFFFFF` on Burgundy accent).
- Max 5–7 simultaneous words on screen, crisp flat 2D typography, USD `$` / `¢` only.
- Generous padding inside every pill/card/badge in `HeroVisuals.tsx`.
- Audio mastered to `-13.5 LUFS ± 0.5`, True Peak `<= -0.5 dBFS`, V-M `>= +14 dB`.
