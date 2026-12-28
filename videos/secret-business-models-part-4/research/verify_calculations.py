#!/usr/bin/env python3
"""Verify credit card interchange & rewards funding math for secret-business-models-part-4."""
from __future__ import annotations

import json
from pathlib import Path

OUT = Path(__file__).resolve().parent / "verified_calculations.json"

swipe_amount = 100.00
interchange_low_pct = 1.5
interchange_high_pct = 3.0
interchange_mid_pct = 2.5

fee_low = round(swipe_amount * interchange_low_pct / 100.0, 2)
fee_high = round(swipe_amount * interchange_high_pct / 100.0, 2)
fee_mid = round(swipe_amount * interchange_mid_pct / 100.0, 2)
merchant_keeps_mid = round(swipe_amount - fee_mid, 2)
cashback_pct = 2.0
cashback_payout = round(swipe_amount * cashback_pct / 100.0, 2)
bank_net_before_interest = round(fee_mid - cashback_payout, 2)

annual_spend = 10_000.00
annual_fees = round(annual_spend * interchange_mid_pct / 100.0, 2)
carried_balance = 1_000.00
apr_pct = 20.0
annual_interest_approx = round(carried_balance * apr_pct / 100.0, 2)

assert fee_low == 1.50
assert fee_high == 3.00
assert merchant_keeps_mid == 97.50
assert annual_interest_approx == 200.00

data = {
    "slug": "secret-business-models-part-4",
    "per_100_swipe": {
        "swipe_amount_usd": swipe_amount,
        "interchange_range_pct": [interchange_low_pct, interchange_high_pct],
        "fee_low_usd": fee_low,
        "fee_high_usd": fee_high,
        "illustrative_fee_usd": fee_mid,
        "store_keeps_usd": merchant_keeps_mid,
        "cardholder_cashback_usd": cashback_payout,
        "spread_kept_by_bank_usd": bank_net_before_interest,
    },
    "carried_balance_example": {
        "carried_balance_usd": carried_balance,
        "apr_pct": apr_pct,
        "approx_annual_interest_usd": annual_interest_approx,
    },
    "annual_merchant_cost_example": {
        "annual_card_sales_usd": annual_spend,
        "fees_at_2_5_pct_usd": annual_fees,
    },
}

OUT.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
print(json.dumps(data, indent=2))
