#!/usr/bin/env python3
"""Verify anchoring effect numbers for 20-sec-life-part-5."""
import json
from pathlib import Path

OUT = Path("/home/phyroosh/anymyn4/videos/20-sec-life-part-5/research/verified_calculations.json")

# Tversky & Kahneman (1974), Science 185(4157): 1124-1131
# Wheel of fortune rigged to stop on 10 or 65; subjects estimated % of African nations in the UN.
wheel_low = 10
wheel_high = 65
median_guess_low_pct = 25
median_guess_high_pct = 45
guess_diff_pp = median_guess_high_pct - median_guess_low_pct
guess_ratio = round(median_guess_high_pct / median_guess_low_pct, 2)

# Illustrative USA retail anchoring example (USD)
anchor_tag_usd = 200
sale_price_usd = 100
fair_value_usd = 80
perceived_savings_usd = anchor_tag_usd - sale_price_usd
perceived_discount_pct = round((perceived_savings_usd / anchor_tag_usd) * 100, 1)
actual_overpay_usd = sale_price_usd - fair_value_usd
actual_overpay_pct = round((actual_overpay_usd / fair_value_usd) * 100, 1)

assert guess_diff_pp == 20
assert guess_ratio == 1.8
assert perceived_savings_usd == 100
assert perceived_discount_pct == 50.0
assert actual_overpay_usd == 20
assert actual_overpay_pct == 25.0

payload = {
    "slug": "20-sec-life-part-5",
    "topic": "The Anchoring Effect",
    "source": "Tversky, A., & Kahneman, D. (1974). Judgment under Uncertainty: Heuristics and Biases. Science, 185(4157), 1124-1131.",
    "wheel_experiment": {
        "wheel_low": wheel_low,
        "wheel_high": wheel_high,
        "median_guess_low_pct": median_guess_low_pct,
        "median_guess_high_pct": median_guess_high_pct,
        "difference_percentage_points": guess_diff_pp,
        "ratio_high_to_low": guess_ratio,
    },
    "retail_example_usd": {
        "anchor_tag_usd": anchor_tag_usd,
        "sale_price_usd": sale_price_usd,
        "fair_value_usd": fair_value_usd,
        "perceived_savings_usd": perceived_savings_usd,
        "perceived_discount_pct": perceived_discount_pct,
        "actual_overpay_usd": actual_overpay_usd,
        "actual_overpay_pct": actual_overpay_pct,
    },
}

OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(json.dumps(payload, indent=2) + "\n")
print(f"Verified and wrote {OUT}")
