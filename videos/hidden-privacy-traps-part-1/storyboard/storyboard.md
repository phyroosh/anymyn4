# PHASE 0–5 PRODUCTION STORYBOARD — Hidden Privacy Traps (Part 1)

**Title:** Why Free VPN Apps Cost More Than Paid Ones  
**Slug:** `hidden-privacy-traps-part-1`  
**Channel:** `techthingsxd` ("Tech Things")  
**Brand Accent:** Indigo `#3730A3` (Highlight `#818CF8`, Secondary `#C7D2FE`)  
**Format:** 9:16 Vertical Short (`1080×1920` @ `60 FPS`)  
**Duration:** `56.00s` (`3360` frames; speech ends at `55.34s` / `f3320`)  
**Audio Source:** `videos/hidden-privacy-traps-part-1/audio/voiceover_gemini_original.mp3` (`en-us-arlo`)

---

## OUTPUT SECTION A: AUDIO ALIGNMENT & VOCAL SCORE
Full 148-word Whisper alignment table & 21 detected breath pauses live in:
- [`voiceover_alignment.json`](../audio/voiceover_alignment.json)
- [`vocal_score.md`](../audio/vocal_score.md)

## OUTPUT SECTION B: NARRATIVE ARC & LUMINANCE PENDULUM
Strict alternation — **zero consecutive duplicate luminances**:
`S1 dark -> S2 light -> S3 dark -> S4 accent (#3730A3) -> S5 light -> S6 dark -> S7 accent (#3730A3) -> S8 light -> S9 dark -> S10 light -> S11 dark`

- **Hook (`0.00–6.00s`):** Contradiction — download a privacy shield, hand history to a stranger.
- **Analogy (`6.00–19.27s`):** The Free Taxi Trick (`$0` ride, gas meter drains, trip list sold out back window).
- **Proof (`19.27–40.50s`):** Server bills, `7 IN 10` embedded trackers, ad-buyer funnel, bandwidth resale tunnel.
- **Payoff (`40.50–49.93s`):** Clean 1-tap fix (`HTTPS`, `Private DNS`, `Permissions`).
- **Resolution (`49.93–56.00s`):** Sticky rule — check how it pays its bills before tapping install.

## OUTPUT SECTION C: SHOT-BY-SHOT PRODUCTION STORYBOARD

| # | Slug | Frames (60 FPS) | Time | Luminance | Hero Visual (`pure_svg` Dark-Mode UI) | Primary Text (<=7 words) | Transition Out |
| :- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| S1 | `hook_vpn` | `f0000–f0360` (`360f`) | `0.00–6.00s` | `dark` | Shield phone app cracking open, leaking red dots | `free VPN` / `STRANGER.` | `diagonal_slice` (`12f`) |
| S2 | `free_taxi` | `f0360–f0720` (`360f`) | `6.00–12.00s` | `light` | Sleek Free Taxi card with `$0.00` fare meter | `here's the catch.` → `$0 BUCKS.` | `whip_pan_left` (`10f`) |
| S3 | `burns_gas` | `f0720–f0892` (`172f`) | `12.00–14.87s` | `dark` | Gas tank meter draining + unpaid bill badge | `still burns` `GAS.` | `floor_dive` (`12f`) |
| S4 | `back_window` | `f0892–f1156` (`264f`) | `14.87–19.27s` | `accent` | Taxi back window leaking animated trip-list arrows | `skip the door` → `trip list SOLD.` | `epiphany_flash` (`10f`) |
| S5 | `server_bills` | `f1156–f1438` (`282f`) | `19.27–23.97s` | `light` | Server rack + ticking monthly cost bill (`$5–$12/mo`) | `same trick.` → `real MONEY.` | `diagonal_slice` (`12f`) |
| S6 | `hidden_trackers` | `f1438–f1578` (`140f`) | `23.97–26.30s` | `dark` | Spy lens over app shell exposing red tracker pings | `hidden` `TRACKERS.` | `whip_pan_right` (`10f`) |
| S7 | `seven_of_ten` | `f1578–f1832` (`254f`) | `26.30–30.53s` | `accent` | 10-shield grid: 7 light up crimson, 3 stay clean | `7 IN 10` / `spy tools.` | `floor_dive` (`12f`) |
| S8 | `ad_buyers` | `f1832–f2028` (`196f`) | `30.53–33.80s` | `light` | Phone trip log streaming arrows to `$ AD BUYERS` | `SOLD TO ADS.` | `z_tumble` (`12f`) |
| S9 | `share_speed` | `f2028–f2430` (`402f`) | `33.80–40.50s` | `dark` | Split Wi-Fi tunnel + big shield icon cracking | `your SPEED.` → `shield icon.` | `epiphany_flash` (`10f`) |
| S10 | `one_tap_fix` | `f2430–f2996` (`566f`) | `40.50–49.93s` | `light` | 3-icon clean checklist (`HTTPS`, `DNS`, `PERMS`) | `HTTPS.` → `PRIVATE DNS.` | `black_hole_iris` (`10f`) |
| S11 | `check_the_bill` | `f2996–f3360` (`364f`) | `49.93–56.00s` | `dark` | 3-icon Bill Check Card + glowing Indigo shield | `free?` → `CHECK THE BILL.` | `resolving_fade` (`45f`) |

**Invariants verified:**
- Golden Action Box: `X: 90–990px`, `Y: 280–1280px` (Hero `Y: 300–780px`, Typography `Y: 820–1240px`).
- Zero-Blank-Frame: `localFrame = 0` visible on every scene (hero + Line 1 rendered at opacity > 0).
- Single Accent Rule: Indigo `#3730A3` / `#818CF8` brand core, semantic crimson `#D32F2F` for leak/risk beats, semantic mint `#22A06B` for clean fix beats.
- Transitions placed exclusively inside Whisper `[▮]` breath pauses (`>= 340ms`).

## OUTPUT SECTION D: TRANSITION SEQUENCE
`diagonal_slice` → `whip_pan_left` → `floor_dive` → `epiphany_flash` → `diagonal_slice` → `whip_pan_right` → `floor_dive` → `z_tumble` → `epiphany_flash` → `black_hole_iris` → `resolving_fade`

## OUTPUT SECTION E: PRODUCTION ASSET MANIFEST
- **Visuals:** 11 bespoke `pure_svg` dark-mode UI/motion components in `src/hiddenPrivacyTrapsPart1/HeroVisuals.tsx`.
- **Fonts:** `authority` (Inter), `prestige` (Playfair Display), `human` (Dancing Script), `monument` (Bebas Neue) via `src/kit/scene/fonts.ts`.
- **Audio:** Synthesized warm lo-fi ambient pad + tactile whoosh/pop/chime SFX via `scripts/build_hidden_privacy_traps_part_1_audio.py`, mastered to `-13.5 LUFS ± 0.5`, True Peak `<= -0.5 dBFS`.
