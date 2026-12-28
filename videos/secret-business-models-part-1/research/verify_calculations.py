#!/usr/bin/env python3
"""Verify Delta Air Lines 2024 Form 10-K & Amex loyalty math using Decimal precision."""
from decimal import Decimal, ROUND_HALF_UP
import json
from pathlib import Path

def r2(val: Decimal) -> str:
    return str(val.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP))

# Delta Air Lines FY2024 Form 10-K (USD millions)
total_revenue = Decimal("61643")
passenger_revenue = Decimal("54342")
total_op_expense = Decimal("55648")
fuel_expense = Decimal("10758")
salaries_expense = Decimal("16161")
operating_income = total_revenue - total_op_expense  # 5995
net_income = Decimal("3457")
amex_remuneration = Decimal("7400")  # $7.4B reported cash remuneration in FY2024
amex_long_term_target = Decimal("10000")  # $10B long-term goal

# Calculated ratios
operating_margin_pct = (operating_income / total_revenue) * Decimal("100")
net_margin_pct = (net_income / total_revenue) * Decimal("100")
fuel_plus_crew = fuel_expense + salaries_expense
fuel_plus_crew_pct_of_rev = (fuel_plus_crew / total_revenue) * Decimal("100")
amex_vs_net_income_multiple = amex_remuneration / net_income
amex_vs_operating_income_multiple = amex_remuneration / operating_income
amex_pct_of_total_rev = (amex_remuneration / total_revenue) * Decimal("100")
amex_per_day_m = amex_remuneration / Decimal("366")  # 2024 was a leap year
net_income_per_day_m = net_income / Decimal("366")

# 2020 loyalty collateral proof points (USD billions)
skymiles_2020_val_b = Decimal("26.0")
delta_2020_mcap_b = Decimal("20.0")
aadvantage_2020_high_b = Decimal("31.5")

result = {
    "source": "Delta Air Lines, Inc. FY2024 Form 10-K (SEC) + 2020 Loyalty Collateral Appraisals",
    "currency": "USD",
    "fy2024_millions": {
        "total_operating_revenue": int(total_revenue),
        "passenger_revenue": int(passenger_revenue),
        "total_operating_expense": int(total_op_expense),
        "aircraft_fuel_and_taxes": int(fuel_expense),
        "salaries_and_related_costs": int(salaries_expense),
        "fuel_plus_crew": int(fuel_plus_crew),
        "operating_income": int(operating_income),
        "net_income": int(net_income),
        "amex_remuneration": int(amex_remuneration),
        "amex_long_term_target": int(amex_long_term_target),
    },
    "ratios": {
        "operating_margin_pct": float(r2(operating_margin_pct)),
        "net_margin_pct": float(r2(net_margin_pct)),
        "fuel_plus_crew_pct_of_revenue": float(r2(fuel_plus_crew_pct_of_rev)),
        "amex_vs_net_income_multiple": float(r2(amex_vs_net_income_multiple)),
        "amex_vs_operating_income_multiple": float(r2(amex_vs_operating_income_multiple)),
        "amex_pct_of_total_revenue": float(r2(amex_pct_of_total_rev)),
        "amex_cash_per_day_millions": float(r2(amex_per_day_m)),
        "net_income_per_day_millions": float(r2(net_income_per_day_m)),
    },
    "loyalty_2020_valuations_billions": {
        "delta_skymiles_approx": float(skymiles_2020_val_b),
        "delta_pandemic_market_cap_approx": float(delta_2020_mcap_b),
        "american_aadvantage_high": float(aadvantage_2020_high_b),
    },
    "caveat": (
        "Amex remuneration ($7.4B) is gross cash inflows paid under the co-brand card agreement "
        "(including mile sales and marketing), not 100% pure net profit. Award flights represent "
        "~10% of revenue miles flown, making incremental fulfillment cost low compared to core flying."
    ),
}

out_path = Path(__file__).parent / "verified_calculations.json"
out_path.write_text(json.dumps(result, indent=2) + "\n")
print(json.dumps(result, indent=2))
