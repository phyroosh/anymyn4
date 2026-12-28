#!/usr/bin/env python3
"""Verify grocery staple placement & impulse math for 20-sec-business-part-4."""
from __future__ import annotations

import json
from pathlib import Path

OUT = Path(__file__).resolve().parent / "verified_calculations.json"

milk_price = 4.00
impulse_snack_price = 5.00
total_receipt = round(milk_price + impulse_snack_price, 2)
spend_multiplier = round(total_receipt / milk_price, 2)

milk_margin_pct = 8.0
snack_margin_pct = 40.0
milk_profit = round(milk_price * milk_margin_pct / 100.0, 2)
snack_profit = round(impulse_snack_price * snack_margin_pct / 100.0, 2)
total_profit = round(milk_profit + snack_profit, 2)
profit_multiplier = round(total_profit / milk_profit, 2)

assert total_receipt == 9.00
assert spend_multiplier == 2.25
assert snack_profit == 2.00

data = {
    "slug": "20-sec-business-part-4",
    "trip_comparison": {
        "planned_item": "1 gallon milk",
        "milk_price_usd": milk_price,
        "impulse_item": "1 impulse snack",
        "impulse_snack_price_usd": impulse_snack_price,
        "total_receipt_usd": total_receipt,
        "spend_multiplier": spend_multiplier,
    },
    "margin_example": {
        "milk_margin_pct_illustrative": milk_margin_pct,
        "milk_gross_profit_usd": milk_profit,
        "snack_margin_pct_illustrative": snack_margin_pct,
        "snack_gross_profit_usd": snack_profit,
        "total_gross_profit_usd": total_profit,
        "profit_multiplier_vs_milk_only": profit_multiplier,
    },
}

OUT.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
print(json.dumps(data, indent=2))
