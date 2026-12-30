#!/usr/bin/env python3
"""Verify classic Foot-in-the-Door lawn-sign numbers for 20-sec-life-part-7."""
import json
from pathlib import Path

OUT = Path(__file__).parent / "verified_calculations.json"

# Freedman & Fraser (1966), JPSP 4(2), 195-202, Experiment 2 ("Compliance without Pressure")
# Condition 1: Control (large poorly lettered "Drive Carefully" lawn sign asked directly)
control_pct = 16.7
# Condition 2: Same-issue small request first (3-inch "Be a Safe Driver" window sign),
# followed ~2 weeks later by the large "Drive Carefully" lawn sign
small_then_big_pct = 76.0

ratio = small_then_big_pct / control_pct
pp_gain = small_then_big_pct - control_pct

result = {
    "slug": "20-sec-life-part-7",
    "concept": "Foot-in-the-Door Technique (self-perception shift)",
    "source": "Freedman & Fraser (1966), Journal of Personality and Social Psychology, 4(2), 195-202, Experiment 2",
    "control_group_yes_pct": control_pct,
    "small_then_large_yes_pct": small_then_big_pct,
    "rounded_control_pct": 17,
    "rounded_small_then_large_pct": 76,
    "percentage_point_jump": round(pp_gain, 1),
    "multiplier": round(ratio, 2),
    "plain_english_ratios": {
        "control": "about 1 in 6 homeowners",
        "small_yes_first": "about 3 in 4 homeowners",
    },
    "note": (
        "Follow-up replications often show smaller effect sizes than 1966's classic field demo "
        "(e.g., meta-analyses note reliable but modest-to-strong effects depending on context). "
        "Keep spoken script framed around that classic lawn-sign test, without overclaiming universal guarantees."
    ),
}

OUT.write_text(json.dumps(result, indent=2) + "\n")
print("Wrote", OUT)
print(json.dumps({
    "control_pct": control_pct,
    "small_then_big_pct": small_then_big_pct,
    "multiplier": round(ratio, 2),
    "pp_gain": round(pp_gain, 1),
}, indent=2))
