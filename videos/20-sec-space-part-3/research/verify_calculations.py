#!/usr/bin/env python3
"""Verify orbital physics math for 20-Sec Space Part 3."""
import json
import math
from pathlib import Path

OUT = Path(__file__).parent / "verified_calculations.json"

G = 6.67430e-11
M_EARTH = 5.972168e24  # kg
R_EARTH_M = 6_371_000.0  # mean radius, m
H_ISS_M = 408_000.0  # ~253.5 miles
M_TO_MI = 1.0 / 1609.344
MPS_TO_MPH = 2.23693629

r_orbit = R_EARTH_M + H_ISS_M
g_surface = G * M_EARTH / (R_EARTH_M ** 2)
g_iss = G * M_EARTH / (r_orbit ** 2)
g_ratio_pct = (g_iss / g_surface) * 100.0

v_orbit_mps = math.sqrt(G * M_EARTH / r_orbit)
v_orbit_mph = v_orbit_mps * MPS_TO_MPH
v_orbit_mips = v_orbit_mps * M_TO_MI

# Earth curvature drop over 5 miles (approx 8 in per mile^2 -> 5^2 * 8 in = 200 in ~ 16.67 ft)
drop_1s_ft = 0.5 * g_iss * (1.0 ** 2) * 3.28084
curve_drop_1s_m = (v_orbit_mps ** 2) / (2 * r_orbit)
curve_drop_1s_ft = curve_drop_1s_m * 3.28084

data = {
    "iss_altitude_miles": round(H_ISS_M * M_TO_MI, 1),
    "surface_gravity_m_s2": round(g_surface, 2),
    "iss_gravity_m_s2": round(g_iss, 2),
    "iss_gravity_percent_of_surface": round(g_ratio_pct, 1),
    "orbital_speed_mph": round(v_orbit_mph, 0),
    "orbital_speed_miles_per_sec": round(v_orbit_mips, 2),
    "gravity_drop_per_sec_ft": round(drop_1s_ft, 1),
    "earth_curve_drop_per_sec_ft": round(curve_drop_1s_ft, 1),
    "orbit_period_min": round((2 * math.pi * r_orbit / v_orbit_mps) / 60.0, 1),
}

OUT.write_text(json.dumps(data, indent=2) + "\n")
print(json.dumps(data, indent=2))
