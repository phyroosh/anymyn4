# Research Notes — 20-Sec Tech Part 2: Why Phone Battery Sticks at 100% So Long

## Core Question
Why does a phone battery seem to hang on **100%** (and sometimes **1%**) far longer than middle percentages like 63% or 62%?

## Verified Technical Facts
1. **No single exact published buffer number:** Phone makers (Apple, Google, Samsung) do not publish one universal "hidden buffer percentage" across all models. We must **not** invent a fake number like "Apple hides 7% at 100%."
2. **Smoothed Fuel-Gauge Estimation (BMS):** Your phone cannot directly see a literal tank level. Its **Battery Management System (BMS)** estimates charge using voltage readings, coulomb counting (how much current flows in and out), temperature, and battery age. Because lithium-ion voltage curves are relatively flat in the middle and noisy under sudden load spikes, the phone **smooths** the readout so your percentage feels steady instead of bouncing around.
3. **Top-End Safety Cushion (100%):** During charging (CC-CV — constant current, then constant voltage), the charger stops pushing full power near the top and eases off to protect the lithium-ion cell from overvoltage stress. Phones also often delay dropping from **100% to 99%** (a small display cushion / hysteresis) right after unplugging—so you feel "full" longer before the number starts ticking down normally.
4. **Bottom-End Safety Floor (1%):** On the bottom end, lithium-ion cells suffer permanent damage from deep over-discharge. The controller reserves a protective floor and shuts down before the cell truly hits zero volts, which is why **1%** can cling on briefly before powering off.
5. **Takeaway:** Your battery percentage is a smart smoothed guess with built-in safety cushions at the top and bottom to keep your lithium cell healthy.

## ELI10 Translation Table
| Technical Term | ELI10 Toy-First Translation |
| :--- | :--- |
| BMS state-of-charge estimation | Smart gas-gauge guess |
| Top-end overcharge margin + display hysteresis | Comfy safety cushion at the top |
| Noisy/flat Li-ion voltage curve | Bumpy voltage line |
| Deep-discharge cutoff margin | Safety floor at the bottom |
| Voltage stress & cycle-life preservation | Keeps the lithium cell healthy |

## Sources
- Apple Support — Batteries: Maximizing Performance
- Battery University BU-409 — Charging Lithium-ion (CC-CV)
- Battery University BU-903 — How to Measure State-of-Charge
- Battery University BU-808 — How to Prolong Lithium-based Batteries
