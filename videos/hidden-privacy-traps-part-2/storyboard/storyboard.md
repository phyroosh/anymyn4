# CREATIVE DIRECTOR VISUAL EDITING BLUEPRINT — Hidden Privacy Traps Part 2

**Title:** `Incognito Mode Doesn't Hide You at All`  
**Slug:** `hidden-privacy-traps-part-2`  
**Channel:** Tech Things (`techthingsxd`) — Brand Accent: Indigo `#3730A3`  
**Format:** 9:16 Vertical Short (`1080×1920` @ `60 FPS`)  
**Total Duration:** `47.50s` (`2850` frames; VO speech ends at `46.38s` / `f2783`)  
**Voiceover:** `voiceover_gemini_original.mp3` (`en-us-arlo`, `46.68s`, 138 words, 20 pauses)

---

## OUTPUT SECTION A: AUDIO ALIGNMENT SUMMARY & VOCAL SCORE

- Full word-level timestamp table and annotated score: [`videos/hidden-privacy-traps-part-2/audio/vocal_score.md`](../audio/vocal_score.md)
- Machine-readable Whisper JSON: [`videos/hidden-privacy-traps-part-2/audio/voiceover_alignment.json`](../audio/voiceover_alignment.json)
- Key breath pause transition cuts:
  - `f0364` (mid `f0342–f0385`, 720ms) — S1 → S2
  - `f0732` (mid `f0713–f0751`, 640ms) — S2 → S3
  - `f0851` (mid `f0827–f0875`, 800ms) — S3 → S4
  - `f1280` (mid `f1260–f1301`, 680ms) — S4 → S5
  - `f1618` (mid `f1601–f1636`, 580ms) — S5 → S6
  - `f1846` (mid `f1834–f1859`, 420ms) — S6 → S7
  - `f2098` (mid `f2076–f2119`, 720ms) — S7 → S8
  - `f2310` (mid `f2286–f2335`, 820ms) — S8 → S9
  - `f2534` (mid `f2507–f2562`, 920ms) — S9 → S10

---

## OUTPUT SECTION B: NARRATIVE ARC & EMOTIONAL TIMELINE

- **Hook (S1, 0–6.07s):** Pattern-interrupt myth bust on dark void (`#080808`). Incognito hat & glasses icon stamped `LOCAL ONLY`. Punchline `YOU.` slams with Crimson `#D32F2F`.
- **Analogy Setup (S2, 6.07–12.20s):** Crisp light studio (`#EBEBEB`). Broom sweeps footprints inside bedroom; blinds fly wide open to the street.
- **Reveal Name (S3, 12.20–14.18s):** Signature Indigo accent canvas (`#3730A3`). Bold stamp: `INCOGNITO MODE`.
- **Honest Credit (S4, 14.18–21.33s):** Light studio (`#EBEBEB`) with Mint `#22A06B`. Laptop clears history, cookies, and saved logins on tab close.
- **Tension Pivot (S5, 21.33–26.97s):** Dark void (`#080808`) + Crimson `#D32F2F`. Window glass pulses as 3 watcher silhouettes emerge outside.
- **Watcher 1 (S6, 26.97–30.77s):** Light studio (`#EBEBEB`) + Indigo `#3730A3`. Website server node with account badge lights up.
- **Watcher 2 (S7, 30.77–34.97s):** Dark void (`#080808`) + Electric Cyan `#00E5FF`. School/office Wi-Fi router logs live site card.
- **Watcher 3 (S8, 34.97–38.50s):** Indigo accent canvas (`#3730A3`). ISP cell tower lights up tracing trip lines.
- **Honest Verdict (S9, 38.50–42.23s):** Light studio (`#EBEBEB`) + Indigo `#3730A3`. Two-column checklist: `ON DEVICE` (cleared) vs `OUTSIDE` (visible).
- **Loop Close (S10, 42.23–47.50s):** Dark void (`#080808`) + Resolution Cyan `#38E1E5`. Split window seal showing inside/outside looping cleanly back to the hook.

---

## OUTPUT SECTION C: CHRONOLOGICAL SHOT-BY-SHOT PRODUCTION STORYBOARD

All heroes stay inside `Y: 280–780px` and typography stays inside `Y: 820–1240px` (Golden Action Box `X: 90–990px, Y: 280–1280px`). Every scene guarantees `opacity > 0` at `localFrame = 0` (Zero-Blank-Frame). Max 5–7 simultaneous words.

| Scene | Slug | Frames | Luminance | Single Accent | Visual Hero (`HeroVisuals.tsx`) | Peak Kinetic Word (Frame Offset) | Transition Out |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| S1 | `hook_private_window` | `0–364` | `dark` | Crimson `#D32F2F` | `HookPrivateWindowHero` (incognito hat & glasses icon + `LOCAL ONLY` pill) | `YOU.` (`slam`, `+322f`) | `diagonal_slice` (12f) |
| S2 | `bedroom_footprints` | `364–732` | `light` | Indigo `#3730A3` | `BedroomFootprintsHero` (broom wiping laptop footprints inside room vs open street blinds) | `WIDE OPEN` (`stretch`, `+282f`) | `whip_pan_left` (10f) |
| S3 | `incognito_label` | `732–851` | `accent` | White `#FFFFFF` | `IncognitoLabelHero` (tinted browser window badge) | `INCOGNITO` (`slam`, `+49f`) | `floor_dive` (12f) |
| S4 | `local_cleanup` | `851–1280` | `light` | Mint `#22A06B` | `LocalCleanupHero` (laptop closing tab with 3 green cleared checkmarks) | `DROPS IT.` (`slam`, `+127f`) | `diagonal_slice` (12f) |
| S5 | `outside_visible` | `1280–1618` | `dark` | Crimson `#D32F2F` | `OutsideVisibleHero` (3 glowing watcher nodes peering through glass window) | `3 WATCHERS` (`slam`, `+190f`) | `whip_pan_right` (10f) |
| S6 | `watcher_websites` | `1618–1846` | `light` | Indigo `#3730A3` | `WatcherWebsitesHero` (website server node + signed-in eye beam) | `WEBSITES` (`type_strike`, `+38f`) | `floor_dive` (12f) |
| S7 | `watcher_wifi` | `1846–2098` | `dark` | Cyan `#00E5FF` | `WatcherWifiHero` (school/office Wi-Fi router + live log rows) | `WI-FI` (`slam`, `+108f`) | `whip_pan_left` (10f) |
| S8 | `watcher_isp` | `2098–2310` | `accent` | White `#FFFFFF` | `WatcherIspHero` (ISP tower + signal waves tracing trips) | `PROVIDER` (`slam`, `+88f`) | `epiphany_flash` (10f) |
| S9 | `honest_checklist` | `2310–2534` | `light` | Indigo `#3730A3` | `HonestChecklistHero` (2-column honest checklist card: `DEVICE` vs `OUTSIDE`) | `DEVICE.` (`slam`, `+174f`) | `black_hole_iris` (10f) |
| S10 | `window_loop_close` | `2534–2850` | `dark` | Cyan `#38E1E5` | `WindowLoopCloseHero` (split tinted-window seal looping back to hook) | `GLASS.` (`slam`, `+204f`) | `resolving_fade` (40f) |

---

## OUTPUT SECTION D: TRANSITION SEQUENCE DIAGRAM

`S1 (dark)` --[diagonal_slice 12f]--> `S2 (light)` --[whip_pan_left 10f]--> `S3 (accent)` --[floor_dive 12f]--> `S4 (light)` --[diagonal_slice 12f]--> `S5 (dark)` --[whip_pan_right 10f]--> `S6 (light)` --[floor_dive 12f]--> `S7 (dark)` --[whip_pan_left 10f]--> `S8 (accent)` --[epiphany_flash 10f]--> `S9 (light)` --[black_hole_iris 10f]--> `S10 (dark)` --[resolving_fade 40f]--> `END`

---

## OUTPUT SECTION E: PRODUCTION ASSET MANIFEST

- **Audio Master:** `public/audio/hidden-privacy-traps-part-2/master_audio.mp3` & `videos/hidden-privacy-traps-part-2/audio/master_audio.mp3` (Stereo 48 kHz, `-13.5 LUFS ± 0.5`, TP `<= -0.5 dBFS`, V-M ducking `>= +14 dB`).
- **Hero Visuals:** 10 custom crisp SVG compositions in `src/hiddenPrivacyTrapsPart2/HeroVisuals.tsx` (zero external stock required; generous padding inside every pill/card).
- **Fonts:** Loaded via `src/kit/scene/fonts.ts` (`authority`, `prestige`, `human`, `monument`).
- **Renderer:** `UnifiedSceneRenderer` (`src/kit/scene/UnifiedSceneRenderer.tsx`) with `TECHTHINGS_THEME` (`#3730A3` Indigo).
