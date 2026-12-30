#!/usr/bin/env python3
"""Verify exact NASA planetary diameters vs Earth-Moon distance (mean and equatorial, perigee/average/apogee)."""
import json
from pathlib import Path

# NASA Planetary Fact Sheet values (km) and conversion to US miles
KM_TO_MI = 0.621371192

# Mean diameters (km) - NASA NSSDCA Planetary Fact Sheet
mean_diameters_km = {
    "Mercury": 4879.0,
    "Venus": 12104.0,
    "Mars": 6779.0,
    "Jupiter": 139820.0,
    "Saturn": 116460.0,
    "Uranus": 50724.0,
    "Neptune": 49244.0,
}

# Equatorial diameters (km) - NASA NSSDCA Planetary Fact Sheet
equatorial_diameters_km = {
    "Mercury": 4879.0,
    "Venus": 12104.0,
    "Mars": 6792.0,
    "Jupiter": 142984.0,
    "Saturn": 120536.0,
    "Uranus": 51118.0,
    "Neptune": 49528.0,
}

# Earth-Moon center-to-center distance (km) - NASA Moon Fact Sheet
earth_moon_avg_km = 384400.0
earth_moon_perigee_km = 363300.0
earth_moon_apogee_km = 405500.0

earth_radius_km = 6371.0
moon_radius_km = 1737.4
surface_to_surface_avg_km = earth_moon_avg_km - earth_radius_km - moon_radius_km
surface_to_surface_apogee_km = earth_moon_apogee_km - earth_radius_km - moon_radius_km

sum_mean_km = sum(mean_diameters_km.values())
sum_eq_km = sum(equatorial_diameters_km.values())

sum_mean_mi = sum_mean_km * KM_TO_MI
sum_eq_mi = sum_eq_km * KM_TO_MI

avg_dist_mi = earth_moon_avg_km * KM_TO_MI
perigee_mi = earth_moon_perigee_km * KM_TO_MI
apogee_mi = earth_moon_apogee_km * KM_TO_MI
surf_avg_mi = surface_to_surface_avg_km * KM_TO_MI
surf_apogee_mi = surface_to_surface_apogee_km * KM_TO_MI

out = {
    "planet_mean_diameters_km": mean_diameters_km,
    "planet_mean_diameters_mi": {k: round(v * KM_TO_MI, 1) for k, v in mean_diameters_km.items()},
    "planet_equatorial_diameters_km": equatorial_diameters_km,
    "planet_equatorial_diameters_mi": {k: round(v * KM_TO_MI, 1) for k, v in equatorial_diameters_km.items()},
    "sum_mean_km": round(sum_mean_km, 1),
    "sum_mean_mi": round(sum_mean_mi, 1),
    "sum_equatorial_km": round(sum_eq_km, 1),
    "sum_equatorial_mi": round(sum_eq_mi, 1),
    "earth_moon_avg_km": earth_moon_avg_km,
    "earth_moon_avg_mi": round(avg_dist_mi, 1),
    "earth_moon_perigee_mi": round(perigee_mi, 1),
    "earth_moon_apogee_mi": round(apogee_mi, 1),
    "surface_to_surface_avg_km": round(surface_to_surface_avg_km, 1),
    "surface_to_surface_avg_mi": round(surf_avg_mi, 1),
    "surface_to_surface_apogee_mi": round(surf_apogee_mi, 1),
    "gap_left_mean_vs_avg_center_km": round(earth_moon_avg_km - sum_mean_km, 1),
    "gap_left_mean_vs_avg_center_mi": round(avg_dist_mi - sum_mean_mi, 1),
    "gap_left_eq_vs_apogee_mi": round(apogee_mi - sum_eq_mi, 1),
    "gap_left_eq_vs_avg_center_km": round(earth_moon_avg_km - sum_eq_km, 1),
    "gap_left_eq_vs_avg_center_mi": round(avg_dist_mi - sum_eq_mi, 1),
    "fits_mean_in_avg_center": sum_mean_km < earth_moon_avg_km,
    "fits_eq_in_avg_center": sum_eq_km < earth_moon_avg_km,
    "fits_eq_in_apogee": sum_eq_km < earth_moon_apogee_km,
    "jupiter_saturn_share_pct": round((mean_diameters_km["Jupiter"] + mean_diameters_km["Saturn"]) / sum_mean_km * 100, 1),
    "earth_diameters_across_gap": round(avg_dist_mi / (12742.0 * KM_TO_MI), 1),
    "sources": [
        "NASA NSSDCA Planetary Fact Sheet (mean & equatorial diameters)",
        "NASA NSSDCA Moon Fact Sheet (perigee, mean, and apogee distances)",
    ],
}

out_path = Path(__file__).parent / "verified_calculations.json"
out_path.write_text(json.dumps(out, indent=2) + "\n")
print(json.dumps(out, indent=2))
