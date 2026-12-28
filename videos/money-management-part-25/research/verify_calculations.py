#!/usr/bin/env python3
"""Verify grocery unit-price and shrinkflation math for money-management-part-25."""
from __future__ import annotations

import json
from pathlib import Path

OUT = Path("/home/phyroosh/anymyn4/videos/money-management-part-25/research/verified_calculations.json")


def main() -> None:
    # Small box vs giant "Family Size" box
    small_oz = 10.0
    small_price = 3.00
    small_unit = small_price / small_oz

    big_oz = 18.0
    big_price = 6.30
    big_unit = big_price / big_oz

    two_small_oz = small_oz * 2
    two_small_price = small_price * 2
    diff_per_oz = big_unit - small_unit
    pct_more_per_oz = round(((big_unit - small_unit) / small_unit) * 100.0, 2)

    # Sneaky shrinkage check (same sticker price, fewer ounces)
    old_box_oz = 20.0
    new_box_oz = 18.0
    same_sticker = 6.30
    old_unit = same_sticker / old_box_oz
    new_unit = same_sticker / new_box_oz
    hidden_increase_pct = round(((new_unit - old_unit) / old_unit) * 100.0, 2)

    assert round(small_unit, 4) == 0.30
    assert round(big_unit, 4) == 0.35
    assert two_small_oz == 20.0
    assert two_small_price == 6.00
    assert two_small_oz > big_oz and two_small_price < big_price

    result = {
        "slug": "money-management-part-25",
        "topic": "Grocery unit-price shelf labels and the fake bulk trap",
        "small_box": {"weight_oz": small_oz, "price_usd": small_price, "unit_price_per_oz_usd": round(small_unit, 2)},
        "two_small_boxes": {"weight_oz": two_small_oz, "price_usd": two_small_price, "unit_price_per_oz_usd": round(small_unit, 2)},
        "family_size_box": {"weight_oz": big_oz, "price_usd": big_price, "unit_price_per_oz_usd": round(big_unit, 2)},
        "comparison": {
            "family_box_extra_cost_per_oz_usd": round(diff_per_oz, 2),
            "family_box_pct_more_per_oz": pct_more_per_oz,
            "two_small_extra_food_oz": two_small_oz - big_oz,
            "two_small_savings_usd": round(big_price - two_small_price, 2),
        },
        "shrinkage_check": {
            "old_weight_oz": old_box_oz,
            "new_weight_oz": new_box_oz,
            "same_price_usd": same_sticker,
            "old_unit_usd": round(old_unit, 3),
            "new_unit_usd": round(new_unit, 3),
            "hidden_price_jump_pct": hidden_increase_pct,
        },
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(result, indent=2) + "\n", encoding="utf-8")
    print(f"OK: 2x small (20oz/$6.00 = $0.30/oz) beats family size (18oz/$6.30 = $0.35/oz) by +{pct_more_per_oz}%")


if __name__ == "__main__":
    main()
