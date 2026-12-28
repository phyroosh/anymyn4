# Creative Director Visual Editing Blueprint — 20-Sec Tech Part 2

**Title:** Why Phone Battery Sticks at 100% So Long  
**Channel:** `techthingsxd` ("Tech Things") — Brand Theme: Indigo (`#3730A3`)  
**Format:** 9:16 Vertical Short (`1080×1920` @ `60 FPS`)  
**Total Duration:** `29.00s` (`1740` frames @ `60 FPS`; VO = `28.27s` + `0.73s` resolve tail)  
**Luminance Pendulum:** `dark -> light -> dark -> accent (#3730A3) -> light -> dark -> light -> dark` (zero consecutive repeats)

---

## OUTPUT SECTION A: AUDIO ALIGNMENT TABLE & VOCAL SCORE

- Source: `videos/20-sec-tech-part-2/audio/voiceover_gemini_original.mp3`
- Alignment: `videos/20-sec-tech-part-2/audio/voiceover_alignment.json` (`81` words, `11` breath pauses)
- Vocal Score: `videos/20-sec-tech-part-2/audio/vocal_score.md`

```text
Why [P]does your [P][!]phone stick at [S]100 % [S]forever, [▮] [P]then [P][!]drop [P]to [S]90 in
five minutes?[~] [▮▮]
[P]That [!]number [!]isn't a real [P]tank.[~] [▮]
It's a smart, [S]smooth [P][S]guess.[~] [▮▮]
[!]Your [P][!]phone [S][!]reads [P][S]bumpy [S][!]volts [S]inside [P]the cell.[~] [▮▮]
[!]So [S]imagine a soft cushion at [P]the [P]top.[~] [▮▮]
[P]That [P][!]guards your [!]lithium [S]cell from [P]too much [S]charge, [▮▮] and [!]it makes you [!]feel
[!]full [!]longer.[~] [▮▮▮]
It hides a [!]small [S][!]floor near 1 % [P][S]too.[~] [▮▮▮]
Next [P]time [!]it [!]hangs at 100, [▮▮] relax.[~] [▮▮]
[P]That cushion [P][S]keeps your [P]battery [S]healthy.[~]
```

---

## OUTPUT SECTION B: NARRATIVE ARC & EMOTIONAL TIMELINE

| Scene | Beat | Window (60 FPS) | Luminance | Single Accent |
| :---: | :--- | :--- | :---: | :--- |
| 1 | Hook (Relatable Mystery) | `f0000–f0306` (5.10s) | `dark` | Crimson `#D32F2F` |
| 2 | Bridge / Myth Bust | `f0306–f0566` (4.33s) | `light` | Indigo `#3730A3` |
| 3 | Mechanism (Bumpy Voltage) | `f0566–f0760` (3.23s) | `dark` | Cyan `#00E5FF` |
| 4 | Pivot (Gas-Gauge Cushion) | `f0760–f0924` (2.73s) | `accent` (`#3730A3`) | White / `#C7D2FE` |
| 5 | Protection & Feel Full | `f0924–f1214` (4.83s) | `light` | Mint `#22A06B` |
| 6 | Expand (Bottom 1% Floor) | `f1214–f1408` (3.23s) | `dark` | Indigo Light `#818CF8` |
| 7 | Reassurance | `f1408–f1569` (2.68s) | `light` | Indigo `#3730A3` |
| 8 | Loop Payoff | `f1569–f1740` (2.85s) | `dark` | Mint `#22A06B` |

---

## OUTPUT SECTION C: CHRONOLOGICAL SHOT-BY-SHOT PRODUCTION STORYBOARD

All scenes strictly enforce:
- **Golden Action Box:** `X: 90–990px`, `Y: 280–1280px` (top `0–260px` & bottom `1350–1920px` dead zones clean).
- **Zero-Blank-Frame:** Both Hero SVG and Line 1 initial span are visible at `localFrame = 0` (`opacity > 0`).
- **Max 5–7 simultaneous words** on screen; 1–2 `"peak"` kinetic words per scene (`slam`, `stretch`, `type_strike`, `collide`).
- **Single Accent Rule:** Max 1 non-neutral accent per scene.

### Scene 1 — `battery_stuck_100` (`f0000–f0306`, `306f`)
- **Luminance:** `dark` (`#080808`) | **Accent:** Crimson `#D32F2F` | **Camera:** `slow_push` + `punch_in @ 74f`, `impact_jolt @ 184f`
- **Narration:** "Why does your phone stick at 100% forever, then drop to 90 in five minutes?"
- **Hero Visual (`pure_svg`):** Oversized dark-mode phone battery stuck at `100%` with glowing lock ring, then sub-beat snaps down quickly to `90%` with crimson drop arrow and generous pill padding.
- **Typography:**
  - Beat A: `stuck at` (`authority`) + `100%` (`monument`, `slam @ 74f`) / `forever?` (`prestige`)
  - Beat B (`+166f`): `then drops to` (`authority`) / `90%` (`monument`, `slam @ 42f`, Crimson) + `fast.` (`human`)
- **Transition Out:** `whip_pan_left` (10f) inside `[▮▮]` pause `f0284–f0328`.
- **SFX:** `pop` @ `1.24s` (100%), `drop_thud` @ `3.04s` (drop), `whoosh` @ `5.00s`.

### Scene 2 — `not_a_real_tank` (`f0306–f0566`, `260f`)
- **Luminance:** `light` (`#EBEBEB`) | **Accent:** Indigo `#3730A3` | **Camera:** `float_rise` + `impact_jolt @ 82f`
- **Narration:** "That number isn't a real tank. It's a smart, smooth guess."
- **Hero Visual (`pure_svg`):** Split visual comparing a liquid fuel tank with a clean X-out crossing over to a sleek rounded BMS chip dial reading `SMOOTH GUESS`.
- **Typography:**
  - Beat A: `not a real` (`authority`) / `tank.` (`monument`, `slam @ 82f`)
  - Beat B (`+124f`): `a smart` (`human`) / `guess.` (`monument`, `stretch @ 74f`, Indigo)
- **Transition Out:** `diagonal_slice` (12f) inside `[▮▮]` pause `f0542–f0589`.
- **SFX:** `pop` @ `6.50s` (tank), `chime_soft` @ `8.38s` (guess), `whoosh` @ `9.33s`.

### Scene 3 — `bumpy_volts_curve` (`f0566–f0760`, `194f`)
- **Luminance:** `dark` (`#080808`) | **Accent:** Cyan `#00E5FF` | **Camera:** `pan_lr` + `shake @ 92f`
- **Narration:** "Your phone reads bumpy volts inside the cell."
- **Hero Visual (`pure_svg`):** Lithium cell cross-section with a jagged, bouncing cyan voltage line overlaid by a smooth white dashed estimate curve.
- **Typography:**
  - `bumpy` (`prestige`) + `VOLTS` (`monument`, `stretch @ 92f`, Cyan) / `inside cell.` (`authority`)
- **Transition Out:** `floor_dive` (12f) inside `[▮▮]` pause `f0738–f0782`.
- **SFX:** `radar_ping` @ `10.50s` (bumpy), `radar_ping` @ `10.96s` (volts), `whoosh` @ `12.56s`.

### Scene 4 — `soft_top_cushion` (`f0760–f0924`, `164f`)
- **Luminance:** `accent` (`#3730A3` Indigo) | **Accent:** White `#FFFFFF` / `#C7D2FE` | **Camera:** `slow_push` + `punch_in @ 94f`
- **Narration:** "So imagine a soft cushion at the top."
- **Hero Visual (`pure_svg`):** Stylized tall battery chamber with a glowing plush pillow-like top safety cushion bar expanding softly at the ceiling (`TOP CUSHION`).
- **Typography:**
  - `soft` (`human`) + `CUSHION` (`monument`, `slam @ 94f`, White) / `at the top.` (`prestige`, `#C7D2FE`)
- **Transition Out:** `epiphany_flash` (10f) inside `[▮▮]` pause `f0911–f0937`.
- **SFX:** `cushion_pop` @ `14.24s` (cushion), `chime` @ `14.86s` (top), `whoosh` @ `15.30s`.

### Scene 5 — `guard_lithium_cell` (`f0924–f1214`, `290f`)
- **Luminance:** `light` (`#EBEBEB`) | **Accent:** Mint `#22A06B` | **Camera:** `float_rise` + `punch_in @ 23f`
- **Narration:** "That guards your lithium cell from too much charge, and it makes you feel full longer."
- **Hero Visual (`pure_svg`):** Shielded lithium cell deflecting a red overcharge surge bolt while holding a calm green `FULL LONGER` bar with crisp mint glow.
- **Typography:**
  - Beat A: `guards the` (`authority`) / `CELL.` (`monument`, `slam @ 70f`, Mint)
  - Beat B (`+182f`): `feel full` (`human`) / `LONGER.` (`monument`, `stretch @ 46f`, Mint)
- **Transition Out:** `diagonal_slice` (12f) inside `[▮▮▮]` pause `f1190–f1238`.
- **SFX:** `shield_click` @ `15.78s` (guards), `chime` @ `19.20s` (full), `whoosh` @ `20.13s`.

### Scene 6 — `bottom_safety_floor` (`f1214–f1408`, `194f`)
- **Luminance:** `dark` (`#080808`) | **Accent:** Indigo Light `#818CF8` | **Camera:** `gentle_pullback` + `impact_jolt @ 68f`
- **Narration:** "It hides a small floor near 1% too."
- **Hero Visual (`pure_svg`):** Battery bottom cutaway revealing a glowing Indigo safety floor cushion right beneath the `1%` bar (`SAFETY FLOOR`).
- **Typography:**
  - `small` (`human`) + `FLOOR` (`monument`, `slam @ 68f`, `#818CF8`) / `near 1% too.` (`authority`)
- **Transition Out:** `whip_pan_right` (10f) inside `[▮▮▮]` pause `f1379–f1438`.
- **SFX:** `pop` @ `21.36s` (floor), `pop` @ `22.04s` (1%), `whoosh` @ `23.36s`.

### Scene 7 — `hangs_at_100_relax` (`f1408–f1569`, `161f`)
- **Luminance:** `light` (`#EBEBEB`) | **Accent:** Indigo `#3730A3` | **Camera:** `slow_push` + `punch_in @ 122f`
- **Narration:** "Next time it hangs at 100, relax."
- **Hero Visual (`pure_svg`):** Calm rounded `100%` badge floating over soft concentric Indigo ripples with a minimal check pill reading `TOTALLY NORMAL`.
- **Typography:**
  - `hangs at 100?` (`authority`) / `relax.` (`prestige`, `slam @ 122f`, Indigo)
- **Transition Out:** `black_hole_iris` (10f) inside `[▮▮]` pause `f1549–f1589`.
- **SFX:** `toggle_click` @ `24.84s` (100), `chime_soft` @ `25.50s` (relax), `whoosh` @ `26.05s`.

### Scene 8 — `healthy_shield_loop` (`f1569–f1740`, `171f`)
- **Luminance:** `dark` (`#080808`) | **Accent:** Mint `#22A06B` | **Camera:** `slow_push` + `punch_in @ 95f`
- **Narration:** "That cushion keeps your battery healthy."
- **Hero Visual (`pure_svg`):** Glowing circular battery-shield seal uniting the top cushion + bottom floor inside a sleek cell ring (`BATTERY HEALTHY`).
- **Typography:**
  - `CUSHION KEEPS` (`monument`) / `it` (`human`) + `healthy.` (`prestige`, `slam @ 95f`, Mint)
- **Transition Out:** `resolving_fade` (36f) to end at `f1740` (`29.00s`).
- **SFX:** `toggle_click` @ `26.64s` (cushion), final resolve `chime` @ `27.74s` (healthy).

---

## OUTPUT SECTION D: TRANSITION SEQUENCE DIAGRAM

`S1 (dark)` --whip_pan_left--> `S2 (light)` --diagonal_slice--> `S3 (dark)` --floor_dive--> `S4 (accent)` --epiphany_flash--> `S5 (light)` --diagonal_slice--> `S6 (dark)` --whip_pan_right--> `S7 (light)` --black_hole_iris--> `S8 (dark)` --resolving_fade--> `END`

---

## OUTPUT SECTION E: PRODUCTION ASSET MANIFEST

- **Audio Master:** `public/audio/20-sec-tech-part-2/master_audio.mp3` & `videos/20-sec-tech-part-2/audio/master_audio.mp3` (48 kHz stereo, `-13.5 LUFS ± 0.5`, True Peak `<= -0.5 dBFS`)
- **Hero Visuals:** 8 bespoke `pure_svg` components in `src/twentySecTechPart2/HeroVisuals.tsx`
- **Composition:** `src/twentySecTechPart2/TwentySecTechPart2Video.tsx` using `UnifiedSceneRenderer`
