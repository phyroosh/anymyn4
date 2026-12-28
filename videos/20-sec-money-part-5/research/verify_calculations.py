#!/usr/bin/env python3
"""Verify asymmetric loss recovery math for 50% drawdown."""
import json
from pathlib import Path

OUT = Path(__file__).parent / "verified_calculations.json"

start = 100.00
loss_pct = 0.50
after_loss = round(start * (1 - loss_pct), 2)
gain_50_result = round(after_loss * 1.50, 2)
still_down_usd = round(start - gain_50_result, 2)
required_recovery_pct = round((loss_pct / (1 - loss_pct)) * 100, 2)
after_recovery = round(after_loss * (1 + required_recovery_pct / 100), 2)

assert after_loss == 50.00
assert gain_50_result == 75.00
assert still_down_usd == 25.00
assert required_recovery_pct == 100.0
assert after_recovery == 100.00

data = {
    "slug": "20-sec-money-part-5",
    "start_usd": start,
    "loss_pct": 50,
    "after_50_loss_usd": after_loss,
    "after_50_gain_usd": gain_50_result,
    "still_down_usd": still_down_usd,
    "required_recovery_gain_pct": required_recovery_pct,
    "after_full_recovery_usd": after_recovery,
    "formula": "G = L / (1 - L)",
    "verified": True,
}
OUT.write_text(json.dumps(data, indent=2) + "\n")
print(f"Verified: $100 -50% -> ${after_loss:.2f}, +50% -> ${gain_50_result:.2f} (still -${still_down_usd:.2f}), need +{required_recovery_pct:.0f}% to hit ${after_recovery:.2f}")
