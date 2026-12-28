#!/usr/bin/env python3
"""Verify ex-dividend share price adjustment math for 20-sec-money-part-4."""
from __future__ import annotations

import json
from pathlib import Path

OUT = Path("/home/phyroosh/anymyn4/videos/20-sec-money-part-4/research/verified_calculations.json")


def main() -> None:
    shares = 100
    pre_ex_price = 100.00
    dividend_per_share = 2.00
    post_ex_price = pre_ex_price - dividend_per_share

    # Single-share investor snapshot (ignoring taxes and normal market noise)
    before_total = pre_ex_price
    after_stock = post_ex_price
    after_cash = dividend_per_share
    after_total = after_stock + after_cash
    net_wealth_change = after_total - before_total

    # Company balance sheet vault illustration (1,000,000 shares)
    total_shares_outstanding = 1_000_000
    company_cash_before = 10_000_000.00
    total_dividend_paid = total_shares_outstanding * dividend_per_share
    company_cash_after = company_cash_before - total_dividend_paid
    dividend_yield_pct = round((dividend_per_share / pre_ex_price) * 100.0, 2)

    assert post_ex_price == 98.00
    assert after_total == before_total == 100.00
    assert net_wealth_change == 0.00
    assert company_cash_after == 8_000_000.00

    # Portfolio of 100 shares check
    portfolio_before = shares * pre_ex_price
    portfolio_after_stock = shares * post_ex_price
    portfolio_after_cash = shares * dividend_per_share
    assert portfolio_before == portfolio_after_stock + portfolio_after_cash == 10_000.00

    result = {
        "slug": "20-sec-money-part-4",
        "topic": "Ex-dividend date share price adjustment",
        "single_share_example": {
            "pre_ex_share_price_usd": pre_ex_price,
            "dividend_per_share_usd": dividend_per_share,
            "dividend_yield_pct": dividend_yield_pct,
            "theoretical_ex_open_price_usd": post_ex_price,
            "investor_cash_received_usd": after_cash,
            "investor_total_value_before_usd": before_total,
            "investor_total_value_after_usd": after_total,
            "net_wealth_change_pre_tax_usd": net_wealth_change,
        },
        "company_vault_example": {
            "shares_outstanding": total_shares_outstanding,
            "cash_before_usd": company_cash_before,
            "cash_paid_out_usd": total_dividend_paid,
            "cash_after_usd": company_cash_after,
            "per_share_cash_drop_usd": total_dividend_paid / total_shares_outstanding,
        },
        "note": "Excludes market price drift on the open and any dividend taxes; shows the pure pocket-to-pocket cash transfer.",
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(result, indent=2) + "\n", encoding="utf-8")
    print(f"OK: pre=${pre_ex_price:.2f} -> post=${post_ex_price:.2f} stock + ${after_cash:.2f} cash = ${after_total:.2f} (net=${net_wealth_change:.2f})")


if __name__ == "__main__":
    main()
