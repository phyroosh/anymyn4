#!/usr/bin/env python3
"""Verify illustrative smartphone charging power-budget math using Decimal."""
import json
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

OUT_DIR = Path(__file__).parent

# Typical mid-range modern smartphone battery capacity (~15 Wh, e.g. ~3,800-4,000 mAh @ 3.85V)
battery_wh = Decimal("15.0")

# Illustrative charger net power delivered into the phone (after cable/PMIC conversion)
charger_5w_net = Decimal("4.2")    # Legacy 5W USB-A brick (~84% eff)
charger_20w_net = Decimal("15.0")  # Fast 20W USB-C PD (~avg taper power during 0-80%)

# Illustrative radio subsystem power draw (cellular LTE/5G idle vs active weak-signal search + Wi-Fi/BT)
idle_good_signal_w = Decimal("0.35")    # Good signal, screen off
weak_signal_hunt_w = Decimal("1.50")    # Weak signal / basement / tower handoff burst
airplane_mode_w = Decimal("0.10")       # Radios off, baseline SoC idle

def pct_gain(base_net, saved_w):
    base_to_batt = base_net - (idle_good_signal_w if saved_w < Decimal("0.5") else weak_signal_hunt_w)
    new_to_batt = base_net - airplane_mode_w
    pct = ((new_to_batt - base_to_batt) / base_to_batt) * Decimal("100")
    return pct.quantize(Decimal("0.1"), rounding=ROUND_HALF_UP)

def mins_for_20pct(watts_to_battery):
    wh_needed = battery_wh * Decimal("0.20")  # 3.0 Wh
    hours = wh_needed / watts_to_battery
    return (hours * Decimal("60")).quantize(Decimal("0.1"), rounding=ROUND_HALF_UP)

results = {
    "battery_capacity_wh": str(battery_wh),
    "twenty_percent_energy_wh": str((battery_wh * Decimal("0.20")).quantize(Decimal("0.01"))),
    "assumptions": {
        "charger_5w_net_watts": str(charger_5w_net),
        "charger_20w_net_watts": str(charger_20w_net),
        "good_signal_radio_watts": str(idle_good_signal_w),
        "weak_signal_hunt_watts": str(weak_signal_hunt_w),
        "airplane_mode_idle_watts": str(airplane_mode_w),
    },
    "scenarios": {
        "5w_charger_good_signal_pct_faster": str(pct_gain(charger_5w_net, idle_good_signal_w)),
        "5w_charger_weak_signal_pct_faster": str(pct_gain(charger_5w_net, weak_signal_hunt_w)),
        "20w_charger_good_signal_pct_faster": str(pct_gain(charger_20w_net, idle_good_signal_w)),
        "20w_charger_weak_signal_pct_faster": str(pct_gain(charger_20w_net, weak_signal_hunt_w)),
        "mins_for_20pct_5w_weak_signal": str(mins_for_20pct(charger_5w_net - weak_signal_hunt_w)),
        "mins_for_20pct_5w_airplane": str(mins_for_20pct(charger_5w_net - airplane_mode_w)),
        "mins_for_20pct_20w_weak_signal": str(mins_for_20pct(charger_20w_net - weak_signal_hunt_w)),
        "mins_for_20pct_20w_airplane": str(mins_for_20pct(charger_20w_net - airplane_mode_w)),
    },
    "honest_caveat": (
        "Real-world speedups on modern fast chargers are modest (typically a few minutes). "
        "The biggest difference occurs on slower chargers or in weak-signal areas where "
        "the cellular modem ramps transmit power to search for distant towers."
    ),
}

out_path = OUT_DIR / "verified_calculations.json"
out_path.write_text(json.dumps(results, indent=2) + "\n", encoding="utf-8")
print(json.dumps(results, indent=2))
