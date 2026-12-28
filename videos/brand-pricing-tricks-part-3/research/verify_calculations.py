#!/usr/bin/env python3
"""Verify left-digit charm pricing math for brand-pricing-tricks-part-3."""
from __future__ import annotations

import json
from pathlib import Path

OUT = Path(__file__).resolve().parent / "verified_calculations.json"

round_price = 10.00
charm_price = 9.99
penny_diff = round(round_price - charm_price, 2)
pct_diff = round((penny_diff / round_price) * 100, 2)

# Illustrative mental anchor drop vs actual drop
actual_drop_usd = penny_diff
perceived_left_digit_drop_usd = 1.00
perception_multiplier = round(perceived_left_digit_drop_usd / actual_drop_usd, 1)

# Scale: 100,000 units sold
units = 100_000
rev_diff_at_scale = round(units * penny_diff, 2)

# Shopper annual cost if buying 1 charm-priced item per week (52 weeks)
weekly_spend_charm = round(charm_price * 52, 2)
weekly_spend_round = round(round_price * 52, 2)

assert penny_diff == 0.01
assert perception_multiplier == 100.0

data = {
    "slug": "brand-pricing-tricks-part-3",
    "unit_comparison": {
        "round_price_usd": round_price,
        "charm_price_usd": charm_price,
        "actual_difference_usd": penny_diff,
        "actual_difference_pct": pct_diff,
        "left_digit_round": 10,
        "left_digit_charm": 9,
        "left_digit_jump_usd": perceived_left_digit_drop_usd,
        "anchor_gap_ratio": perception_multiplier,
    },
    "scale_example": {
        "units_sold": units,
        "revenue_given_up_per_100k_units_usd": rev_diff_at_scale,
    },
    "annual_habit_comparison": {
        "items_per_year": 52,
        "annual_spend_at_9_99_usd": weekly_spend_charm,
        "annual_spend_at_10_00_usd": weekly_spend_round,
        "annual_savings_usd": round(weekly_spend_round - weekly_spend_charm, 2),
    },
}

OUT.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
print(json.dumps(data, indent=2))
