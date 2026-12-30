#!/usr/bin/env python3
"""Verify exact math for Learn Money Part 11:
'How One Number Measures a Whole Country' (GDP Toy-Town Receipt)."""
from __future__ import annotations

import json
from decimal import Decimal
from pathlib import Path


def main() -> None:
    lemonade_cups = Decimal("100")
    lemonade_price = Decimal("2")
    lemonade_sales = lemonade_cups * lemonade_price

    # Intermediate goods purchased by the lemonade stand (excluded from GDP)
    lemons_and_sugar = Decimal("40")

    haircuts = Decimal("20")
    haircut_price = Decimal("15")
    haircut_sales = haircuts * haircut_price

    new_bikes = Decimal("5")
    new_bike_price = Decimal("100")
    new_bike_sales = new_bikes * new_bike_price

    # Used resale (excluded from GDP)
    used_bike_resale = Decimal("60")

    town_gdp = lemonade_sales + haircut_sales + new_bike_sales
    naive_double_counted = town_gdp + lemons_and_sugar + used_bike_resale

    assert town_gdp == Decimal("1000")
    assert naive_double_counted == Decimal("1100")

    out = {
        "episode": "learn-money-part-11",
        "title": "How One Number Measures a Whole Country",
        "currency": "USD",
        "toyTownReceipt": {
            "finalNewGoodsAndServices": [
                {"item": "Fresh lemonade", "qty": 100, "unitPriceUsd": 2, "countedUsd": float(lemonade_sales)},
                {"item": "Haircuts", "qty": 20, "unitPriceUsd": 15, "countedUsd": float(haircut_sales)},
                {"item": "Brand-new bikes", "qty": 5, "unitPriceUsd": 100, "countedUsd": float(new_bike_sales)},
            ],
            "excludedTransactions": [
                {"item": "Lemons and sugar (ingredients)", "amountUsd": float(lemons_and_sugar), "reason": "Intermediate good — already inside lemonade price"},
                {"item": "Used bike resale", "amountUsd": float(used_bike_resale), "reason": "Secondhand — already counted when brand new"},
            ],
            "townGdpUsd": float(town_gdp),
            "naiveDoubleCountedTotalUsd": float(naive_double_counted),
            "overcountErrorUsd": float(naive_double_counted - town_gdp),
        },
        "usContext": {
            "nominalGdpBallparkUsdTrillions": 29,
            "source": "U.S. Bureau of Economic Analysis (BEA) / Federal Reserve Economic Data (FRED)",
        },
        "mathVerification": "PASS",
    }
    out_path = Path(__file__).parent / "verified_calculations.json"
    out_path.write_text(json.dumps(out, indent=2) + "\n")
    print(json.dumps(out, indent=2))


if __name__ == "__main__":
    main()
