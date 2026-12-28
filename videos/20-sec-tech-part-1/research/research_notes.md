# Research Notes — Why Airplane Mode Charges Your Phone Faster

## Core Engineering Principle
When a smartphone is plugged into a wall charger, incoming power is split between:
1. **Charging the lithium-ion battery**
2. **Powering active system components** (screen, CPU background tasks, cellular modem, Wi-Fi, Bluetooth, GPS)

Turning on **Airplane Mode** disables the cellular, Wi-Fi, and Bluetooth radios. Because the phone no longer transmits or listens for signals—and stops boosting transmit power in low-coverage areas—more of the charger's watts flow directly into the battery.

## Honest Real-World Caveat
- **On a good-signal fast charger (20W+):** Real-world gains are **modest** (typically just a few extra minutes saved over a quick top-up).
- **In weak-signal areas (basements, elevators, thick concrete, rural travel):** The cellular radio ramps up power dramatically to hunt for distant cell towers ("tower hunting"). Cutting that draw creates the most noticeable boost.
- **Note:** This episode deliberately avoids exaggerating with fake "2x faster" claims. We explain the honest mechanism clearly and simply.

## Sources
- Apple Support — *If your iPhone or iPod touch won't charge / Batteries — Maximizing Performance* (radios and weak cellular signal increase power draw; Airplane Mode disables wireless radios).
- Android Open Source Project (AOSP) — *Power Profiles & Component Power Draw* (cellular modem RF transmit states spike power demand in poor signal compared to idle/airplane states).
- USB Power Delivery / Qualcomm Quick Charge engineering basics (charger net power vs. background system load).

## ELI10 Translation Table
| Verified Fact | Kid-World Toy / Visual Metaphor | Plain Spoken Line |
| :--- | :--- | :--- |
| Cellular/Wi-Fi/BT radios consume charger power | Plugged-in phone yelling wavy signals at a faraway cell tower | "Even plugged in, your phone yells for cell towers." |
| Weak signal forces modem transmit power up | Battery bar leaking out while radar rings pulse across the sky | "Weak signal makes it yell even louder and waste juice." |
| Airplane Mode shuts down wireless radios | One glowing Airplane toggle sliding ON, silencing the rings | "Airplane Mode shuts those radios off." |
| More net charger watts enter the battery | Every green energy drop dropping straight into the battery bar | "So more wall power goes straight to your battery." |
| Modest real-world gain, biggest in weak signal | Calm fast-fill green badge | "It saves a few minutes, especially when your signal is weak." |

## Number Diet
- Sticky numbers used: **twenty percent** (hook), **one** (tiny switch). Zero clutter!
