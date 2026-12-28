#!/usr/bin/env python3
"""Verify neighborhood road jar pooling illustration math."""
import json
from pathlib import Path

OUT = Path(__file__).parent / "verified_calculations.json"

neighbors = 100
paycheck_usd = 1000.00
tax_slice_pct = 0.20  # Illustrative 20% effective pooled slice
per_person_slice = round(paycheck_usd * tax_slice_pct, 2)
shared_jar_total = round(neighbors * per_person_slice, 2)

# Illustrative shared local project cost (e.g., resurfacing a street segment)
road_project_cost = 20000.00
coverage_ratio = round(shared_jar_total / road_project_cost, 2)

data = {
    "slug": "learn-money-part-10",
    "neighbors": neighbors,
    "paycheck_usd": paycheck_usd,
    "illustrative_tax_slice_pct": tax_slice_pct * 100,
    "per_person_contribution_usd": per_person_slice,
    "shared_jar_total_usd": shared_jar_total,
    "road_project_cost_usd": road_project_cost,
    "coverage_ratio": coverage_ratio,
    "verified": True,
}
OUT.write_text(json.dumps(data, indent=2) + "\n")
print(f"Verified: {neighbors} neighbors × ${per_person_slice:.2f} = ${shared_jar_total:.2f} shared road jar (covers {coverage_ratio}× project)")
