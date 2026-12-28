#!/usr/bin/env python3
"""Exact Decimal verification for Mind-Blowing Scale Part 2: 1M vs 1B vs 1T seconds."""
from decimal import Decimal, getcontext
import json
from pathlib import Path

getcontext().prec = 30

SECONDS_PER_MINUTE = Decimal("60")
SECONDS_PER_HOUR = SECONDS_PER_MINUTE * Decimal("60")
SECONDS_PER_DAY = SECONDS_PER_HOUR * Decimal("24")
SECONDS_PER_JULIAN_YEAR = SECONDS_PER_DAY * Decimal("365.25")
SECONDS_PER_COMMON_YEAR = SECONDS_PER_DAY * Decimal("365")

def analyze(name: str, val: str) -> dict:
    s = Decimal(val)
    days = s / SECONDS_PER_DAY
    weeks = days / Decimal("7")
    years_julian = s / SECONDS_PER_JULIAN_YEAR
    years_common = s / SECONDS_PER_COMMON_YEAR
    return {
        "label": name,
        "seconds": int(s),
        "days": round(float(days), 4),
        "weeks": round(float(weeks), 4),
        "years_julian_365_25": round(float(years_julian), 4),
        "years_common_365": round(float(years_common), 4),
    }

data = {
    "episode": "mind-blowing-scale-part-2",
    "constants": {
        "seconds_per_day": int(SECONDS_PER_DAY),
        "seconds_per_julian_year": float(SECONDS_PER_JULIAN_YEAR),
        "seconds_per_common_year": int(SECONDS_PER_COMMON_YEAR),
    },
    "million": analyze("1 Million", "1000000"),
    "billion": analyze("1 Billion", "1000000000"),
    "trillion": analyze("1 Trillion", "1000000000000"),
    "ratios": {
        "billion_to_million": 1000,
        "trillion_to_billion": 1000,
        "trillion_to_million": 1000000,
    },
}

out_path = Path(__file__).parent / "verified_calculations.json"
out_path.write_text(json.dumps(data, indent=2) + "\n")
print(json.dumps(data, indent=2))
