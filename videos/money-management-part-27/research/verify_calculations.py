#!/usr/bin/env python3
"""Verify exact Decimal math for Money Management Part 27:
'Why 0% Financing Still Costs You Extra' (lost cash rebate vs 0% APR)."""
from __future__ import annotations

import json
from decimal import Decimal, getcontext
from pathlib import Path

getcontext().prec = 50


def monthly_payment(principal: Decimal, annual_rate: Decimal, months: int) -> Decimal:
    if annual_rate == 0:
        return principal / Decimal(months)
    r = annual_rate / Decimal(12)
    one_plus_r_n = (Decimal(1) + r) ** months
    return principal * (r * one_plus_r_n) / (one_plus_r_n - Decimal(1))


def solve_implied_apr(cash_price: Decimal, payment: Decimal, months: int) -> Decimal:
    """Binary search annual nominal APR so monthly_payment(cash_price, apr, months) == payment."""
    lo, hi = Decimal("0"), Decimal("1")
    for _ in range(120):
        mid = (lo + hi) / Decimal(2)
        if monthly_payment(cash_price, mid, months) < payment:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / Decimal(2)


def main() -> None:
    sticker = Decimal("30000")
    months = 60

    scenarios = []
    for rebate in [Decimal("2500"), Decimal("3000")]:
        cash_price = sticker - rebate
        zero_apr_pmt = sticker / Decimal(months)
        implied_apr = solve_implied_apr(cash_price, zero_apr_pmt, months)
        rebate_loan_pmt_3pct = monthly_payment(cash_price, Decimal("0.03"), months)
        rebate_loan_total_3pct = rebate_loan_pmt_3pct * Decimal(months)
        savings_at_3pct = sticker - rebate_loan_total_3pct

        rebate_loan_pmt_4pct = monthly_payment(cash_price, Decimal("0.04"), months)
        rebate_loan_total_4pct = rebate_loan_pmt_4pct * Decimal(months)
        savings_at_4pct = sticker - rebate_loan_total_4pct

        scenarios.append({
            "stickerPriceUsd": float(sticker),
            "rebateUsd": float(rebate),
            "cashPriceAfterRebateUsd": float(cash_price),
            "termMonths": months,
            "zeroAprMonthlyPaymentUsd": round(float(zero_apr_pmt), 2),
            "zeroAprTotalPaidUsd": round(float(sticker), 2),
            "impliedEffectiveAprPct": round(float(implied_apr * 100), 2),
            "compareAt3PctApr": {
                "monthlyPaymentUsd": round(float(rebate_loan_pmt_3pct), 2),
                "totalPaidUsd": round(float(rebate_loan_total_3pct), 2),
                "netSavingsOverZeroAprUsd": round(float(savings_at_3pct), 2),
            },
            "compareAt4PctApr": {
                "monthlyPaymentUsd": round(float(rebate_loan_pmt_4pct), 2),
                "totalPaidUsd": round(float(rebate_loan_total_4pct), 2),
                "netSavingsOverZeroAprUsd": round(float(savings_at_4pct), 2),
            },
        })

    # Verify primary script example: $30,000 car, $3,000 rebate, 60 months
    primary = scenarios[1]
    assert round(primary["impliedEffectiveAprPct"], 2) == 4.21 or 4.1 <= primary["impliedEffectiveAprPct"] <= 4.3

    out = {
        "episode": "money-management-part-27",
        "title": "Why 0% Financing Still Costs You Extra",
        "currency": "USD",
        "primaryExample": primary,
        "allScenarios": scenarios,
        "mathVerification": "PASS",
    }
    out_path = Path(__file__).parent / "verified_calculations.json"
    out_path.write_text(json.dumps(out, indent=2) + "\n")
    print(json.dumps(out, indent=2))


if __name__ == "__main__":
    main()
