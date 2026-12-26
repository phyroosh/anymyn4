# Phase 0–5 Creative Director Storyboard — Lifethings Part 11

- **Channel:** Life Things (`lifethingsxd`) — Brand Accent: Deep Sapphire (`#1E4E79`)
- **Series:** The Hidden Rules of How Life Actually Works — Part 11
- **Public Title:** `Why Songs You Hate Become Your Favorite`
- **Format:** `1080×1920` (9:16 Vertical Short) @ **60 FPS**
- **Audio Duration:** `57.220s` (Speech ends `56.920s` / `f3415`; Video length **`3462f` = `57.70s`**)
- **Vocal Source:** `videos/lifethings-part-11/audio/voiceover_gemini_original.mp3` (`en-us-arlo`)
- **Whisper Alignment:** `videos/lifethings-part-11/audio/voiceover_alignment.json` (170 words, 29 pauses)

---

## OUTPUT SECTION A: AUDIO ALIGNMENT SUMMARY & VOCAL SCORE
See full 170-word table and breath pause map in [`videos/lifethings-part-11/audio/vocal_score.md`](../audio/vocal_score.md).

## OUTPUT SECTION B: NARRATIVE ARC & LUMINANCE PENDULUM
`dark -> light -> dark -> accent -> light -> dark -> accent -> light -> dark -> light -> dark`
*(Zero consecutive luminance repeats; max 1 accent color per scene; max 7 simultaneous words on screen.)*

| Scene | Slug | Frames (60 FPS) | Dur (s) | Luminance | Accent | Transition Out | Breath Pause Window |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `skip_song` | `f0000–f0186` | 3.10s | `dark` `#080808` | Crimson `#D32F2F` | `diagonal_slice` (12f) | `f0170–f0199` |
| 2 | `shower_song` | `f0186–f0374` | 3.13s | `light` `#EBEBEB` | Mint `#22A06B` | `whip_pan_left` (10f) | `f0358–f0389` |
| 3 | `how_flip` | `f0374–f0566` | 3.20s | `dark` `#080808` | Cyan `#00E5FF` | `floor_dive` (12f) | `f0550–f0582` |
| 4 | `brain_shortcut` | `f0566–f0796` | 3.83s | `accent` `#1E4E79` | Warm Gold `#FFF0BD` | `epiphany_flash` (10f) | `f0775–f0818` |
| 5 | `gold_stickers` | `f0796–f1180` | 6.40s | `light` `#EBEBEB` | Gold `#D99B00` | `diagonal_slice` (12f) | `f1156–f1205` |
| 6 | `zero_warning` | `f1180–f1505` | 5.42s | `dark` `#080808` | Crimson `#D32F2F` | `whip_pan_right` (10f) | `f1492–f1518` |
| 7 | `triple_sticker` | `f1505–f1838` | 5.55s | `accent` `#1E4E79` | Warm Gold `#FFF0BD` | `floor_dive` (12f) | `f1817–f1856` |
| 8 | `slapping_faster` | `f1838–f2084` | 4.10s | `light` `#EBEBEB` | Mint `#22A06B` | `epiphany_flash` (10f) | `f2065–f2101` |
| 9 | `familiar_good` | `f2084–f2330` | 4.10s | `dark` `#080808` | Cyan `#00E5FF` | `z_tumble` (12f) | `f2314–f2345` |
| 10 | `not_just_songs` | `f2330–f2914` | 9.73s | `light` `#EBEBEB` | Sapphire `#1E4E79` | `black_hole_iris` (10f) | `f2900–f2928` |
| 11 | `five_times_check` | `f2914–f3462` | 9.13s | `dark` `#080808` | Resolution Cyan `#38E1E5` + `#FFF0BD` | `resolving_fade` (45f) | Final hold |

## OUTPUT SECTION C: SHOT-BY-SHOT PRODUCTION SPEC

- **All scenes:** Golden Action Box `X: 90–990px, Y: 280–1280px`; Hero Zone `Y: 300–780px`; Typography Zone `Y: 820–1240px`.
- **Zero-Blank-Frame:** At `localFrame = 0` of every scene, Hero SVG is fully rendered (`opacity > 0`) and Line 1 initial span is visible immediately.
- **Kinetic Budget:** Max 1–2 `"peak"` kinetic words per scene synced to Whisper peaks + matching `cameraImpulses`.

1. **S1 `skip_song` (`dark`):** Sculptural cassette/track player with erratic jagged waveform, `PLAY 1×` pill, crimson `SKIP` button stamping down at `f0114` ("skip"). Camera `slow_push` + `impact_jolt` at `f0114`.
2. **S2 `shower_song` (`light`):** Retro player transforms into smooth glowing `PLAY 10×` waveform with rising musical notes & warm heart glow. Sub-beat emphasis on `10 times` & `shower`. Camera `pan_lr`.
3. **S3 `how_flip` (`dark`):** Split vinyl disc flipping from angry crimson `?` side to glowing cyan `♥` side across a curved cyan arc. Camera `slow_push` + `tilt_kick` at `f0481`.
4. **S4 `brain_shortcut` (`accent` sapphire `#1E4E79`):** Waveform locks flat (`UNCHANGED`) while stylized brain dial snaps down a glowing gold shortcut bridge. SubBeat at `f0668`. Camera `gentle_pullback` + `punch_in`.
5. **S5 `gold_stickers` (`light`):** Unrolling spool of gleaming gold `"SAFE!"` stickers peeling off one by one, culminating in a bold stamped `"SAFE!"` seal at `f1142`. SubBeat at `f1018`. Camera `float_rise`.
6. **S6 `zero_warning` (`dark`):** New jagged beat card stamped `0 STICKERS` with a pulsing crimson warning triangle sliding into view at `f1451`. SubBeat at `f1356`. Camera `slow_push`.
7. **S7 `triple_sticker` (`accent` sapphire `#1E4E79`):** Three crisp rounded cards (`CAR`, `STORE`, `FRIEND`) getting slapped with glowing gold `SAFE!` stickers right on `f1618`, `f1702`, `f1799`! Three rapid rhythmic beats. Camera `pan_rl` + 3 `impact_jolt` impulses.
8. **S8 `slapping_faster` (`light`):** Meter bar surging smoothly with proliferating gold stickers flying onto the stack as `ZERO HARM` checkmark illuminates. SubBeat at `f1924`. Camera `float_rise`.
9. **S9 `familiar_good` (`dark`):** Signature brain shortcut diagram: `SEEN OFTEN` → `FEELS SAFE` → `= GOOD?` glowing cyan loop pulsing together with peak `slam` on `GOOD.` at `f2288`. SubBeat at `f2196`. Camera `slow_push` + `punch_in`.
10. **S10 `not_just_songs` (`light`):** Dynamic 3-panel showcase evolving with narration: Ugly Logo → Clean Logo (`f2434`), Hallway Face smiling (`f2554`), Grocery Snack Aisle comparing `OLD HABIT` (covered in stickers) vs `BETTER` fresh option (`f2694`). Camera `pan_lr`.
11. **S11 `five_times_check` (`dark`):** Calm glowing pause button (`||`) settling at `f3113`, transitioning into the closing mirror card question: **`LOVE IT?`** vs **`SEEN 5×?`** with warm `#FFF0BD` monitor halo and `resolving_fade` tail. SubBeats at `f3154` & `f3258`.

## OUTPUT SECTION D: SOUND DESIGN (`-13.5 LUFS`)
- Warm lo-fi Rhodes chord bed (Fmaj7 → Em7 → Dm7 → Cmaj7), low-passed @ `2.8 kHz`, vocal pocket carved `-4.5 dB` @ `2.2 kHz`, RMS-ducked under voice (`>= +14 dB` Voice-to-Music margin).
- Synthesized tactile SFX placed in breath pauses / slams: soft whooshes at scene transitions, crisp sticker-pop stamps at `f1618`/`f1702`/`f1799`, warm bell chime on `safe.` (`f1142`) and `good.` (`f2288`), gentle pause mute-click at `f3113`.

## OUTPUT SECTION E: ASSET MANIFEST
- Custom 2.5D/editorial SVG heroes in `src/lifethingsPart11/HeroVisuals.tsx` (`pure_svg` editorial hybrid style).
- Fonts: `src/kit/scene/fonts.ts` (4-Typeface Engine).
- Audio: `public/audio/lifethings-part-11/master_audio.mp3` & `videos/lifethings-part-11/audio/master_audio.mp3`.
