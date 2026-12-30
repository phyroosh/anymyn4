#!/usr/bin/env python3
"""Verify Neptune's 165-Earth-year orbit, discovery date, first full orbit date, distance, and speed."""
import json
from datetime import date
from pathlib import Path

KM_TO_MI = 0.621371192

discovery_date = date(1846, 9, 23)
first_orbit_date = date(2011, 7, 12)
elapsed_days = (first_orbit_date - discovery_date).days
elapsed_years = elapsed_days / 365.25

# NASA Planetary Fact Sheet values
neptune_orbital_period_days = 59800.0
neptune_orbital_period_years = neptune_orbital_period_days / 365.25
neptune_semi_major_au = 30.07
neptune_avg_dist_mi = 2.795e9  # ~2.795 billion miles (4.498B km)
earth_avg_dist_mi = 92.956e6

neptune_orbital_speed_kms = 5.43
neptune_orbital_speed_mph = neptune_orbital_speed_kms * 3600.0 * KM_TO_MI
earth_orbital_speed_kms = 29.78
earth_orbital_speed_mph = earth_orbital_speed_kms * 3600.0 * KM_TO_MI

# Approximate circular orbit circumference
neptune_orbit_length_mi = 2 * 3.141592653589793 * neptune_avg_dist_mi
earth_orbit_length_mi = 2 * 3.141592653589793 * earth_avg_dist_mi

# Second Neptune year completion
second_orbit_year = 2011 + round(neptune_orbital_period_years)

# Average US life expectancy ~78 years -> fraction of one Neptune year
human_life_years = 78.0
fraction_of_neptune_year = human_life_years / neptune_orbital_period_years

out = {
    "discovery_date": discovery_date.isoformat(),
    "first_orbit_complete_date": first_orbit_date.isoformat(),
    "elapsed_days": elapsed_days,
    "elapsed_julian_years": round(elapsed_years, 2),
    "nasa_sidereal_period_days": neptune_orbital_period_days,
    "nasa_sidereal_period_years": round(neptune_orbital_period_years, 2),
    "neptune_distance_au": neptune_semi_major_au,
    "neptune_distance_billion_mi": round(neptune_avg_dist_mi / 1e9, 2),
    "neptune_orbital_speed_kms": neptune_orbital_speed_kms,
    "neptune_orbital_speed_mph": round(neptune_orbital_speed_mph, 0),
    "earth_orbital_speed_mph": round(earth_orbital_speed_mph, 0),
    "speed_ratio_earth_vs_neptune": round(earth_orbital_speed_mph / neptune_orbital_speed_mph, 1),
    "orbit_length_ratio_neptune_vs_earth": round(neptune_orbit_length_mi / earth_orbit_length_mi, 1),
    "second_orbit_completion_year": second_orbit_year,
    "human_life_pct_of_one_neptune_year": round(fraction_of_neptune_year * 100, 1),
    "sources": [
        "NASA Planetary Fact Sheet — Neptune (distance, orbital period, orbital velocity)",
        "NASA Science / Space.com — Neptune first full orbit completed July 12, 2011 since Sep 23, 1846 discovery",
    ],
}

out_path = Path(__file__).parent / "verified_calculations.json"
out_path.write_text(json.dumps(out, indent=2) + "\n")
print(json.dumps(out, indent=2))
