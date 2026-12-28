# Creative Director Visual Editing Blueprint — 20-Sec Life Part 4
**Title:** Why Mirroring People Works in 10 Seconds
**Channel:** Life Things (`lifethingsxd`) — Sapphire Brand Theme (`#1E4E79`)
**Format:** 9:16 Vertical (`1080×1920` @ `60 FPS`) | **Duration:** `33.40s` (`2004` frames)
**Voiceover:** `voiceover_gemini_original.mp3` (`32.71s`, speech ends `32.46s` = `f1948`, `en-us-arlo`)
**Master Audio Target:** `-13.5 LUFS ± 0.5`, True Peak `<= -0.5 dBFS`, stereo 48 kHz

---

## OUTPUT SECTION A: AUDIO ALIGNMENT TABLE & VOCAL SCORE

See full raw table in `videos/20-sec-life-part-4/audio/vocal_score.md`. Key transition pauses (`>= 200ms`):

| Transition | After -> Before | Whisper Pause Window | Cut Frame | Gap (ms) | Marker |
| :--- | :--- | :--- | :---: | :---: | :---: |
| S1 -> S2 | trying? -> That's | `f0280 – f0318` | `f0298` | 640ms | `[▮▮]` |
| S2 -> S3 | trust. -> Try | `f0619 – f0660` | `f0640` | 680ms | `[▮▮]` |
| S3 -> S4 | move. -> They | `f0978 – f1019` | `f0998` | 680ms | `[▮▮]` |
| S4 -> S5 | follow. -> Copy | `f1316 – f1358` | `f1336` | 700ms | `[▮▮]` |
| S5 -> S6 | creepy. -> Keep | `f1480 – f1502` | `f1491` | 380ms | `[▮]` |
| S6 -> S7 | home, -> just | `f1861 – f1884` | `f1872` | 380ms | `[▮]` |

---

## OUTPUT SECTION B: NARRATIVE ARC & EMOTIONAL TIMELINE

- **Pendulum:** `dark -> light -> accent -> dark -> light -> accent -> dark` (zero consecutive repeats).
- **S1 HOOK (`dark`, Electric Cyan):** Instant recognition—best friends leaning back in sync.
- **S2 BRIDGE (`light`, Sapphire):** Name the invisible force (*mirroring*).
- **S3 THE TRICK (`accent` `#1E4E79`, Gold):** The Invisible Twin Trick — match 30% of their energy.
- **S4 ACTION DEMO (`dark`, Electric Cyan):** Two concrete cues (*slow down*, *wait a beat*).
- **S5 TENSION (`light`, Crimson):** Contrast warning—100% robot copy feels creepy.
- **S6 REWARD (`accent` `#1E4E79`, Gold):** Gentle matching builds quiet safety & home rhythm.
- **S7 LOOP SEAL (`dark`, Resolution Cyan):** Echoes S1 twin silhouettes for seamless replay.

---

## OUTPUT SECTION C: SHOT-BY-SHOT PRODUCTION STORYBOARD

### Scene 1 — `hook_twins` (`f0000 – f0298` | `4.97s`)
- **Luminance:** `dark` (`#080808`) | **Single Accent:** Electric Cyan `#00E5FF`
- **Safe Zone:** Hero `Y: 300–760px`, Type `Y: 840–1220px`, Golden Box `X: 90–990px, Y: 280–1280px`.
- **Hero (`TwinLeanHookHero`, pure SVG):** Two clean minimal silhouettes facing a soft table center; at `localFrame = 0` both are already visible (`opacity: 1`). Both lean back smoothly together synced to `"lean back"` (`f0092–f0134`), radiating a concentric cyan sync pulse on `"exact same second"` (`f0151–f0216`).
- **Typography (max 6 words on screen):**
  - Beat 1 (`localFrame = 0`): `best friends` (`authority`, `#B8B8B8`) + `sync up?` (`prestige`, `#FFFFFF`, cyan underline at `f0070`)
  - Beat 2 (`localFrame = 150`): `exact same` (`human`, `#B8B8B8`) + `SECOND.` (`monument`, `#00E5FF`, `kinetic: "slam"` at `triggerFrameOffset: 40` landing on `"second"` `f0190`)
- **Camera:** `slow_push` + `punch_in` at `f0190`.
- **Transition Out:** `diagonal_slice` (`12f`) inside `[▮▮]` pause `f0280–f0318`.
- **SFX:** `sub_thump` (`f0002`), subtle `pop` on `"lean back"` (`f0112`), `impact_hit` on `"second"` (`f0190`), `whoosh` transition (`f0286`).

### Scene 2 — `mirror_brain` (`f0298 – f0640` | `5.70s`)
- **Luminance:** `light` (`#EBEBEB`) | **Single Accent:** Sapphire `#1E4E79`
- **Hero (`MirrorWaveHero`, pure SVG):** Two crisp paired horizontal waveforms (Lead in charcoal `#191919`, Echo in Sapphire `#1E4E79`) gliding into phase alignment over `"mirroring"`, with clean posture arc nodes glowing on `"pace"` (`f0504`) and `"posture"` (`f0534`). Visible at `localFrame = 0`.
- **Typography:**
  - Beat 1 (`localFrame = 0`): `that's` (`human`, `#525252`) + `MIRRORING.` (`monument`, `#1E4E79`, `kinetic: "stretch"` spanning `"mirroring"` `f0340–f0378` offset `42`)
  - Beat 2 (`localFrame = 156`): `pace &` (`authority`, `#525252`) + `posture.` (`prestige`, `#191919`, sapphire underline)
- **Camera:** `pan_lr` + `impact_jolt` at `f0042` (`f0340` global).
- **Transition Out:** `whip_pan_left` (`10f`) inside `[▮▮]` pause `f0619–f0660`.
- **SFX:** `chime` on `"mirroring"` (`f0340`), soft `tick` on `"pace"` (`f0504`) & `"posture"` (`f0534`), `whip` (`f0630`).

### Scene 3 — `thirty_dial` (`f0640 – f0998` | `5.97s`)
- **Luminance:** `accent` (`#1E4E79` Sapphire) | **Single Accent:** Warm Gold `#F4C44E`
- **Hero (`ThirtyDialHero`, pure SVG):** Tactile semicircular calibration gauge (`0%` to `100%`) with generous padding inside rounded pills; needle sweeps smoothly and locks into the glowing Gold `30%` sweet-spot arc (`"30%"` `f0811–f0865`). Dashed red-muted zone above `70%` shows `"too much"`. Visible at `localFrame = 0`.
- **Typography:**
  - Beat 1 (`localFrame = 0`): `invisible` (`authority`, `#CBE1F4`) + `twin trick.` (`prestige`, `#FFFFFF`)
  - Beat 2 (`localFrame = 160`): `match just` (`human`, `#CBE1F4`) + `30%` (`monument`, `#F4C44E`, `kinetic: "slam"` at `triggerFrameOffset: 12` landing on `f0812`)
- **Camera:** `slow_push` + `punch_in` at `f0172` (`f0812` global).
- **Transition Out:** `floor_dive` (`12f`) inside `[▮▮]` pause `f0978–f1019`.
- **SFX:** `pop` on `"twin"` (`f0724`), dial `tick` sweep (`f0795–f0812`), crisp `lock_chime` (`f0812`), `whoosh_low` (`f0986`).

### Scene 4 — `two_moves` (`f0998 – f1336` | `5.63s`)
- **Luminance:** `dark` (`#080808`) | **Single Accent:** Electric Cyan `#00E5FF`
- **Hero (`TwoMovesHero`, pure SVG):** Clean two-row tactile card stack with generous padding: Top pill — slow descending breath wave (`"slow down"`). Bottom pill — leaning arrow + `"1 BEAT"` pause timer ring that fills cleanly before the echo arrow follows (`"wait a beat, then follow"`). Visible at `localFrame = 0`.
- **Typography:**
  - Beat 1 (`localFrame = 0`): `they slow` (`authority`, `#B8B8B8`) + `down?` (`prestige`, `#FFFFFF`) + `breathe slower.` (`human`, `#00E5FF`, offset `96`)
  - Beat 2 (`localFrame = 166`): `wait a` (`authority`, `#B8B8B8`) + `BEAT.` (`monument`, `#00E5FF`, `kinetic: "type_strike"` at `triggerFrameOffset: 88` landing on `"beat"` `f1255`)
- **Camera:** `drift_up` + `impact_jolt` at `f0257` (`f1255` global).
- **Transition Out:** `whip_pan_right` (`10f`) inside `[▮▮]` pause `f1316–f1358`.
- **SFX:** soft `exhale_pad` on `"breathe"` (`f1096`), `wood_tick` on `"beat"` (`f1255`), `pop` on `"follow"` (`f1296`), `whip` (`f1326`).

### Scene 5 — `robot_warning` (`f1336 – f1491` | `2.58s`)
- **Luminance:** `light` (`#EBEBEB`) | **Single Accent:** Crimson `#D32F2F`
- **Hero (`RobotWarningHero`, pure SVG):** Stiff geometric robotic head/mirror clone with jagged sawtooth red wave & `"100% COPY"` pill crossed out with an animated crimson X strike (`"creepy"` `f1457`). Visible at `localFrame = 0`.
- **Typography:**
  - Single punchy stack (`localFrame = 0`): `copy like a` (`authority`, `#525252`) + `ROBOT?` (`monument`, `#D32F2F`, `kinetic: "slam"` at `triggerFrameOffset: 60` landing on `"robot"` `f1397`) + `feels creepy.` (`prestige`, `#191919`, offset `110`).
- **Camera:** `static_tension` + `shake` at `f0061` (`f1397` global).
- **Transition Out:** `epiphany_flash` (`10f`) inside `[▮]` pause `f1480–f1502`.
- **SFX:** subtle `error_buzz` on `"robot"` (`f1397`), `strike_thump` on `"creepy"` (`f1457`), bright `flash_swell` (`f1481`).

### Scene 6 — `safe_rhythm` (`f1491 – f1872` | `6.35s`)
- **Luminance:** `accent` (`#1E4E79` Sapphire) | **Single Accent:** Warm Gold `#F4C44E`
- **Hero (`SafeRhythmHero`, pure SVG):** Smooth glowing heart/shield ring cradling two gentle curved waves moving in cozy harmony (`"gentle"`, `"safe"`, `"familiar rhythm"`, `"home"`). Visible at `localFrame = 0`.
- **Typography:**
  - Beat 1 (`localFrame = 0`): `keep it` (`human`, `#CBE1F4`) + `GENTLE.` (`monument`, `#F4C44E`, offset `33`) + `brain feels safe.` (`prestige`, `#FFFFFF`, offset `158`)
  - Beat 2 (`localFrame = 248`): `familiar rhythm` (`authority`, `#CBE1F4`) + `HOME.` (`monument`, `#F4C44E`, `kinetic: "stretch"` at `triggerFrameOffset: 102` on `"home"` `f1842`)
- **Camera:** `slow_push` + gentle `tilt_kick` at `f0160` (`f1651` global).
- **Transition Out:** `z_tumble` (`12f`) inside `[▮]` pause `f1861–f1884`.
- **SFX:** warm `chime` on `"safe"` (`f1651`), soft `chord_swell` on `"home"` (`f1842`), `whoosh` (`f1860`).

### Scene 7 — `loop_seal` (`f1872 – f2004` | `2.20s`)
- **Luminance:** `dark` (`#080808`) | **Single Accent:** Resolution Cyan `#38E1E5`
- **Hero (`LoopSealHero`, pure SVG):** Returns cleanly to the opening twin silhouettes framed inside a warm closing resonance ring, echoing Scene 1 for seamless autoplay looping. Visible at `localFrame = 0`.
- **Typography:**
  - Single closing beat (`localFrame = 0`): `just like` (`human`, `#B8B8B8`) + `BEST FRIENDS.` (`monument`, `#38E1E5`, tracking `0.14em`, offset `34`).
- **Camera:** `slow_pull` holding cleanly to `f2004`.
- **Transition Out:** `resolving_fade` (`36f`).
- **SFX:** gentle final `bell_resolve` (`f1928`) with warm decaying tail through `f2004`.

---

## OUTPUT SECTION D: TRANSITION SEQUENCE DIAGRAM
`S1[dark] --diagonal_slice(12f)--> S2[light] --whip_pan_left(10f)--> S3[accent] --floor_dive(12f)--> S4[dark] --whip_pan_right(10f)--> S5[light] --epiphany_flash(10f)--> S6[accent] --z_tumble(12f)--> S7[dark] --resolving_fade(36f)--> LOOP`

---

## OUTPUT SECTION E: PRODUCTION ASSET MANIFEST
- **Visuals:** 7 custom crisp SVG heroes in `src/twentySecLifePart4/HeroVisuals.tsx` (zero external photo dependencies needed, razor sharp at 1080×1920).
- **Typography:** 4-Typeface Engine (`authority`, `prestige`, `human`, `monument`) from `src/kit/scene/fonts.ts`.
- **Audio:** `scripts/build_20_sec_life_part_4_audio.py` -> `public/audio/20-sec-life-part-4/master_audio.mp3` & `videos/20-sec-life-part-4/audio/master_audio.mp3`.
