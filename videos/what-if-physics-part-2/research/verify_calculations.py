#!/usr/bin/env python3
"""Exact physics verification for What-If Physics Part 2: Gravity Train through Earth."""
import json
import math
from pathlib import Path

G = 6.67430e-11          # m^3 kg^-1 s^-2 (CODATA 2018)
M_EARTH = 5.972168e24    # kg
R_EARTH = 6.371e6        # m (mean Earth radius)

# Uniform-density Earth: simple harmonic motion with omega = sqrt(G * M / R^3)
g0 = G * M_EARTH / (R_EARTH ** 2)
omega = math.sqrt(g0 / R_EARTH)
t_one_way_uniform_s = math.pi / omega
t_round_trip_uniform_s = 2 * t_one_way_uniform_s
v_max_uniform_ms = omega * R_EARTH

# Standard PREM (Preliminary Reference Earth Model) literature value for pole-to-pole tunnel:
# Klotz (2015), American Journal of Physics: 38 min 11 s = 2291 s (one-way)
t_one_way_prem_s = 2291.0

data = {
    "episode": "what-if-physics-part-2",
    "constants": {
        "G_m3_kg_s2": G,
        "M_earth_kg": M_EARTH,
        "R_earth_m": R_EARTH,
        "surface_gravity_ms2": round(g0, 4),
    },
    "uniform_density_model": {
        "omega_rad_s": round(omega, 8),
        "one_way_seconds": round(t_one_way_uniform_s, 2),
        "one_way_minutes": round(t_one_way_uniform_s / 60.0, 2),
        "round_trip_minutes": round(t_round_trip_uniform_s / 60.0, 2),
        "max_speed_center_ms": round(v_max_uniform_ms, 2),
        "max_speed_center_kmh": round(v_max_uniform_ms * 3.6, 1),
        "max_speed_center_mph": round(v_max_uniform_ms * 2.236936, 1),
    },
    "prem_realistic_model": {
        "one_way_seconds": t_one_way_prem_s,
        "one_way_minutes": round(t_one_way_prem_s / 60.0, 2),
        "note": "Klotz (2015) Am. J. Phys. 83, 231 — dense iron core speeds up fall by ~4 min vs uniform sphere.",
    },
}

out_path = Path(__file__).parent / "verified_calculations.json"
out_path.write_text(json.dumps(data, indent=2) + "\n")
print(json.dumps(data, indent=2))
