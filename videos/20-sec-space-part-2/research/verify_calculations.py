#!/usr/bin/env python3
"""Exact physics verification for 20-Sec Space Part 2: Sun-to-Earth light travel time."""
from decimal import Decimal, getcontext
import json
from pathlib import Path

getcontext().prec = 25

AU_KM = Decimal("149597870.7")        # IAU exact definition (km)
C_KM_S = Decimal("299792.458")        # SI exact speed of light (km/s)
KM_TO_MI = Decimal("0.621371192237334")

travel_s = AU_KM / C_KM_S
mins = int(travel_s // 60)
secs = float(travel_s - mins * 60)
au_miles = AU_KM * KM_TO_MI

data = {
    "episode": "20-sec-space-part-2",
    "constants": {
        "one_au_km": float(AU_KM),
        "one_au_miles": round(float(au_miles), 1),
        "speed_of_light_km_s": float(C_KM_S),
    },
    "light_travel_time": {
        "seconds": round(float(travel_s), 3),
        "minutes_decimal": round(float(travel_s / 60), 4),
        "formatted": f"{mins}m {secs:.1f}s",
        "spoken_approx": "8 minutes 19 seconds",
    },
}

out_path = Path(__file__).parent / "verified_calculations.json"
out_path.write_text(json.dumps(data, indent=2) + "\n")
print(json.dumps(data, indent=2))
