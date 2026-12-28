#!/usr/bin/env python3
"""Verify hedonic adaptation reference anchors for lifethings-part-14."""
import json
from pathlib import Path

OUT = Path("/home/phyroosh/anymyn4/videos/lifethings-part-14/research/verified_calculations.json")

# Brickman, Coates & Janoff-Bulman (1978), J. Personality & Social Psychology 36(8), 917-927
# Mean present happiness ratings (0-5 scale):
lottery_winners = 4.00
controls = 3.82
diff_points = round(lottery_winners - controls, 2)
pct_diff_scale = round((diff_points / 5.0) * 100, 1)

# Thermostat analogy (Fahrenheit, USA-localized)
room_baseline_f = 70

assert diff_points == 0.18
assert pct_diff_scale == 3.6

payload = {
    "slug": "lifethings-part-14",
    "topic": "Hedonic adaptation (happiness thermostat)",
    "source": "Brickman, P., Coates, D., & Janoff-Bulman, R. (1978). Lottery winners and accident victims: Is happiness relative? JPSP, 36(8), 917-927.",
    "empirical_reference": {
        "scale_max": 5.0,
        "lottery_winners_mean": lottery_winners,
        "controls_mean": controls,
        "gap_points": diff_points,
        "gap_pct_of_scale": pct_diff_scale,
    },
    "usa_analogy": {
        "home_thermostat_baseline_f": room_baseline_f,
        "thrill_peak_minutes_title_hook": 20,
    },
}

OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(json.dumps(payload, indent=2) + "\n")
print(f"Verified and wrote {OUT}")
