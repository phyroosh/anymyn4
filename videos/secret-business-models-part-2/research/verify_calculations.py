#!/usr/bin/env python3
"""Verify McDonald's FY2024 Form 10-K figures for Secret Business Models Part 2."""
import json
from pathlib import Path

OUT = Path(__file__).parent / "verified_calculations.json"

# Source: McDonald's Corporation FY2024 Form 10-K (year ended Dec 31, 2024)
# Consolidated Statement of Income (in $ millions)
franchised_revenues_m = 15715
franchised_rents_m = 10017
franchised_royalties_m = 5606
franchised_initial_fees_other_m = franchised_revenues_m - franchised_rents_m - franchised_royalties_m

company_operated_sales_m = 9782
other_revenues_m = 423
total_revenues_m = franchised_revenues_m + company_operated_sales_m + other_revenues_m

franchised_occupancy_expenses_m = 2536
franchised_margin_m = franchised_revenues_m - franchised_occupancy_expenses_m

# Company-operated margin from FY2024 10-K (~$1,447M, ~14.8%)
company_operated_margin_m = 1447
total_restaurant_margin_m = franchised_margin_m + company_operated_margin_m

total_restaurants_2024 = 43477
franchised_share_pct = 95.0  # FY2024 10-K states approximately 95% franchised

result = {
    "source": "McDonald's Corporation FY2024 Form 10-K (year ended December 31, 2024)",
    "total_restaurants_worldwide": total_restaurants_2024,
    "franchised_share_pct_reported": franchised_share_pct,
    "revenues_usd_millions": {
        "total_revenues": total_revenues_m,
        "franchised_revenues": franchised_revenues_m,
        "franchised_rents": franchised_rents_m,
        "franchised_royalties": franchised_royalties_m,
        "franchised_initial_fees_other": franchised_initial_fees_other_m,
        "company_operated_sales": company_operated_sales_m,
        "other_revenues": other_revenues_m,
    },
    "ratios": {
        "franchised_share_of_total_rev_pct": round(franchised_revenues_m / total_revenues_m * 100, 1),
        "rent_share_of_franchised_rev_pct": round(franchised_rents_m / franchised_revenues_m * 100, 1),
        "rent_share_of_total_rev_pct": round(franchised_rents_m / total_revenues_m * 100, 1),
        "rent_vs_company_sales_diff_m": franchised_rents_m - company_operated_sales_m,
        "company_operated_share_of_total_rev_pct": round(company_operated_sales_m / total_revenues_m * 100, 1),
    },
    "margins": {
        "franchised_occupancy_expenses_m": franchised_occupancy_expenses_m,
        "franchised_margin_m": franchised_margin_m,
        "franchised_margin_pct": round(franchised_margin_m / franchised_revenues_m * 100, 1),
        "company_operated_margin_m": company_operated_margin_m,
        "company_operated_margin_pct": round(company_operated_margin_m / company_operated_sales_m * 100, 1),
        "total_restaurant_margin_m": total_restaurant_margin_m,
        "franchised_share_of_margin_dollars_pct": round(franchised_margin_m / total_restaurant_margin_m * 100, 1),
    },
    "assertions_passed": (
        total_revenues_m == 25920
        and franchised_rents_m > company_operated_sales_m
        and round(franchised_margin_m / franchised_revenues_m * 100, 1) == 83.9
        and round(franchised_margin_m / total_restaurant_margin_m * 100, 1) == 90.1
    ),
}

OUT.write_text(json.dumps(result, indent=2) + "\n")
print(json.dumps(result, indent=2))
assert result["assertions_passed"], "Financial assertions failed!"
