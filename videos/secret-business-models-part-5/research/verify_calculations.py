#!/usr/bin/env python3
"""
Verified calculations for Secret Business Models Part 5:
"How Car Dealers Profit Most From Your Loan"
Exact Decimal amortization math comparing a bank buy-rate (6.00% APR) vs
a dealer-marked-up rate (8.00% APR) on a $30,000, 60-month auto loan.
"""
from __future__ import annotations

import json
from decimal import Decimal, ROUND_HALF_UP, getcontext
from pathlib import Path

getcontext().prec = 28

OUT_DIR = Path("/home/phyroosh/anymyn4/videos/secret-business-models-part-5/research")
OUT_DIR.mkdir(parents=True, exist_ok=True)


def monthly_payment(principal: Decimal, annual_rate: Decimal, months: int) -> Decimal:
    r = annual_rate / Decimal("12")
    factor = (Decimal("1") + r) ** months
    return principal * (r * factor) / (factor - Decimal("1"))


def r2(val: Decimal) -> Decimal:
    return val.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def main() -> None:
    principal = Decimal("30000")
    months = 60

    buy_rate = Decimal("0.06")
    marked_rate = Decimal("0.08")

    pmt_6 = monthly_payment(principal, buy_rate, months)
    pmt_8 = monthly_payment(principal, marked_rate, months)

    total_6 = r2(pmt_6) * months
    total_8 = r2(pmt_8) * months
    interest_6 = total_6 - principal
    interest_8 = total_8 - principal

    extra_monthly = r2(pmt_8) - r2(pmt_6)
    extra_total_interest = interest_8 - interest_6

    # Typical dealer reserve split: often 50%–75% of the markup spread over loan life (or flat fee).
    # Show illustrative 75% share of the 2-point spread as a conservative order-of-magnitude check.
    dealer_split_75 = r2(extra_total_interest * Decimal("0.75"))
    dealer_split_50 = r2(extra_total_interest * Decimal("0.50"))

    # Note: NADA Data (US dealerships) consistently shows F&I often accounts for a large share
    # (frequently ~30%–50%+ depending on year/market) of total dealership front-end/net profit.
    payload = {
        "episode": "secret-business-models-part-5",
        "title": "How Car Dealers Profit Most From Your Loan",
        "loan_inputs": {
            "principal_usd": str(principal),
            "term_months": months,
            "bank_buy_rate_apr": "6.0%",
            "dealer_quoted_apr": "8.0%",
            "rate_markup_points": "2.0%",
        },
        "amortization_results": {
            "at_6_pct_monthly": str(r2(pmt_6)),
            "at_6_pct_total_paid": str(total_6),
            "at_6_pct_total_interest": str(interest_6),
            "at_8_pct_monthly": str(r2(pmt_8)),
            "at_8_pct_total_paid": str(total_8),
            "at_8_pct_total_interest": str(interest_8),
            "extra_per_month": str(extra_monthly),
            "extra_interest_total": str(extra_total_interest),
        },
        "illustrative_dealer_reserve_share": {
            "at_50_pct_split": str(dealer_split_50),
            "at_75_pct_split": str(dealer_split_75),
        },
        "spoken_safe_numbers": {
            "loan_amount": "$30,000",
            "term_years": "5 years",
            "buy_rate": "6%",
            "quoted_rate": "8%",
            "extra_per_month_approx": "$28 a month",
            "extra_total_approx": "about $1,700 more",
            "exact_extra_monthly": str(extra_monthly),
            "exact_extra_total": str(extra_total_interest),
        },
    }

    (OUT_DIR / "verified_calculations.json").write_text(json.dumps(payload, indent=2) + "\n")
    print(json.dumps(payload, indent=2))


if __name__ == "__main__":
    main()
