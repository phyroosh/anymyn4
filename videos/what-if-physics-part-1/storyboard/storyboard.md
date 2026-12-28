# Storyboard — What Happens If Earth Stops Spinning 1 Second

**Episode:** `what-if-physics-part-1` · **Channel:** `spacethingsxd` (Space Things) · **Series:** What If Physics (Part 1)
**Format:** `1080×1920` (9:16 Vertical Short) @ **`60 FPS`** · **Duration:** **`56.50s` (`3,390` frames)**
**Audio Master:** `public/audio/what-if-physics-part-1/master_audio.mp3` (Target: `-13.5 LUFS ± 0.5`, TP `<= -0.5 dBFS`)
**Brand Accent:** Deep Violet **`#5B21B6`** (`accentBg`), Lavender **`#DDD6FE`** (`accentSecondary`), Highlight Violet **`#A78BFA`**

---

## OUTPUT SECTION A — AUDIO ALIGNMENT & KEY PAUSES
Source: `videos/what-if-physics-part-1/audio/voiceover_paced.mp3` (`atempo=1.22` over Gemini 3.8 Flash TTS `en-us-arlo`, real Whisper timestamps rescaled linearly by `1/1.22`).
- Spoken words: **181 words** · Speech ends at **`56.00s` (`f3360`)**
- Total video length: **`56.50s` (`f3390`)** (clean 0.50s tail decay)
- All 9 scene transitions land squarely inside real Whisper breath pauses `[▮]` (`344ms–705ms`).

## OUTPUT SECTION B — NARRATIVE ARC
1. **HOOK (`f0000–f0458`)**: Contrast feeling totally still vs flying east at `1,037 MPH`.
2. **BRIDGE / ANALOGY (`f0458–f1013`)**: The Giant Bus Slam — smooth highway cruise → slammed brakes.
3. **REVEAL (`f1013–f1747`)**: Earth is the spinning bus; stop the rock and air/oceans keep flying.
4. **SCALE (`f1747–f2380`)**: `1.8×` faster than a `575 MPH` jet; `5 football fields` in 1 sec; Mach `1.36` monster wind.
5. **TWIST (`f2380–f2871`)**: Poles (`0 MPH` sideways) vs Equator (`1,037 MPH`).
6. **RESOLUTION (`f2871–f3390`)**: Moving with the planet hides huge speed — inertia never stops.

## OUTPUT SECTION C — 10-SCENE PRODUCTION STORYBOARD

All scenes enforce:
- **Zero-Blank-Frame (`localFrame = 0` visible)** for both Hero SVG and Typography Line 1.
- **Golden Action Box (`X: 90–990px`, `Y: 280–1280px`)** — Hero `Y: 300–780px`, Type `Y: 820–1240px`.
- **Max 7 simultaneous words on screen**, 4-Typeface Engine (`authority`, `prestige`, `human`, `monument`).

| # | Slug | Frames | Luminance | Hero Visual (`HeroVisuals.tsx`) | Key On-Screen Copy (max 7w) | Transition Out |
|---:|:---|:---|:---|:---|:---|:---|
| 1 | `hook_still` | `f0000–f0458` | `dark` | `HookGlobeHero` — spinning Earth, glowing `#A78BFA` equator vector, `1,037 MPH` | `still right now?` / `fly east 1,037 MPH` | `diagonal_slice` (12f) |
| 2 | `smooth_bus` | `f0458–f0789` | `light` | `SmoothBusHero` — highway bus gliding on dashed road, calm rider | `like a smooth` / `highway bus.` | `whip_pan_left` (10f) |
| 3 | `bus_brakes` | `f0789–f1013` | `dark` | `BusBrakesHero` — crimson `#D32F2F` brake sparks, rider lunges forward | `driver slams` / `BRAKES.` | `epiphany_flash` (10f) |
| 4 | `earth_bus` | `f1013–f1388` | `accent` | `EarthBusHero` — globe wrapped with violet orbital track & east arrow | `Earth is a` / `GIANT BUS` | `diagonal_slice` (12f) |
| 5 | `rock_stops` | `f1388–f1747` | `dark` | `RockStopsHero` — locked crust vs air/ocean arrows ripping east | `rock stops.` / `air & oceans fly` | `floor_dive` (12f) |
| 6 | `jet_race` | `f1747–f1973` | `light` | `JetRaceHero` — live bar race: Jet `575 MPH` vs Earth `1,037 MPH` | `nearly 2× a` / `PASSENGER JET` | `whip_pan_right` (10f) |
| 7 | `five_fields` | `f1973–f2175` | `accent` | `FiveFieldsHero` — 5 yard-lined football fields swept by speed beam | `1 second:` / `5 FOOTBALL FIELDS` | `diagonal_slice` (12f) |
| 8 | `monster_wind` | `f2175–f2380` | `dark` | `MonsterWindHero` — Mach `1.36` wind streaks + shaking tree/debris silhouettes | `monster wind` / `BLASTS LOOSE` | `black_hole_iris` (10f) |
| 9 | `poles_twist` | `f2380–f2871` | `light` | `PolesTwistHero` — split comparison: Equator `1,037 MPH` vs Poles `0 MPH` | `at the poles?` / `0 MPH SIDEWAYS` | `z_tumble` (12f) |
| 10 | `inertia_seal` | `f2871–f3390` | `dark` | `InertiaSealHero` — closing orbital seal with glowing `#A78BFA` + `#38E1E5` rings | `moving hides speed.` / `INERTIA NEVER STOPS` | `resolving_fade` (45f) |

## OUTPUT SECTION D — LUMINANCE PENDULUM
`dark → light → dark → accent(#5B21B6) → dark → light → accent(#5B21B6) → dark → light → dark`
Zero consecutive luminance repeats.

## OUTPUT SECTION E — SOUND DESIGN & ASSET MANIFEST
- **Voiceover:** Gemini 3.8 Flash TTS (`en-us-arlo`), paced `1.22×` (`56.135s`).
- **BGM:** Synthesized warm cosmic space-pad + soft deep pulse in D-minor / F-major, vocal pocket notch `-4.5 dB @ 2.2 kHz`, sidechain ducked `>= +14 dB` below voice.
- **SFX (synthesized via numpy/scipy, frame-locked):** crisp transition whooshes, brake screech/thud at `f0840`, sub impact at `f0140` / `f1388`, supersonic wind sweep at `f2175`, gentle crystalline seal chime at `f3246`.
- **Visual Assets:** 100% bespoke crisp 2.5D geometric physics SVGs in `src/whatIfPhysicsPart1/HeroVisuals.tsx` — zero stock clutter, zero watermarks.
