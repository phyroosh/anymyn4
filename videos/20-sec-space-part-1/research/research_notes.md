# Research Notes — 20-Sec Space Part 1: Venus's Spin vs. Year

## Primary Source
- **NASA NSSDC Planetary Fact Sheet — Venus** (`https://nssdc.gsfc.nasa.gov/planetary/factsheet/venusfact.html`)
- All quantitative checks verified with Python `Decimal` in [`verify_calculations.py`](verify_calculations.py) → [`verified_calculations.json`](verified_calculations.json).

## Verified Planetary Values

| Metric | Exact Value | Rounded (Screen) | Notes |
| :--- | ---: | ---: | :--- |
| Sidereal rotation period (1 full 360° spin on axis) | `-243.025` Earth days | `243` Earth days | Negative sign = retrograde (spins backwards, east-to-west) |
| Orbital period (1 full trip around the Sun) | `224.701` Earth days | `225` Earth days | Counter-clockwise orbit like Earth |
| Difference (`\|spin\| - year`) | `+18.324` Earth days | `+18` Earth days | One full spin is ~18 Earth days longer than one full year |
| Spin progress when 1 year completes | `92.5%` (`332.9°`) | `92.5%` | `27.1°` of spin left to go when the birthday arrives |
| Solar (synodic) day (sunrise to sunrise) | `116.75` Earth days | `117` Earth days | **Important accuracy nuance below** |

## Accuracy Nuance: Sidereal Day vs. Solar Day
- The viral shorthand *"a day on Venus is longer than a year"* specifically refers to Venus's **sidereal day** (one full `360°` spin relative to the distant stars): **`243.025` Earth days** vs. its **`224.701`-day** year.
- Because Venus spins **retrograde (backwards)** relative to its orbit around the Sun, a **solar day** (sunrise to sunrise on the surface) is actually shorter:
  $$\frac{1}{T_{\text{solar}}} = \frac{1}{224.701} - \frac{1}{-243.025} \implies T_{\text{solar}} \approx 116.75 \text{ Earth days}$$
- That means our narration stays 100% honest by saying **"one full spin of the planet"** (not ambiguously claiming "sunrise to sunrise"), while our visual orbital clock clearly compares the **225-day Year** against the **243-day Full Spin**.

## ELI10 Translation Table (Toy-First / Label-Last)

| Verified Fact | Kid-World Toy / Metaphor | Plain Spoken Line |
| :--- | :--- | :--- |
| Venus completes 1 orbit before 1 full spin | Birthday cake popping up before a spin clock finishes | "On Venus, your birthday comes around before a single spin even finishes." |
| Orbital period = `224.701` Earth days | Clock 1: Sun-Orbit Ring Clock | "Clock one tracks a full trip around the Sun. That's one year. Two hundred twenty-five Earth days." |
| Sidereal rotation = `-243.025` Earth days | Clock 2: Slow Backwards Spin Clock | "Clock two tracks one full spin. Venus spins backwards, and it's super slow. Two hundred forty-three Earth days." |
| Difference = `18.324` Earth days | `+18 DAYS` violet gap bar + birthday cake | "So the birthday cake shows up eighteen Earth days early." |
| Core takeaway | Two-Clock Loop Seal | "One full spin on Venus lasts longer than its whole year!" |

## 3-Number Diet
Only **3** sticky numbers appear in the entire video:
1. **`225`** Earth days (one year)
2. **`243`** Earth days (one full spin)
3. **`18`** Earth days (the gap)
