# Storyboard — McDonald's Isn't a Burger Shop—It's a Landlord

**Episode:** `secret-business-models-part-2` (`businessthingsxd` / Business Things)  
**Resolution:** `1080×1920` @ `60 FPS` | **Total Frames:** `2988` (`49.80s` = `49.47s` VO + `0.33s` tail)  
**Brand Theme:** Burgundy Accent System (`accentBg: "#881337"`, `accentText: "#FFFFFF"`, `accentSecondary: "#FECDD3"`, dark rose `#FB7185`, soft gold `#FDE68A` for key/corner lot accents)  
**Luminance Pendulum:** `dark → light → dark → accent → light → dark → light → accent` (zero consecutive repeats)  
**Safe Action Zone:** Golden Action Box `Y: 280–1280px` | Zero-Blank-Frame (`localFrame = 0` visible)

## Phase 1–5 Locked Scene Table

| Scene | Slug | Luminance | Frames | Secs | Sub-Beats (local frame) | Hero Visual (`HeroVisuals.tsx`) | Peak Kinetic Word | Transition Out |
| :---: | :--- | :---: | :---: | :---: | :--- | :--- | :--- | :--- |
| 1 | `burger_hook` | `dark` | `0–294` | `4.90s` | `0` (hook), `130` ("smartest way") | `BurgerHookHero`: glowing burger flips aside on `f130` to reveal golden corner plot + rent key | `SMARTEST` (`slam` @ `f200`) | `whip_pan_left` (10f) |
| 2 | `stores_split` | `light` | `294–981` | `11.45s` | `0` (arches/43,000), `288` ("almost all"), `470` ("local store bosses") | `StoresSplitHero`: 43,000+ franchise dot map with ~95% burgundy dots paying monthly `$` rent | `43,000` (`slam` @ `f134`) / `95%` (`stretch` @ `f332`) | `diagonal_slice` (12f) |
| 3 | `how_26b` | `dark` | `981–1255` | `4.57s` | `0` (curiosity spike) | `RevenueVaultHero`: glowing `$25.9B` ledger tower + open question mark ring | `$26B` (`slam` @ `f146`) | `floor_dive` (12f) |
| 4 | `landlord_stamp` | `accent` | `1255–1406` | `2.52s` | `0` (reveal) | `LandlordStampHero`: tilted official `LANDLORD LEASE` rubber stamp slamming over property deed | `LANDLORD.` (`slam` @ `f95`) | `epiphany_flash` (10f) |
| 5 | `corner_lease` | `light` | `1406–1776` | `6.17s` | `0` (buys corner lot), `172` (rents back monthly) | `CornerLeaseHero`: prime street corner blueprint, store drops in, repeating `$` rent pulse arrow | `CORNER.` (`type_strike` @ `f154`) / `EVERY MONTH.` (`slam` @ `f320`) | `whip_pan_right` (10f) |
| 6 | `rent_vs_burgers` | `dark` | `1776–2164` | `6.47s` | `0` ($10B rent), `210` (beats burger sales) | `RentVsBurgersHero`: side-by-side comparison bars `$10.0B RENT` vs `$9.8B BURGERS` | `$10B` (`slam` @ `f106`) / `MORE.` (`collide` @ `f232`) | `diagonal_slice` (12f) |
| 7 | `margin_gap` | `light` | `2164–2510` | `5.77s` | `0` (fries 15¢), `198` (rent 84¢) | `MarginGapHero`: live dual margin meters — `15¢ FRIES` vs `84¢ RENT` (FY2024 10-K: 14.8% vs 83.9%) | `15¢` (`slam` @ `f91`) / `84¢` (`slam` @ `f258`) | `black_hole_iris` (10f) |
| 8 | `empire_seal` | `accent` | `2510–2988` | `7.97s` | `0` (bright arches), `214` (not a burger shop), `327` (landlord on every corner) | `EmpireSealHero`: glowing arches crown resting atop a golden-corner real-estate deed emblem | `LANDLORD` (`slam` @ `f363`) | `resolving_fade` (30f) |

## Pause-Safe Transition Verification
- All 7 transitions sit dead-center inside measured Whisper breath pauses (`540ms–920ms`).
- Audio bed ducks `>= +14 dB` under voice, subtle whooshes on transitions, crisp pops on peak kinetic slams, soft editorial chimes on `$26B`, `$10B`, `84¢`, and closing seal.
