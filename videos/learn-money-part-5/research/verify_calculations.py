#!/usr/bin/env python3
"""
Exact Decimal financial math verification for learn-money-part-5:
"Why Selling $100 of Lemonade Leaves You Broke" (Revenue vs. Expenses vs. Profit).
"""

from __future__ import annotations

import json
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

OUT_PATH = Path(__file__).resolve().parent / "verified_calculations.json"


def money(value: Decimal) -> str:
    return f"{value.quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)}"


def main() -> None:
    revenue = Decimal("100.00")
    bill_denomination = Decimal("10.00")
    bill_count = int(revenue / bill_denomination)

    expenses = {
        "lemons": Decimal("22.00"),
        "sugar_and_ice": Decimal("15.00"),
        "cups": Decimal("13.00"),
        "sign_and_stand": Decimal("10.00"),
        "helper_pay": Decimal("30.00"),
    }

    total_expenses = sum(expenses.values(), Decimal("0.00"))
    profit = revenue - total_expenses
    net_margin_pct = (profit / revenue) * Decimal("100")
    expense_share_pct = (total_expenses / revenue) * Decimal("100")

    assert bill_count == 10, f"Expected 10 bills, got {bill_count}"
    assert total_expenses == Decimal("90.00"), f"Expected $90 expenses, got {total_expenses}"
    assert profit == Decimal("10.00"), f"Expected $10 profit, got {profit}"
    assert net_margin_pct == Decimal("10.00"), f"Expected 10% margin, got {net_margin_pct}"

    # Illustrative US retail / grocery benchmark comparison ($1,000 sales)
    grocery_sales = Decimal("1000.00")
    grocery_margin_low_pct = Decimal("2.0")
    grocery_margin_high_pct = Decimal("3.0")
    grocery_profit_low = (grocery_sales * grocery_margin_low_pct) / Decimal("100")
    grocery_profit_high = (grocery_sales * grocery_margin_high_pct) / Decimal("100")

    # Illustrative S&P 500 net margin range
    sp500_sales = Decimal("100.00")
    sp500_margin_low_pct = Decimal("10.0")
    sp500_margin_high_pct = Decimal("12.0")
    sp500_profit_low = (sp500_sales * sp500_margin_low_pct) / Decimal("100")
    sp500_profit_high = (sp500_sales * sp500_margin_high_pct) / Decimal("100")

    # Check per-bill equivalent (out of 10 bills, 9 leave, 1 stays)
    bills_out = int((total_expenses / bill_denomination).to_integral_value())
    bills_kept = int((profit / bill_denomination).to_integral_value())
    assert bills_out == 9
    assert bills_kept == 1

    payload = {
        "episode_slug": "learn-money-part-5",
        "title": "Why Selling $100 of Lemonade Leaves You Broke",
        "currency": "USD",
        "lemonade_stand_example": {
            "label": "Illustrative lemonade-stand math",
            "revenue_usd": money(revenue),
            "bill_denomination_usd": money(bill_denomination),
            "bills_in_jar": bill_count,
            "expenses_usd": {k: money(v) for k, v in expenses.items()},
            "total_expenses_usd": money(total_expenses),
            "profit_usd": money(profit),
            "expense_share_pct": str(expense_share_pct.quantize(Decimal("0.1"))),
            "net_profit_margin_pct": str(net_margin_pct.quantize(Decimal("0.1"))),
            "bills_paid_out": bills_out,
            "bills_kept": bills_kept,
            "cents_kept_per_dollar": 10,
        },
        "us_benchmarks_illustrative": {
            "note": "Approximate typical US net profit margin ranges used as context.",
            "grocery_retail": {
                "example_sales_usd": money(grocery_sales),
                "margin_low_pct": str(grocery_margin_low_pct),
                "margin_high_pct": str(grocery_margin_high_pct),
                "profit_low_usd": money(grocery_profit_low),
                "profit_high_usd": money(grocery_profit_high),
                "plain_english": "On $1,000 in grocery sales, a typical store keeps around $20 to $30.",
            },
            "sp500_average": {
                "example_sales_usd": money(sp500_sales),
                "margin_low_pct": str(sp500_margin_low_pct),
                "margin_high_pct": str(sp500_margin_high_pct),
                "profit_low_usd": money(sp500_profit_low),
                "profit_high_usd": money(sp500_profit_high),
                "plain_english": "Big US companies average roughly $10 to $12 kept per $100 sold.",
            },
        },
    }

    OUT_PATH.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")
    print(f"Verified calculations saved to {OUT_PATH}")
    print(f"Revenue: ${money(revenue)} | Expenses: ${money(total_expenses)} | Profit: ${money(profit)} ({net_margin_pct:.1f}%)")


if __name__ == "__main__":
    main()
