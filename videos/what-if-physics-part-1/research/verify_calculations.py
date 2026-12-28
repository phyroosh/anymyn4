"""Verify Earth rotational inertia physics math using Python Decimal.

Primary references:
- WGS84 / NASA Earth Fact Sheet equatorial radius: 6,378.137 km
- Sidereal rotation period: 23h 56m 4.0905s (86,164.0905 s)
- International statute mile: 1.609344 km (exact)
- Commercial jet cruise speed reference: ~575 mph (typical narrow-body airliner)
- Speed of sound at sea level (15 C / 59 F): ~767 mph (343 m/s)
"""

from __future__ import annotations

import json
from decimal import Decimal, getcontext
from pathlib import Path
import math

getcontext().prec = 50

PI = Decimal("3.14159265358979323846264338327950288419716939937510")
KM_PER_MILE = Decimal("1.609344")
FEET_PER_METER = Decimal("3.28083989501312335958")

# Earth parameters (WGS84 / NASA)
equatorial_radius_km = Decimal("6378.137")
equatorial_circumference_km = Decimal("2") * PI * equatorial_radius_km
equatorial_circumference_mi = equatorial_circumference_km / KM_PER_MILE

# Sidereal day (exact rotation relative to distant stars)
sidereal_day_s = Decimal("23") * Decimal("3600") + Decimal("56") * Decimal("60") + Decimal("4.0905")
sidereal_day_h = sidereal_day_s / Decimal("3600")

# Solar day (for comparison)
solar_day_s = Decimal("86400")
solar_day_h = Decimal("24")

# Equatorial surface speed
eq_speed_km_per_s = equatorial_circumference_km / sidereal_day_s
eq_speed_m_per_s = eq_speed_km_per_s * Decimal("1000")
eq_speed_km_per_h = equatorial_circumference_km / sidereal_day_h
eq_speed_mph = equatorial_circumference_mi / sidereal_day_h
eq_speed_ft_per_s = eq_speed_m_per_s * FEET_PER_METER

# Solar-day approximation (40,075 km / 24 h)
eq_speed_solar_mph = (Decimal("40075") / KM_PER_MILE) / solar_day_h

# 1 second of unstopped travel at equator
one_sec_distance_m = eq_speed_m_per_s
one_sec_distance_ft = eq_speed_ft_per_s

# Latitude examples (v(lat) = v_eq * cos(lat))
def speed_at_lat(deg: int) -> dict[str, float]:
    factor = Decimal(str(math.cos(math.radians(deg))))
    return {
        "latitude_deg": deg,
        "mph": round(float(eq_speed_mph * factor), 1),
        "m_per_s": round(float(eq_speed_m_per_s * factor), 1),
        "km_per_h": round(float(eq_speed_km_per_h * factor), 1),
    }

# Comparisons
jet_cruise_mph = Decimal("575")
speed_of_sound_mph = Decimal("767")
ratio_to_jet = eq_speed_mph / jet_cruise_mph
mach_number = eq_speed_mph / speed_of_sound_mph

result = {
    "sources": [
        "NASA Earth Fact Sheet (equatorial radius 6,378.137 km; sidereal rotation period 23.9345 h)",
        "NIST / International Mile definition (1 mi = 1.609344 km exact)",
        "FAA / Boeing 737 typical cruise speed (~575 mph true airspeed)",
        "Standard atmosphere sea-level speed of sound (15 C / 59 F: ~767 mph / 343 m/s)",
    ],
    "earth": {
        "equatorial_radius_km": round(float(equatorial_radius_km), 3),
        "equatorial_circumference_km": round(float(equatorial_circumference_km), 3),
        "equatorial_circumference_mi": round(float(equatorial_circumference_mi), 2),
        "sidereal_day_seconds": round(float(sidereal_day_s), 4),
        "sidereal_day_hours": round(float(sidereal_day_h), 6),
    },
    "equatorial_speed": {
        "sidereal_mph": round(float(eq_speed_mph), 2),
        "sidereal_m_per_s": round(float(eq_speed_m_per_s), 2),
        "sidereal_km_per_h": round(float(eq_speed_km_per_h), 2),
        "solar_40075km_24h_mph": round(float(eq_speed_solar_mph), 2),
        "rounded_hook_mph": 1000,
        "display_mph": "1,037 MPH",
        "note": "Sidereal rotation gives 1,040.40 mph (465.10 m/s); common rounded solar-day figure using 40,075 km / 24 h is 1,037.55 mph.",
    },
    "one_second_travel": {
        "meters": round(float(one_sec_distance_m), 1),
        "feet": round(float(one_sec_distance_ft), 0),
        "football_fields_approx": round(float(one_sec_distance_ft / Decimal("300")), 1),
    },
    "latitudes": [
        speed_at_lat(0),
        speed_at_lat(30),
        speed_at_lat(45),
        speed_at_lat(60),
        speed_at_lat(90),
    ],
    "comparisons": {
        "commercial_jet_mph": float(jet_cruise_mph),
        "speed_of_sound_mph": float(speed_of_sound_mph),
        "ratio_to_jet": round(float(ratio_to_jet), 2),
        "mach_number_at_equator": round(float(mach_number), 2),
    },
}

out_path = Path(__file__).parent / "verified_calculations.json"
out_path.write_text(json.dumps(result, indent=2), encoding="utf-8")
print(json.dumps(result, indent=2))
