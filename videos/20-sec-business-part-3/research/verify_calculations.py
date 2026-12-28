#!/usr/bin/env python3
"""Verify free-shipping threshold unit economics for 20-sec-business-part-3."""
from __future__ import annotations

import json
from pathlib import Path

OUT = Path(__file__).resolve().parent / "verified_calculations.json"

mug_price = 20.00
candle_price = 15.00
shipping_fee = 6.00
free_ship_min = 35.00
actual_ship_cost = 6.00  # carrier + box + packing
cogs_rate = 0.40

# Customer cash spent
total_pay_shipping = mug_price + shipping_fee
total_hit_minimum = mug_price + candle_price
extra_cash_spent = total_hit_minimum - total_pay_shipping

# Store gross profit (simplified unit economics, 40% COGS)
mug_cogs = mug_price * cogs_rate
candle_cogs = candle_price * cogs_rate
profit_absorbed_ship = mug_price - mug_cogs - actual_ship_cost
profit_paid_ship = total_pay_shipping - mug_cogs - actual_ship_cost
profit_bundle = total_hit_minimum - mug_cogs - candle_cogs - actual_ship_cost

assert total_hit_minimum == free_ship_min
assert total_pay_shipping == 26.00
assert extra_cash_spent == 9.00
assert profit_bundle > profit_paid_ship > profit_absorbed_ship

data = {
    "slug": "20-sec-business-part-3",
    "assumptions": {
        "mug_price_usd": mug_price,
        "candle_price_usd": candle_price,
        "shipping_fee_usd": shipping_fee,
        "free_shipping_minimum_usd": free_ship_min,
        "actual_shipping_and_pack_cost_usd": actual_ship_cost,
        "illustrative_cogs_rate": cogs_rate,
    },
    "shopper_comparison": {
        "pay_shipping_total_usd": total_pay_shipping,
        "bundle_for_free_shipping_total_usd": total_hit_minimum,
        "extra_item_added_usd": candle_price,
        "net_extra_cash_spent_usd": extra_cash_spent,
    },
    "store_unit_economics": {
        "mug_cogs_usd": mug_cogs,
        "candle_cogs_usd": candle_cogs,
        "profit_if_store_absorbs_shipping_usd": profit_absorbed_ship,
        "profit_if_shopper_pays_shipping_usd": profit_paid_ship,
        "profit_if_shopper_hits_35_min_usd": profit_bundle,
        "profit_gain_vs_absorbed_usd": profit_bundle - profit_absorbed_ship,
        "profit_gain_vs_paid_shipping_usd": profit_bundle - profit_paid_ship,
    },
}

OUT.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
print(json.dumps(data, indent=2))
