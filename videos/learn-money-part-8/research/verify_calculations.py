#!/usr/bin/env python3
"""Verify inflation & purchasing power calculations using US BLS CPI-U annual averages."""
from __future__ import annotations

import json
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

OUT_DIR = Path("/home/phyroosh/anymyn4/videos/learn-money-part-8/research")
OUT_DIR.mkdir(parents=True, exist_ok=True)

# Official US BLS CPI-U Annual Averages (U.S. City Average, All Items, 1982-84=100)
CPI_1999 = Decimal("166.6")
CPI_2000 = Decimal("172.2")
CPI_2024 = Decimal("313.689")
CPI_2025 = Decimal("321.943")

def q2(x: Decimal) -> str:
    return str(x.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP))

# 25-year window: 2000 -> 2025
price_ratio_2000_2025 = CPI_2025 / CPI_2000
purchasing_power_2000_2025 = CPI_2000 / CPI_2025
power_loss_pct_2000_2025 = (Decimal("1") - purchasing_power_2000_2025) * Decimal("100")
cagr_2000_2025 = (float(price_ratio_2000_2025) ** (1.0 / 25.0) - 1.0) * 100.0

# 26-year cross-check: 1999 -> 2025
purchasing_power_1999_2025 = CPI_1999 / CPI_2025
price_ratio_1999_2025 = CPI_2025 / CPI_1999

# Rule-of-thumb 3% annual inflation over 25 years
ratio_3pct_25y = (Decimal("1.03")) ** 25
power_3pct_25y = Decimal("1") / ratio_3pct_25y

# Decade-by-decade check using 2.53% CAGR
step_years = [0, 5, 10, 15, 20, 25]
compounding_curve = []
for y in step_years:
    factor = (1.0 + cagr_2000_2025 / 100.0) ** y
    compounding_curve.append({
        "year": 2000 + y,
        "yearsElapsed": y,
        "priceOfOldDollar": round(factor, 2),
        "realValueOfDollar": round(1.0 / factor, 2),
    })

# Movie-snack basket analogy (scaled from $1.00 in 2000)
# Exact ratio: $1.00 in 2000 buys $0.5349 of the same snack basket in 2025
snack_basket_2000_oz = Decimal("100")  # indexed to 100%
snack_basket_2025_pct = (purchasing_power_2000_2025 * Decimal("100")).quantize(Decimal("0.1"), rounding=ROUND_HALF_UP)

result = {
    "source": "US Bureau of Labor Statistics (BLS) CPI-U Annual Averages (1982-84=100)",
    "cpi": {
        "1999": str(CPI_1999),
        "2000": str(CPI_2000),
        "2024": str(CPI_2024),
        "2025": str(CPI_2025),
    },
    "window_2000_to_2025": {
        "years": 25,
        "priceMultiplier": q2(price_ratio_2000_2025),
        "priceOf2000OneDollarBasketIn2025": f"${q2(price_ratio_2000_2025)}",
        "purchasingPowerOfIdleDollar": f"${q2(purchasing_power_2000_2025)}",
        "purchasingPowerCents": int((purchasing_power_2000_2025 * 100).quantize(Decimal("1"), rounding=ROUND_HALF_UP)),
        "powerLossPercent": q2(power_loss_pct_2000_2025),
        "impliedAnnualInflationPct": round(cagr_2000_2025, 2),
        "snackBasketRemainingPct": str(snack_basket_2025_pct),
    },
    "crossCheck_1999_to_2025": {
        "years": 26,
        "priceMultiplier": q2(price_ratio_1999_2025),
        "purchasingPowerOfIdleDollar": f"${q2(purchasing_power_1999_2025)}",
    },
    "ruleOfThumb_3pct_25y": {
        "priceMultiplier": q2(ratio_3pct_25y),
        "purchasingPower": f"${q2(power_3pct_25y)}",
    },
    "compoundingCurve": compounding_curve,
}

out_path = OUT_DIR / "verified_calculations.json"
out_path.write_text(json.dumps(result, indent=2) + "\n")
print(json.dumps(result, indent=2))
