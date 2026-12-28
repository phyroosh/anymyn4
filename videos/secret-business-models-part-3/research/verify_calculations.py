#!/usr/bin/env python3
"""Verify gym breakage & overbooking unit economics for secret-business-models-part-3."""
from __future__ import annotations

import json
from pathlib import Path

OUT = Path(__file__).resolve().parent / "verified_calculations.json"

treadmills = 50
memberships_sold = 5000
monthly_fee = 10.00
members_per_treadmill = memberships_sold / treadmills

# Revenue vs illustrative fixed monthly overhead (rent, utilities, staff, equipment lease)
monthly_revenue = memberships_sold * monthly_fee
annual_revenue = monthly_revenue * 12

# Illustrative active rate: only 20% show up regularly in a typical week
active_rate = 0.20
active_members = int(memberships_sold * active_rate)
inactive_members = memberships_sold - active_members
inactive_revenue_monthly = inactive_members * monthly_fee

# Cost per visit examples for a $10/month member
cost_per_visit_1 = monthly_fee / 1
cost_per_visit_2 = monthly_fee / 2
cost_per_visit_8 = monthly_fee / 8

assert members_per_treadmill == 100.0
assert monthly_revenue == 50_000.0
assert inactive_revenue_monthly == 40_000.0

data = {
    "slug": "secret-business-models-part-3",
    "capacity_model": {
        "treadmills": treadmills,
        "memberships_sold": memberships_sold,
        "members_per_treadmill": members_per_treadmill,
        "monthly_fee_usd": monthly_fee,
        "gross_monthly_revenue_usd": monthly_revenue,
        "gross_annual_revenue_usd": annual_revenue,
    },
    "breakage_model_illustrative": {
        "assumed_regular_active_rate": active_rate,
        "active_members": active_members,
        "inactive_members": inactive_members,
        "monthly_revenue_from_inactive_usd": inactive_revenue_monthly,
        "note": "Illustrative model reflecting low-cost gym overbooking and subscription inertia (DellaVigna & Malmendier 2006).",
    },
    "member_cost_per_visit": {
        "one_visit_usd": cost_per_visit_1,
        "two_visits_usd": cost_per_visit_2,
        "eight_visits_usd": cost_per_visit_8,
    },
}

OUT.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
print(json.dumps(data, indent=2))
