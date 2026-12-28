#!/usr/bin/env python3
"""
Deterministic Decimal math verification for brand-pricing-tricks-part-1:
Why Costco's $1.50 Hot Dog Never Changes Price
Sources:
  - U.S. Bureau of Labor Statistics (BLS) CPI-U annual averages (1985 & 2025)
  - Costco Wholesale Corp. FY2025 Form 10-K (fiscal year ended Aug 31, 2025)
"""
from __future__ import annotations

import json
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

OUT = Path(__file__).resolve().parent / "verified_calculations.json"

# 1. BLS CPI-U All Items, U.S. City Average (1982-84 = 100)
HOT_DOG_PRICE_1985 = Decimal("1.50")
CPI_1985 = Decimal("107.6")
CPI_2025 = Decimal("321.943")

inflation_multiplier = CPI_2025 / CPI_1985
equivalent_2025 = (HOT_DOG_PRICE_1985 * inflation_multiplier).quantize(
    Decimal("0.01"), rounding=ROUND_HALF_UP
)
cumulative_inflation_pct = ((inflation_multiplier - Decimal("1")) * Decimal("100")).quantize(
    Decimal("0.1"), rounding=ROUND_HALF_UP
)
nominal_vs_real_gap = (equivalent_2025 - HOT_DOG_PRICE_1985).quantize(
    Decimal("0.01"), rounding=ROUND_HALF_UP
)

# 2. Costco FY2025 Form 10-K (fiscal year ended August 31, 2025, USD millions)
MEMBERSHIP_FEES_M = Decimal("5323")
OPERATING_INCOME_M = Decimal("10383")
NET_INCOME_M = Decimal("8099")

membership_share_operating_pct = (
    (MEMBERSHIP_FEES_M / OPERATING_INCOME_M) * Decimal("100")
).quantize(Decimal("0.1"), rounding=ROUND_HALF_UP)

membership_share_net_pct = (
    (MEMBERSHIP_FEES_M / NET_INCOME_M) * Decimal("100")
).quantize(Decimal("0.1"), rounding=ROUND_HALF_UP)

# 3. U.S. Membership Fees (effective September 1, 2024)
GOLD_STAR_FEE_BEFORE = Decimal("60.00")
GOLD_STAR_FEE_AFTER = Decimal("65.00")
EXECUTIVE_FEE_BEFORE = Decimal("120.00")
EXECUTIVE_FEE_AFTER = Decimal("130.00")

# How many hot dogs' inflation gap equals one Gold Star fee?
hot_dogs_to_equal_fee_nominal = (GOLD_STAR_FEE_AFTER / HOT_DOG_PRICE_1985).quantize(
    Decimal("0.1"), rounding=ROUND_HALF_UP
)
hot_dogs_gap_to_equal_fee = (GOLD_STAR_FEE_AFTER / nominal_vs_real_gap).quantize(
    Decimal("0.1"), rounding=ROUND_HALF_UP
)

result = {
    "slug": "brand-pricing-tricks-part-1",
    "sources": {
        "bls_cpi_u": "U.S. Bureau of Labor Statistics CPI-U Annual Average (1985: 107.6, 2025: 321.943)",
        "costco_10k": "Costco Wholesale Corp. FY2025 Form 10-K (FY ended August 31, 2025)",
        "membership_hike": "Costco U.S. & Canada membership fee increase effective September 1, 2024",
    },
    "hot_dog_inflation": {
        "price_1985_usd": str(HOT_DOG_PRICE_1985),
        "price_today_usd": str(HOT_DOG_PRICE_1985),
        "years_frozen": 40,
        "cpi_1985": str(CPI_1985),
        "cpi_2025": str(CPI_2025),
        "inflation_multiplier": str(inflation_multiplier.quantize(Decimal("0.001"), rounding=ROUND_HALF_UP)),
        "equivalent_2025_usd": str(equivalent_2025),
        "cumulative_inflation_pct": str(cumulative_inflation_pct),
        "gap_per_combo_usd": str(nominal_vs_real_gap),
    },
    "costco_fy2025_usd_millions": {
        "membership_fees_m": str(MEMBERSHIP_FEES_M),
        "operating_income_m": str(OPERATING_INCOME_M),
        "net_income_m": str(NET_INCOME_M),
        "membership_share_of_operating_income_pct": str(membership_share_operating_pct),
        "membership_share_of_net_income_pct": str(membership_share_net_pct),
    },
    "us_membership_fees_sept_2024": {
        "gold_star_before_usd": str(GOLD_STAR_FEE_BEFORE),
        "gold_star_after_usd": str(GOLD_STAR_FEE_AFTER),
        "executive_before_usd": str(EXECUTIVE_FEE_BEFORE),
        "executive_after_usd": str(EXECUTIVE_FEE_AFTER),
        "gold_star_increase_usd": str(GOLD_STAR_FEE_AFTER - GOLD_STAR_FEE_BEFORE),
        "hot_dog_combos_per_gold_star_fee": str(hot_dogs_to_equal_fee_nominal),
        "inflation_gaps_per_gold_star_fee": str(hot_dogs_gap_to_equal_fee),
    },
}

OUT.write_text(json.dumps(result, indent=2) + "\n", encoding="utf-8")
print(json.dumps(result, indent=2))
