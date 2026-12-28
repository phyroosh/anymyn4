#!/usr/bin/env python3
"""Verify Sun vs Earth cubic volume math for Mind-Blowing Scale Part 3."""
import json
from pathlib import Path

OUT = Path(__file__).parent / "verified_calculations.json"

d_sun_mi = 864_000.0
d_earth_mi = 7_917.5
diameter_ratio = d_sun_mi / d_earth_mi
volume_ratio = diameter_ratio ** 3
kepler_sphere_packing = 0.74048
solid_marbles_fit = volume_ratio * kepler_sphere_packing

# Demo box-of-blocks math: 10 wide vs 10x10x10 = 1000
box_side = 10
box_vol = box_side ** 3

data = {
    "sun_diameter_miles": d_sun_mi,
    "earth_diameter_miles": d_earth_mi,
    "diameter_ratio": round(diameter_ratio, 1),
    "volume_ratio_exact": round(volume_ratio, 0),
    "volume_ratio_spoken": "about 1.3 million",
    "sphere_packing_factor": round(kepler_sphere_packing, 3),
    "solid_packed_earths_approx": round(solid_marbles_fit, 0),
    "demo_box_side": box_side,
    "demo_box_total_blocks": box_vol,
    "sun_share_of_solar_system_mass_pct": 99.86,
}

OUT.write_text(json.dumps(data, indent=2) + "\n")
print(json.dumps(data, indent=2))
