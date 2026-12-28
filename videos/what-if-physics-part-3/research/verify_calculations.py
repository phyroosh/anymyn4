#!/usr/bin/env python3
"""Verify sound wave propagation stats for What If Physics Part 3."""
import json
from pathlib import Path

OUT = Path(__file__).parent / "verified_calculations.json"

# Air density at sea level vs interplanetary space
sea_level_molecules_per_cm3 = 2.5e19
sea_level_molecules_per_in3 = sea_level_molecules_per_cm3 * (2.54 ** 3)
space_atoms_per_cm3 = 5.0  # solar wind / interplanetary medium near Earth
space_atoms_per_in3 = space_atoms_per_cm3 * (2.54 ** 3)
speed_of_sound_air_mph = 767.0
speed_of_sound_space_mph = 0.0  # audible acoustic wave cannot propagate

data = {
    "speed_of_sound_sea_level_mph": speed_of_sound_air_mph,
    "air_molecules_per_cubic_inch": f"{sea_level_molecules_per_in3:.2e}",
    "space_atoms_per_cubic_inch_approx": round(space_atoms_per_in3, 0),
    "density_ratio_air_to_space": f"{sea_level_molecules_per_in3 / space_atoms_per_in3:.2e}",
    "mean_free_path_air_nm": 68,
    "mean_free_path_space_miles_approx": "millions of miles",
    "audible_sound_in_deep_space_db": 0.0,
}

OUT.write_text(json.dumps(data, indent=2) + "\n")
print(json.dumps(data, indent=2))
