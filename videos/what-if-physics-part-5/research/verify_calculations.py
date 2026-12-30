#!/usr/bin/env python3
"""Verify falling elevator speed, jump speed, relative impact speed, and kinetic energy."""
import json
import math
from pathlib import Path

G_MS2 = 9.80665
MS_TO_MPH = 2.23693629
FT_PER_FLOOR = 10.0  # approx typical residential/office story ~10-12 ft
M_PER_FT = 0.3048

# Realistic free-fall scenarios (ignoring drag; friction/air drag slows slightly)
fall_height_ft_10 = 100.0  # ~10 stories
fall_height_m_10 = fall_height_ft_10 * M_PER_FT
v_impact_10_ms = math.sqrt(2 * G_MS2 * fall_height_m_10)
v_impact_10_mph = v_impact_10_ms * MS_TO_MPH
t_fall_10_s = math.sqrt(2 * fall_height_m_10 / G_MS2)

# Typical standing vertical jump speed (average adult ~2.0-2.5 m/s ≈ 4.5-5.6 mph; strong athlete ~3.1 m/s ≈ 7 mph)
v_jump_avg_mph = 5.0
v_jump_avg_ms = v_jump_avg_mph / MS_TO_MPH
v_jump_strong_mph = 7.0

# Net impact speed vs ground after jumping right before crash
net_10_avg_mph = v_impact_10_mph - v_jump_avg_mph
net_10_strong_mph = v_impact_10_mph - v_jump_strong_mph

# Energy ratio (KE proportional to v^2)
ke_ratio_avg = (net_10_avg_mph / v_impact_10_mph) ** 2
ke_reduction_avg_pct = (1.0 - ke_ratio_avg) * 100.0

ke_ratio_strong = (net_10_strong_mph / v_impact_10_mph) ** 2
ke_reduction_strong_pct = (1.0 - ke_ratio_strong) * 100.0

# Equivalent drop height of 49.5 mph or 45 mph
eq_fall_height_after_jump_ft = ((net_10_avg_mph / MS_TO_MPH) ** 2) / (2 * G_MS2) / M_PER_FT
eq_fall_height_strong_ft = ((net_10_strong_mph / MS_TO_MPH) ** 2) / (2 * G_MS2) / M_PER_FT

# Also check height that gives exactly 50 mph
h_for_50_mph_m = (50.0 / MS_TO_MPH) ** 2 / (2 * G_MS2)
h_for_50_mph_ft = h_for_50_mph_m / M_PER_FT
t_for_50_mph_s = (50.0 / MS_TO_MPH) / G_MS2

# Clean 50 mph example
v_50_ms = 50.0 / MS_TO_MPH
v_after_5_jump = 45.0
v_after_7_jump = 43.0
ke_left_after_5_pct = (v_after_5_jump / 50.0) ** 2 * 100.0
ke_left_after_7_pct = (v_after_7_jump / 50.0) ** 2 * 100.0

# Also real-world standing jump height at 5 mph
jump_height_in = ((v_jump_avg_ms ** 2) / (2 * G_MS2)) / 0.0254

out = {
    "gravity_ms2": G_MS2,
    "ten_story_100ft_impact_mph": round(v_impact_10_mph, 1),
    "ten_story_fall_time_s": round(t_fall_10_s, 2),
    "height_for_50_mph_ft": round(h_for_50_mph_ft, 1),
    "time_for_50_mph_s": round(t_for_50_mph_s, 2),
    "avg_jump_speed_mph": v_jump_avg_mph,
    "strong_jump_speed_mph": v_jump_strong_mph,
    "standing_jump_height_5mph_in": round(jump_height_in, 1),
    "net_impact_from_50_avg_jump_mph": v_after_5_jump,
    "net_impact_from_50_strong_jump_mph": v_after_7_jump,
    "ke_remaining_from_50_after_5mph_jump_pct": round(ke_left_after_5_pct, 1),
    "ke_reduction_from_50_after_5mph_jump_pct": round(100.0 - ke_left_after_5_pct, 1),
    "ke_remaining_from_50_after_7mph_jump_pct": round(ke_left_after_7_pct, 1),
    "ke_reduction_from_50_after_7mph_jump_pct": round(100.0 - ke_left_after_7_pct, 1),
    "eq_fall_height_after_5mph_jump_from_100ft": round(eq_fall_height_after_jump_ft, 1),
    "eq_fall_height_after_7mph_jump_from_100ft": round(eq_fall_height_strong_ft, 1),
    "sources": [
        "Standard Newtonian kinematics: v = sqrt(2gh), KE = 1/2 mv^2",
        "Scientific American / Physics of falling elevators (Otis safety brakes & lie-flat note)",
    ],
}

out_path = Path(__file__).parent / "verified_calculations.json"
out_path.write_text(json.dumps(out, indent=2) + "\n")
print(json.dumps(out, indent=2))
