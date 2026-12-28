#!/usr/bin/env python3
"""Verify exact Decimal math for 20-Sec Money Part 3: Stock Splits (10-for-1)."""
from __future__ import annotations

import json
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

OUT_DIR = Path("/home/phyroosh/anymyn4/videos/20-sec-money-part-3/research")
OUT_DIR.mkdir(parents=True, exist_ok=True)


def money(val: Decimal) -> str:
    return f"${val.quantize(Decimal('0.01'), rounding=ROUND_HALF_UP):,.2f}"


# Toy Pizza Example (On-screen hero metaphor: $100 pizza split 10-for-1)
pizza_shares_before = Decimal("1")
pizza_price_before = Decimal("100.00")
split_ratio = Decimal("10")

pizza_shares_after = pizza_shares_before * split_ratio
pizza_price_after = pizza_price_before / split_ratio
pizza_total_before = pizza_shares_before * pizza_price_before
pizza_total_after = pizza_shares_after * pizza_price_after
pizza_value_delta = pizza_total_after - pizza_total_before

assert pizza_total_before == Decimal("100.00")
assert pizza_total_after == Decimal("100.00")
assert pizza_value_delta == Decimal("0.00")

# Standard $1,000 Share Example (Reference check)
std_shares_before = Decimal("1")
std_price_before = Decimal("1000.00")
std_shares_after = std_shares_before * split_ratio
std_price_after = std_price_before / split_ratio
std_total_before = std_shares_before * std_price_before
std_total_after = std_shares_after * std_price_after
std_delta = std_total_after - std_total_before

assert std_total_before == Decimal("1000.00")
assert std_total_after == Decimal("1000.00")
assert std_delta == Decimal("0.00")

# Market-cap invariance check (hypothetical 1,000,000 shares @ $100)
company_shares_before = Decimal("1000000")
company_mcap_before = company_shares_before * pizza_price_before
company_shares_after = company_shares_before * split_ratio
company_mcap_after = company_shares_after * pizza_price_after
assert company_mcap_before == company_mcap_after == Decimal("100000000.00")

# Ownership percentage invariance
pct_before = (pizza_shares_before / company_shares_before) * Decimal("100")
pct_after = (pizza_shares_after / company_shares_after) * Decimal("100")
assert pct_before == pct_after

results = {
    "topic": "10-for-1 Stock Split (Forward Split)",
    "split_ratio": "10-for-1",
    "pizza_example": {
        "shares_before": str(pizza_shares_before),
        "price_per_share_before": money(pizza_price_before),
        "total_value_before": money(pizza_total_before),
        "shares_after": str(pizza_shares_after),
        "price_per_share_after": money(pizza_price_after),
        "total_value_after": money(pizza_total_after),
        "value_change": money(pizza_value_delta),
        "slice_fraction_before": "1/1",
        "slice_fraction_after": "1/10",
    },
    "thousand_dollar_example": {
        "shares_before": str(std_shares_before),
        "price_per_share_before": money(std_price_before),
        "total_value_before": money(std_total_before),
        "shares_after": str(std_shares_after),
        "price_per_share_after": money(std_price_after),
        "total_value_after": money(std_total_after),
        "value_change": money(std_delta),
    },
    "company_invariance_example": {
        "shares_before": str(company_shares_before),
        "shares_after": str(company_shares_after),
        "market_cap_before": money(company_mcap_before),
        "market_cap_after": money(company_mcap_after),
        "investor_ownership_pct_before": str(pct_before),
        "investor_ownership_pct_after": str(pct_after),
    },
    "all_assertions_passed": True,
}

(OUT_DIR / "verified_calculations.json").write_text(
    json.dumps(results, indent=2) + "\n", encoding="utf-8"
)
print("VERIFIED:", json.dumps(results, indent=2))
