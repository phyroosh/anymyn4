#!/usr/bin/env python3
"""Verify extended warranty vs self-insured repair jar math."""
import json
from pathlib import Path

OUT = Path(__file__).parent / "verified_calculations.json"

# Illustrative U.S. electronics purchase example ($1,000 laptop / TV)
item_price = 1000.00
warranty_cost = 150.00
store_margin_pct = 0.50  # Conservative lower bound of typical 50%+ retail margin
store_profit = round(warranty_cost * store_margin_pct, 2)
implied_pool_for_repairs = round(warranty_cost - store_profit, 2)

# Self-insurance over 10 typical purchases where buyer skips the $150 plan
n_items = 10
total_warranty_spend_saved = round(n_items * warranty_cost, 2)
# Illustrative repair scenario: 2 items need a $250 repair after year 1
repairs_count = 2
cost_per_repair = 250.00
total_repair_cost = round(repairs_count * cost_per_repair, 2)
net_kept_in_jar = round(total_warranty_spend_saved - total_repair_cost, 2)

data = {
    "slug": "money-management-part-26",
    "item_price_usd": item_price,
    "extended_warranty_cost_usd": warranty_cost,
    "store_margin_pct": store_margin_pct * 100,
    "store_gross_profit_usd": store_profit,
    "remaining_for_repairs_and_admin_usd": implied_pool_for_repairs,
    "manufacturer_warranty_overlap_months": 12,
    "self_insurance_10_items": {
        "warranty_fees_saved_usd": total_warranty_spend_saved,
        "repairs_count": repairs_count,
        "cost_per_repair_usd": cost_per_repair,
        "total_repair_cost_usd": total_repair_cost,
        "net_kept_usd": net_kept_in_jar,
    },
    "verified": True,
}
OUT.write_text(json.dumps(data, indent=2) + "\n")
print(f"Verified: ${warranty_cost:.2f} plan -> ${store_profit:.2f} store profit (50%+), self-insure net kept = ${net_kept_in_jar:.2f}")
