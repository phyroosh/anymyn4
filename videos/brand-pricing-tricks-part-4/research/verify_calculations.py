#!/usr/bin/env python3
"""Verify retail whitespace & scarcity pricing math for brand-pricing-tricks-part-4."""
from __future__ import annotations

import json
from pathlib import Path

OUT = Path(__file__).resolve().parent / "verified_calculations.json"

wall_width_ft = 10
discount_bags = 40
discount_price = 30.00
luxury_bags = 1
luxury_price = 1500.00

discount_wall_revenue = round(discount_bags * discount_price, 2)
luxury_wall_revenue = round(luxury_bags * luxury_price, 2)
item_density_ratio = discount_bags / luxury_bags
price_ratio = round(luxury_price / discount_price, 1)
sq_ft_per_item_discount = round(wall_width_ft / discount_bags, 2)
sq_ft_per_item_luxury = round(wall_width_ft / luxury_bags, 2)

assert discount_wall_revenue == 1200.00
assert luxury_wall_revenue == 1500.00
assert item_density_ratio == 40.0
assert price_ratio == 50.0

data = {
    "slug": "brand-pricing-tricks-part-4",
    "wall_comparison": {
        "wall_width_ft": wall_width_ft,
        "discount_bags_on_wall": discount_bags,
        "discount_price_per_bag_usd": discount_price,
        "discount_wall_total_usd": discount_wall_revenue,
        "discount_ft_per_bag": sq_ft_per_item_discount,
        "luxury_bags_on_wall": luxury_bags,
        "luxury_price_per_bag_usd": luxury_price,
        "luxury_wall_total_usd": luxury_wall_revenue,
        "luxury_ft_per_bag": sq_ft_per_item_luxury,
    },
    "ratios": {
        "fewer_items_ratio": item_density_ratio,
        "price_multiplier": price_ratio,
        "luxury_wall_revenue_premium_usd": round(luxury_wall_revenue - discount_wall_revenue, 2),
    },
}

OUT.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
print(json.dumps(data, indent=2))
