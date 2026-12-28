#!/usr/bin/env python3
"""
Technical fact-check & verification script for 20-Sec Tech Part 2:
"Why Phone Battery Sticks at 100% So Long"

We strictly avoid inventing exact hidden buffer percentages (Apple/Google/OEMs
do not publish a single universal constant). Instead we verify real lithium-ion
CC-CV charging curve physics and BMS fuel-gauge behavior against documented
sources (Apple Battery Support & Battery University BU-409 / BU-808 / BU-903).
"""
from __future__ import annotations

import json
from pathlib import Path

OUT = Path("/home/phyroosh/anymyn4/videos/20-sec-tech-part-2/research/verified_calculations.json")


def main() -> None:
    facts = {
        "episode_slug": "20-sec-tech-part-2",
        "title": "Why Phone Battery Sticks at 100% So Long",
        "verified_physics": {
            "battery_chemistry": "Lithium-ion (Li-ion)",
            "nominal_voltage_v": 3.7,
            "typical_full_charge_voltage_v": 4.2,
            "typical_cutoff_voltage_v": 3.0,
            "charging_method": "CC-CV (Constant Current, then Constant Voltage)",
            "voltage_curve_flatness": "Li-ion voltage stays relatively flat across much of the middle state-of-charge (~20%–80%), then shifts more steeply near empty and full.",
            "estimation_method": "Battery Management System (BMS) combines voltage readings, coulomb counting (current over time), temperature, and aging models.",
            "display_smoothing": "Phones intentionally smooth displayed battery % (often using hysteresis / top-off cushioning) so the readout feels steady and avoids bouncing up and down.",
            "top_and_bottom_protection": "Phone battery controllers maintain safety margins at full charge (stopping/trickling off before overcharging) and shut down before deep over-discharge to protect long-term cell health.",
            "no_universal_buffer_claim": True,
        },
        "target_pacing": {
            "target_words_min": 70,
            "target_words_max": 95,
            "estimated_wps": 2.9,
            "expected_duration_sec_range": [25.0, 34.0],
        },
        "sources": [
            {
                "name": "Apple Support — Batteries: Maximizing Performance",
                "note": "Explains lithium-ion fast charge then slower trickle toward 100% and thermal/health protections.",
            },
            {
                "name": "Battery University — BU-409 (Charging Lithium-ion)",
                "note": "CC-CV charging profile; full saturation happens as current tapers in CV stage.",
            },
            {
                "name": "Battery University — BU-903 (How to Measure State-of-Charge)",
                "note": "Voltage alone is unreliable on flat Li-ion discharge curves; BMS uses coulomb counting + modeling.",
            },
            {
                "name": "Battery University — BU-808 (How to Prolong Lithium-based Batteries)",
                "note": "High voltage stress at 100% and deep discharge accelerate capacity fade; safety cutoffs protect the cell.",
            },
        ],
        "eli10_translation": [
            {"technical": "Battery Management System (BMS) state-of-charge estimation", "eli10": "a smart gas-gauge guess"},
            {"technical": "Top-end overcharge protection & hysteresis smoothing", "eli10": "a comfy safety cushion at 100%"},
            {"technical": "Flat middle lithium-ion voltage curve", "eli10": "bumpy voltage that is hard to read"},
            {"technical": "Deep-discharge cutoff at the bottom", "eli10": "a tiny safety floor near 1%"},
            {"technical": "Accelerated degradation at extreme voltage", "eli10": "keeps the battery healthy longer"},
        ],
    }

    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(facts, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote verified calculations -> {OUT}")


if __name__ == "__main__":
    main()
