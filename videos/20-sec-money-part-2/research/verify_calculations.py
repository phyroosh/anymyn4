"""Verify exact Decimal math for 20-Sec Money Part 2: 10-for-1 Stock Splits."""
from decimal import Decimal, ROUND_HALF_UP
import json
from pathlib import Path

out_path = Path(__file__).parent / "verified_calculations.json"

# Core 10-for-1 toy example (Pizza Cut)
pre_shares = Decimal("1")
pre_price = Decimal("1000.00")
pre_total_value = (pre_shares * pre_price).quantize(Decimal("0.01"))

split_ratio = Decimal("10")
post_shares = pre_shares * split_ratio
post_price = (pre_price / split_ratio).quantize(Decimal("0.01"))
post_total_value = (post_shares * post_price).quantize(Decimal("0.01"))

per_share_price_change_pct = (
    ((post_price - pre_price) / pre_price) * Decimal("100")
).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)

total_value_change = (post_total_value - pre_total_value).quantize(Decimal("0.01"))
total_value_change_pct = (
    ((post_total_value - pre_total_value) / pre_total_value) * Decimal("100")
).quantize(Decimal("0.01"))

# Ownership check on a 1,000,000-share fictional company
company_pre_shares = Decimal("1000000")
company_post_shares = company_pre_shares * split_ratio
company_pre_market_cap = (company_pre_shares * pre_price).quantize(Decimal("0.01"))
company_post_market_cap = (company_post_shares * post_price).quantize(Decimal("0.01"))
ownership_pre_pct = ((pre_shares / company_pre_shares) * Decimal("100")).quantize(Decimal("0.0001"))
ownership_post_pct = ((post_shares / company_post_shares) * Decimal("100")).quantize(Decimal("0.0001"))

assert post_total_value == pre_total_value, "Total shareholder value must be unchanged!"
assert company_post_market_cap == company_pre_market_cap, "Company market cap must be unchanged!"
assert ownership_pre_pct == ownership_post_pct, "Ownership percentage must be unchanged!"
assert per_share_price_change_pct == Decimal("-90.00"), "10-for-1 split lowers per-share price by 90%!"

# Real-world historical forward split ratios (SEC filings / corporate press releases)
historical_splits = [
    {"company": "Nvidia (NVDA)", "ratio": "10-for-1", "date": "June 2024", "effective_price_factor": "0.10"},
    {"company": "Chipotle (CMG)", "ratio": "50-for-1", "date": "June 2024", "effective_price_factor": "0.02"},
    {"company": "Apple (AAPL)", "ratio": "4-for-1", "date": "August 2020", "effective_price_factor": "0.25"},
]

data = {
    "episode": "20-sec-money-part-2",
    "topic": "10-for-1 Stock Split",
    "currency": "USD",
    "toy_example": {
        "pre_split": {
            "shares": str(pre_shares),
            "price_per_share_usd": str(pre_price),
            "total_value_usd": str(pre_total_value),
        },
        "split_ratio": f"{int(split_ratio)}-for-1",
        "post_split": {
            "shares": str(post_shares),
            "price_per_share_usd": str(post_price),
            "total_value_usd": str(post_total_value),
        },
        "per_share_price_change_pct": str(per_share_price_change_pct),
        "total_value_change_usd": str(total_value_change),
        "total_value_change_pct": str(total_value_change_pct),
    },
    "company_level_invariance": {
        "pre_total_shares": str(company_pre_shares),
        "post_total_shares": str(company_post_shares),
        "pre_market_cap_usd": str(company_pre_market_cap),
        "post_market_cap_usd": str(company_post_market_cap),
        "shareholder_ownership_pre_pct": str(ownership_pre_pct),
        "shareholder_ownership_post_pct": str(ownership_post_pct),
    },
    "historical_examples": historical_splits,
    "sources": [
        "U.S. SEC Investor.gov — Stock Splits (https://www.investor.gov/introduction-investing/investing-basics/glossary/stock-splits)",
        "Nvidia Corporation 10-for-1 Forward Stock Split (effective June 7, 2024)",
        "Chipotle Mexican Grill 50-for-1 Forward Stock Split (June 2024)",
        "Apple Inc. 4-for-1 Forward Stock Split (August 2020)",
    ],
    "assertions_passed": True,
}

out_path.write_text(json.dumps(data, indent=2) + "\n")
print("OK: verified_calculations.json written and all Decimal assertions passed.")
print(json.dumps(data["toy_example"], indent=2))
