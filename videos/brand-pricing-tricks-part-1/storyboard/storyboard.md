# Storyboard — Why Costco's $1.50 Hot Dog Never Changes Price

**Channel:** Business Things (`businessthingsxd`) · Accent: **Burgundy `#881337`**  
**Series:** Brand Pricing Tricks — Part 1  
**Slug:** `brand-pricing-tricks-part-1`  
**Format:** `1080×1920` @ `60 FPS` · Duration: **`49.50s` (`2970` frames)**  
**Audio Source:** `voiceover_gemini_original.mp3` (`en-us-koda`, `48.37s`, real Whisper alignment)

## Luminance Pendulum
`S1: dark` → `S2: light` → `S3: accent (#881337)` → `S4: light` → `S5: dark` → `S6: light` → `S7: accent (#881337)` → `S8: dark` → `S9: light` → `S10: dark` (Zero consecutive repeats!)

## Shot-by-Shot Production Blueprint

| Scene | Slug | Frames (60fps) | Time | Lum | Transition Out | Hero Visual (Safe-Zone Y: 300–780) | Peak Typography (Y: 820–1240) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| S1 | `rising_prices` | `0–198` | 0.00–3.30s | `dark` | `diagonal_slice` (12f) | Climbing price arrows & 1985→2025 bars | `prices crept up` / **`40 YEARS.`** (`slam`) |
| S2 | `still_buck_fifty` | `198–465` | 3.30–7.75s | `light` | `black_hole_iris` (10f) | Hot dog + soda cup + crisp `$1.50` price tag | `still a` / **`$1.50`** (`slam`) `HOW?` |
| S3 | `inflation_thermometer` | `465–832` | 7.75–13.87s | `accent` | `whip_pan_right` (10f) | Vertical inflation thermometer climbing from `$1.50` to `~$4.50` | `1985: normal` → **`~$4.50 TODAY`** (`stretch`) |
| S4 | `frozen_tag` | `832–1032` | 13.87–17.20s | `light` | `whip_pan_left` (10f) | Ice-locked Burgundy `$1.50` price tag | `tag stays` / **`FROZEN.`** (`slam`) |
| S5 | `door_magnet` | `1032–1320` | 17.20–22.00s | `dark` | `floor_dive` (12f) | Hot dog transformed into horseshoe door magnet pulling carts | `not lunch.` → **`DOOR MAGNET`** (`collide`) |
| S6 | `trust_card` | `1320–1660` | 22.00–27.67s | `light` | `diagonal_slice` (12f) | Friendly store gate + `$65` Gold Star membership card | `trust builds` → **`$65 CARD`** (`slam`) |
| S7 | `profit_split` | `1660–1986` | 27.67–33.10s | `accent` | `epiphany_flash` (10f) | FY2025 10-K split profit bar (`51.3%` Membership Fees) | `wild part:` → **`OVER HALF.`** (`slam`) |
| S8 | `full_cart` | `1986–2276` | 33.10–37.93s | `dark` | `whip_pan_right` (10f) | Overflowing bulk shopping cart rolling out the door | `then you roll out` / **`PACKED CART`** (`slam`) |
| S9 | `spotter_badge` | `2276–2552` | 37.93–42.53s | `light` | `z_tumble` (12f) | 1-second "Deal Spotter" eye badge at warehouse doorway | `spot the deal.` / **`LOOK UP.`** (`hinge_3d`) |
| S10 | `takeaway_resolution` | `2552–2970` | 42.53–49.50s | `dark` | `resolving_fade` (45f) | Dual lockup: `$1.50` magnet feeding `$65` card + full cart | `hero items build trust.` → **`CARDS & CARTS.`** |

## Invariants Verified
- Safe Zone: All hero visuals inside `Y: 300–780px`, typography inside `Y: 820–1240px`, X inside `90–990px`.
- Zero-Blank-Frame: Every scene renders hero prop + initial typography span at `localFrame = 0` (`opacity > 0`).
- Max Simultaneous Words: `<= 7` words per beat/sub-beat.
- Transitions: Every single cut lands inside a measured Whisper breath pause (`240ms–640ms`).
- Single Accent Rule: Burgundy `#881337` (with crisp rose highlights `#FB7185` / `#FECDD3` on dark/accent).
