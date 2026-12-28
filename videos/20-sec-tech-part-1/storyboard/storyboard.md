# Production Storyboard — Why Airplane Mode Charges Your Phone Faster

**Channel:** Tech Things (`techthingsxd`) · Accent: **Indigo `#3730A3`**  
**Format:** 9:16 Vertical Short (`1080×1920` @ `60 FPS`)  
**Audio Master:** `voiceover_gemini_original.mp3` (`30.42s`, `en-us-arlo`) + mastered bed (`31.00s`, `1860f`)  
**Luminance Pendulum:** `dark → light → dark → light → dark → accent (#3730A3) → light → dark → light`  
**Safe-Zone:** Golden Action Box `X: 90–990px`, `Y: 280–1280px` (Hero `Y: 300–780px`, Type `Y: 820–1240px`)

## Section A — Audio Alignment & Vocal Score
See [vocal_score.md](../audio/vocal_score.md) and [voiceover_alignment.json](../audio/voiceover_alignment.json) (102 words, 12 breath pauses >= 200ms).

## Section B — Chronological Shot-by-Shot Storyboard

| # | Slug | Frames (60fps) | Duration | Luminance | Accent | Transition Out | Hero Visual (`pure_svg`) | On-Screen Headline (≤7 words) |
|---:|:---|:---|:---:|:---|:---|:---|:---|:---|
| 1 | `low_battery_rush` | f0000–f0326 | 5.43s | `dark` | Crimson `#D32F2F` | `whip_pan_left` (10f) | Dark-mode phone plugged into cord, red 14% bar pulsing, subtle timer rush ring | `need 20% fast?` / `flip one switch.` |
| 2 | `locked_screen_busy` | f0326–f0496 | 2.83s | `light` | Indigo `#3730A3` | `diagonal_slice` (12f) | Locked dark-mode phone face with glowing screen-off pill & hidden spinning gears/dots | `screen is locked.` / `still busy.` |
| 3 | `tower_hunt_waves` | f0496–f0728 | 3.87s | `dark` | Cyan `#00E5FF` | `floor_dive` (12f) | Phone pulsing radar rings toward distant cell tower + Wi-Fi & Bluetooth orbiting badges | `Wi-Fi. Bluetooth.` / `distant towers.` |
| 4 | `weak_signal_yell` | f0728–f0948 | 3.67s | `light` | Crimson `#D32F2F` | `diagonal_slice` (12f) | 1-bar weak signal indicator flaring red, jagged shout waves firing outward across sky | `weak signal?` / `it yells louder.` |
| 5 | `wasted_wall_power` | f0948–f1118 | 2.83s | `dark` | Crimson `#D32F2F` | `whip_pan_right` (10f) | Wall-outlet lightning splitting: red leak arc diverted away from phone battery tank | `wall power` / `leaks away.` |
| 6 | `airplane_toggle_on` | f1118–f1301 | 3.05s | `accent` (`#3730A3`) | White/Light Indigo `#C7D2FE` | `epiphany_flash` (10f) | Sleek iOS/Android style Airplane Mode toggle sliding ON with crisp jet silhouette & silenced rings | `AIRPLANE MODE` / `radios go quiet.` |
| 7 | `direct_green_fill` | f1301–f1462 | 2.68s | `light` | Mint `#22A06B` | `black_hole_iris` (10f) | Unbroken glowing green charging line pouring energy drops straight into filling battery bar | `more power` / `fills the tank.` |
| 8 | `honest_minutes_badge` | f1462–f1654 | 3.20s | `dark` | Mint `#22A06B` | `diagonal_slice` (12f) | Clean minimal comparison card: weak-signal boost vs fast-charger normal, honest "few mins" pill | `saves a few` / `minutes.` |
| 9 | `flip_little_plane_loop` | f1654–f1860 | 3.43s | `light` | Indigo `#3730A3` | `resolving_fade` (36f) | Calm fast-fill closing badge with glowing green battery + little Indigo airplane switch | `RUSHING OUT?` / `flip that plane.` |

## Section C — Key Choreography & Invariants
- **Zero-Blank-Frame:** Every scene displays its SVG Hero (`opacity > 0`) and initial `TextSpan` at `localFrame = 0`.
- **Selective Kinetic Impact (max 1–2 `"peak"` words/scene):** `20%`, `switch.`, `busy.`, `louder.`, `leaks`, `AIRPLANE`, `fills`, `few`, `plane.` paired with beat-locked `cameraImpulses` (`punch_in`, `impact_jolt`, `shake`).
- **Transitions:** Every transition executes inside a detected breath pause `[▮]` (500–800ms), never mid-word.
- **Audio:** Subtle warm lo-fi Rhodes pad + tactile synthesized SFX (toggle click, radio ping, red leak tick, green fill chime, soft whooshes) mastered to `-13.5 LUFS ± 0.5`, True Peak `<= -0.5 dBFS`.
