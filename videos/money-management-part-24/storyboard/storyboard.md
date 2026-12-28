# Storyboard & Creative Director Blueprint — Money Management Part 24
## "The Two-Account Trick That Stops Overspending"

- **Channel:** Green Matter (`anymyn-finance`) — Emerald Brand Theme (`#085B3A` / `#FFFFFF` / `#C8E6D9`)
- **Voice:** `en-us-koda` (Gemini 3.8 Flash TTS)
- **Format:** 9:16 Vertical Short (`1080×1920` @ `60 FPS`)
- **Total Duration:** `51.60s` (`3096` frames) — VO `51.12s` (speech end `51.00s`) + `0.60s` breathing tail
- **Alignment Source:** `videos/money-management-part-24/audio/voiceover_alignment.json` (163 words, 29 pauses)

---

## Luminance Pendulum & Optical Transitions (Zero Consecutive Repeats)

`S1 dark -> S2 light -> S3 dark -> S4 accent -> S5 light -> S6 dark -> S7 light -> S8 accent -> S9 dark`

Every transition sits strictly inside a real Whisper breath pause (`[▮]`, `[▮▮]`, `[▮▮▮]`).
Every scene opens visible at `localFrame = 0` (**Zero-Blank-Frame Rule**).
Golden Action Box: `X: 90–990px`, `Y: 280–1280px` (`heroVisualTop: 300`, `typographyTop: 820`).

| Scene | Slug | Frames | Time | Luminance | Transition Out | Pause Window | Single Accent |
|---|---|---|---|---|---|---|---|
| S1 | `hook_rent_empty` | `0–296` | `0.00–4.93s` | **dark** | `diagonal_slice` (12f) | `f0277–f0311` (560ms `[▮▮]`) | Crimson `#D32F2F` |
| S2 | `one_messy_pot` | `296–460` | `4.93–7.67s` | **light** | `whip_pan_left` (10f) | `f0442–f0474` (540ms `[▮▮]`) | Crimson `#D32F2F` |
| S3 | `jar_drain_bounce` | `460–1378` | `7.67–22.97s` | **dark** | `epiphany_flash` (12f) | `f1346–f1403` (940ms `[▮▮▮]`) | Crimson `#D32F2F` |
| S4 | `two_account_split` | `1378–1656` | `22.97–27.60s` | **accent** | `diagonal_slice` (12f) | `f1642–f1666` (400ms `[▮▮]`) | Emerald / White |
| S5 | `locked_bill_box` | `1656–2046` | `27.60–34.10s` | **light** | `whip_pan_right` (10f) | `f2028–f2062` (560ms `[▮▮]`) | Mint `#22A06B` |
| S6 | `snack_wallet_auto` | `2046–2478` | `34.10–41.30s` | **dark** | `floor_dive` (12f) | `f2465–f2490` (420ms `[▮▮]`) | Mint `#22A06B` |
| S7 | `guilt_free_treats` | `2478–2630` | `41.30–43.83s` | **light** | `black_hole_iris` (12f) | `f2600–f2656` (920ms `[▮▮▮]`) | Mint `#22A06B` |
| S8 | `zero_hard_stop` | `2630–2884` | `43.83–48.07s` | **accent** | `diagonal_slice` (12f) | `f2872–f2894` (380ms `[▮]`) | Crisp White / Emerald |
| S9 | `rent_safe_shield` | `2884–3096` | `48.07–51.60s` | **dark** | `resolving_fade` (12f) | end tail (`f3060–f3096`) | Mint `#22A06B` |

---

## Scene-by-Scene Typography & Kinetic Actors

- **S1 (`hook_rent_empty`, dark):**
  - Hero: Rent warning card + 3-day payday countdown bar draining toward empty.
  - Sub-beat 0 (f0000): "why do **smart people** / run out of **rent**?"
  - Sub-beat 1 (f0124): "**3 DAYS** / before payday" (`peak` `slam` on `3 DAYS`)
  - Sub-beat 2 (f0203): "even when they / **earn enough?**"
- **S2 (`one_messy_pot`, light):**
  - Hero: Single glass jar tangled with Rent, Gas, Phone, Snacks labels sloshing together.
  - Sub-beat 0 (f0311 / local 15): "it all sits in / **one messy pot**" (`anchor` underline, `collide`)
- **S3 (`jar_drain_bounce`, dark):**
  - Hero: `$1,600` paycheck pouring into one jar, straws sipping out Dinner & Coffee until water drops below the red RENT line and stamps `BOUNCE`.
  - Sub-beat 0 (local 0): "one checking / **account**"
  - Sub-beat 1 (local 175 = f0635): "**$1,600** / every two weeks"
  - Sub-beat 2 (local 314 = f0774): "rent · gas · phone / **same jar**"
  - Sub-beat 3 (local 529 = f0989): "dinner · coffee / **one tap at a time**"
  - Sub-beat 4 (local 748 = f1208): "rent pulls out / **BOUNCES SHORT!**" (`peak` `slam` on `SHORT!`, shake impulse)
- **S4 (`two_account_split`, accent emerald):**
  - Hero: Crisp diagonal fork splitting one paycheck stream into `BOX 1: BILLS` and `BOX 2: FUN`.
  - Sub-beat 0 (local 0): "here's the / **2-ACCOUNT TRICK**" (`peak` `type_strike`)
  - Sub-beat 1 (local 188 = f1566): "open two / **checking accounts**"
- **S5 (`locked_bill_box`, light):**
  - Hero: Heavy steel padlock Bill Vault labeled `ACCOUNT 1` with a debit card sliding shut inside a drawer.
  - Sub-beat 0 (local 0): "account one / **LOCKED BILL BOX**"
  - Sub-beat 1 (local 109 = f1765): "paycheck lands / **here first**"
  - Sub-beat 2 (local 217 = f1873): "debit card stays / **in a drawer**"
- **S6 (`snack_wallet_auto`, dark):**
  - Hero: Automated glowing pipe pushing `$200/wk` coin tokens into a sleek emerald `SNACK WALLET` debit card.
  - Sub-beat 0 (local 0): "account two / **SNACK WALLET**"
  - Sub-beat 1 (local 148 = f2194): "**$200** / every week on auto"
  - Sub-beat 2 (local 329 = f2375): "your fun card / **GUILT-FREE**" (`peak` `slam`)
- **S7 (`guilt_free_treats`, light):**
  - Hero: Three crisp vector stamp cards: Coffee cup, Takeout box, Treat star.
  - Sub-beat 0 (local 0): "coffee · takeout / **whatever you want**"
- **S8 (`zero_hard_stop`, accent emerald):**
  - Hero: Bold `$0.00` hard wall blocking an extra card tap with clean red `STOP` stamp.
  - Sub-beat 0 (local 0): "hits **$0** / **it just stops**" (`peak` `slam` on `STOPS`)
  - Sub-beat 1 (local 194 = f2824): "**NO WILLPOWER** / needed"
- **S9 (`rent_safe_shield`, dark):**
  - Hero: Calm emerald shield wrapping `RENT PAID · 100% SAFE` padlock vault.
  - Sub-beat 0 (local 0): "rent stays **SAFE** / inside the locked box"
  - Sub-beat 1 (local 120 = f3004): "**EVERY** / single month" (`anchor` emerald underline)

## Audio Mix Plan (`scripts/build_money_management_part_24_audio.py`)
- Stereo `48 kHz` warm emerald lo-fi Rhodes chord bed + soft muffled kick pulse, sidechain-ducked under narration (`>= +14 dB` V-M separation).
- Tactile SFX locked to exact Whisper frames: warning tick, glass clink, drain slurp/tap, bounce thud, epiphany chime, padlock click, coin whoosh, stamp pop, hard stop brake, calm resolution chord.
- 2-pass `ffmpeg loudnorm` to **`-13.5 LUFS ± 0.5 LUFS`**, True Peak **`<= -0.5 dBFS`**.
