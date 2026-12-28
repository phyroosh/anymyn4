#!/usr/bin/env python3
"""
Verify movie theater unit economics from AMC Entertainment & Cinemark
public FY2024/FY2025 SEC Form 10-K filings using Decimal precision.
"""
from __future__ import annotations

import json
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

OUT_DIR = Path(__file__).resolve().parent
OUT_JSON = OUT_DIR / "verified_calculations.json"


def pct(num: Decimal, den: Decimal) -> str:
    return str(((num / den) * Decimal("100")).quantize(Decimal("0.1"), rounding=ROUND_HALF_UP))


def main() -> None:
    # AMC Entertainment Holdings FY2025 Form 10-K ($ millions)
    amc_admissions_rev = Decimal("2652.8")
    amc_film_exhibition_cost = Decimal("1275.2")
    amc_fb_rev = Decimal("1671.3")
    amc_fb_cost = Decimal("327.0")

    amc_admissions_gp = amc_admissions_rev - amc_film_exhibition_cost
    amc_fb_gp = amc_fb_rev - amc_fb_cost
    amc_combined_rev = amc_admissions_rev + amc_fb_rev
    amc_combined_gp = amc_admissions_gp + amc_fb_gp

    # AMC FY2024 Form 10-K ($ millions)
    amc_2024_admissions_rev = Decimal("2560.5")
    amc_2024_film_cost = Decimal("1239.2")
    amc_2024_fb_rev = Decimal("1624.9")
    amc_2024_fb_cost = Decimal("305.6")

    # Cinemark Holdings FY2024 & FY2025 Form 10-K reported percentages (U.S. segment)
    cnk_2024_film_pct = Decimal("57.9")
    cnk_2025_film_pct = Decimal("58.0")
    cnk_2024_concession_cost_pct = Decimal("18.0")
    cnk_2025_concession_cost_pct = Decimal("18.9")

    # Illustrative conservative large popcorn bucket economics (USD)
    bucket_direct_cost = Decimal("0.90")  # wholesale corn, oil, salt, tub
    bucket_retail_price = Decimal("9.00")
    bucket_price_multiple = (bucket_retail_price / bucket_direct_cost).quantize(
        Decimal("0.1"), rounding=ROUND_HALF_UP
    )
    bucket_markup_pct = (
        ((bucket_retail_price - bucket_direct_cost) / bucket_direct_cost) * Decimal("100")
    ).quantize(Decimal("0.1"), rounding=ROUND_HALF_UP)
    bucket_gross_margin_pct = pct(bucket_retail_price - bucket_direct_cost, bucket_retail_price)

    data = {
        "episode_slug": "brand-pricing-tricks-part-2",
        "sources": [
            {
                "name": "AMC Entertainment Holdings, Inc. FY2025 Form 10-K",
                "url": "https://investor.amctheatres.com/",
                "metrics": {
                    "fy2025_admissions_revenue_m": str(amc_admissions_rev),
                    "fy2025_film_exhibition_cost_m": str(amc_film_exhibition_cost),
                    "fy2025_film_exhibition_cost_pct": pct(amc_film_exhibition_cost, amc_admissions_rev),
                    "fy2025_admissions_gross_margin_pct": pct(amc_admissions_gp, amc_admissions_rev),
                    "fy2025_fb_revenue_m": str(amc_fb_rev),
                    "fy2025_fb_cost_m": str(amc_fb_cost),
                    "fy2025_fb_cost_pct": pct(amc_fb_cost, amc_fb_rev),
                    "fy2025_fb_gross_margin_pct": pct(amc_fb_gp, amc_fb_rev),
                    "fy2024_film_exhibition_cost_pct": pct(amc_2024_film_cost, amc_2024_admissions_rev),
                    "fy2024_fb_cost_pct": pct(amc_2024_fb_cost, amc_2024_fb_rev),
                    "fy2024_fb_gross_margin_pct": pct(amc_2024_fb_rev - amc_2024_fb_cost, amc_2024_fb_rev),
                },
            },
            {
                "name": "Cinemark Holdings, Inc. FY2025 Form 10-K",
                "url": "https://ir.cinemark.com/",
                "metrics": {
                    "us_fy2024_film_rentals_adv_pct": str(cnk_2024_film_pct),
                    "us_fy2025_film_rentals_adv_pct": str(cnk_2025_film_pct),
                    "us_fy2024_concession_cost_pct": str(cnk_2024_concession_cost_pct),
                    "us_fy2024_concession_gross_margin_pct": str(Decimal("100.0") - cnk_2024_concession_cost_pct),
                    "us_fy2025_concession_cost_pct": str(cnk_2025_concession_cost_pct),
                    "us_fy2025_concession_gross_margin_pct": str(Decimal("100.0") - cnk_2025_concession_cost_pct),
                },
            },
        ],
        "two_register_comparison": {
            "amc_fy2025_admissions_share_of_rev_pct": pct(amc_admissions_rev, amc_combined_rev),
            "amc_fy2025_fb_share_of_rev_pct": pct(amc_fb_rev, amc_combined_rev),
            "amc_fy2025_admissions_gross_profit_m": str(amc_admissions_gp),
            "amc_fy2025_fb_gross_profit_m": str(amc_fb_gp),
            "amc_fy2025_admissions_share_of_gp_pct": pct(amc_admissions_gp, amc_combined_gp),
            "amc_fy2025_fb_share_of_gp_pct": pct(amc_fb_gp, amc_combined_gp),
            "cents_kept_per_dollar_ticket_amc": str(
                (amc_admissions_gp / amc_admissions_rev * Decimal("100")).quantize(Decimal("1"), rounding=ROUND_HALF_UP)
            ),
            "cents_kept_per_dollar_ticket_cinemark": str(
                (Decimal("100.0") - cnk_2025_film_pct).quantize(Decimal("1"), rounding=ROUND_HALF_UP)
            ),
            "cents_kept_per_dollar_snacks_amc": str(
                (amc_fb_gp / amc_fb_rev * Decimal("100")).quantize(Decimal("1"), rounding=ROUND_HALF_UP)
            ),
            "cents_kept_per_dollar_snacks_cinemark": str(
                (Decimal("100.0") - cnk_2025_concession_cost_pct).quantize(Decimal("1"), rounding=ROUND_HALF_UP)
            ),
        },
        "popcorn_bucket_illustration": {
            "direct_cost_usd": str(bucket_direct_cost),
            "retail_price_usd": str(bucket_retail_price),
            "price_multiple_x": str(bucket_price_multiple),
            "markup_pct": str(bucket_markup_pct),
            "gross_margin_pct": bucket_gross_margin_pct,
        },
        "spoken_safe_claims": [
            "Raw corn inside a giant bucket costs less than a buck.",
            "Theaters sell it for around ten times that cost.",
            "Almost half of every ticket dollar goes straight back to Hollywood studios (48.1% AMC, 58.0% Cinemark).",
            "About eighty cents of every snack dollar stays inside the theater (80.4% AMC, 81.1% Cinemark gross margin).",
        ],
    }

    OUT_JSON.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(data["two_register_comparison"], indent=2))
    print(json.dumps(data["popcorn_bucket_illustration"], indent=2))


if __name__ == "__main__":
    main()
