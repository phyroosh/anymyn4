#!/usr/bin/env python3
"""
Verified calculations for 20-Sec Business Part 5:
"Why Casinos Never Put Clocks on the Wall"
Simple illustrative stay-time math (no external fabricated percentages).
"""
from __future__ import annotations

import json
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

OUT_DIR = Path("/home/phyroosh/anymyn4/videos/20-sec-business-part-5/research")
OUT_DIR.mkdir(parents=True, exist_ok=True)


def r2(val: Decimal) -> Decimal:
    return val.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def main() -> None:
    # Illustrative example showing how one extra hour multiplies casino spend:
    # Suppose a guest spends $40 per hour on average (drinks, food, games).
    hourly_spend = Decimal("40")
    planned_hours = Decimal("2")
    actual_hours = Decimal("4")
    extra_hours = actual_hours - planned_hours

    planned_spend = hourly_spend * planned_hours
    actual_spend = hourly_spend * actual_hours
    extra_spend = actual_spend - planned_spend

    # Across 1,000 guests in a busy night:
    guests = Decimal("1000")
    extra_revenue_night = extra_spend * guests

    payload = {
        "episode": "20-sec-business-part-5",
        "title": "Why Casinos Never Put Clocks on the Wall",
        "illustrative_time_blindness_math": {
            "avg_spend_per_hour_usd": str(r2(hourly_spend)),
            "planned_stay_hours": int(planned_hours),
            "planned_spend_usd": str(r2(planned_spend)),
            "actual_stay_hours": int(actual_hours),
            "actual_spend_usd": str(r2(actual_spend)),
            "extra_hours": int(extra_hours),
            "extra_spend_per_guest_usd": str(r2(extra_spend)),
            "guests_per_night": int(guests),
            "extra_revenue_per_night_usd": str(r2(extra_revenue_night)),
        },
        "design_elements": [
            "No wall clocks anywhere on the gaming floor",
            "No outdoor windows showing sunrise or sunset",
            "Constant warm lighting day and night",
            "Curved carpet aisles that hide the exit doors",
        ],
    }

    (OUT_DIR / "verified_calculations.json").write_text(json.dumps(payload, indent=2) + "\n")
    print(json.dumps(payload, indent=2))


if __name__ == "__main__":
    main()
