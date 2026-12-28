#!/usr/bin/env python3
"""Verify illustrative exchange-rate & purchasing-equivalence math for learn-money-part-9."""
from __future__ import annotations

import json
from pathlib import Path

OUT = Path("/home/phyroosh/anymyn4/videos/learn-money-part-9/research/verified_calculations.json")


def main() -> None:
    usd_soda_price = 1.00
    country_a_rate = 100.0   # 100 arcade tickets per $1 USD (yen-like scale)
    country_b_rate = 0.80    # 0.8 golden tokens per $1 USD (pound/euro-like scale)

    soda_in_a = usd_soda_price * country_a_rate
    soda_in_b = usd_soda_price * country_b_rate

    # Converting back to USD proves real value is unchanged at swap time
    back_from_a = soda_in_a / country_a_rate
    back_from_b = soda_in_b / country_b_rate
    assert round(back_from_a, 6) == 1.00
    assert round(back_from_b, 6) == 1.00

    # Floating demand shift example: more tourists want Country A tickets (+25% demand)
    # 1 USD now buys fewer Country A tickets (80 instead of 100 -> Country A tickets got pricier)
    new_rate_after_demand = 80.0
    usd_cost_of_100_tickets_before = 100.0 / country_a_rate
    usd_cost_of_100_tickets_after = 100.0 / new_rate_after_demand
    assert usd_cost_of_100_tickets_before == 1.00
    assert usd_cost_of_100_tickets_after == 1.25

    result = {
        "slug": "learn-money-part-9",
        "topic": "Currency exchange rates via carnival ticket-booth analogy",
        "toy_rates_per_usd": {
            "country_a_tickets": country_a_rate,
            "country_b_tokens": country_b_rate,
        },
        "same_item_price_check": {
            "soda_usd": usd_soda_price,
            "soda_country_a_tickets": soda_in_a,
            "soda_country_b_tokens": soda_in_b,
            "real_value_equal": True,
        },
        "demand_shift_example": {
            "before_tickets_per_usd": country_a_rate,
            "after_tickets_per_usd": new_rate_after_demand,
            "usd_cost_of_100_tickets_before": usd_cost_of_100_tickets_before,
            "usd_cost_of_100_tickets_after": usd_cost_of_100_tickets_after,
            "note": "Illustrative toy numbers; real-world spot FX rates float continuously (e.g., ~150 JPY/USD, ~0.78 GBP/USD historically).",
        },
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(result, indent=2) + "\n", encoding="utf-8")
    print(f"OK: $1 = {country_a_rate:.0f} A-tickets = {country_b_rate:.1f} B-tokens | demand shift -> {new_rate_after_demand:.0f} A-tickets/$1")


if __name__ == "__main__":
    main()
