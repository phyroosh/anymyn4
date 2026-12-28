#!/usr/bin/env python3
"""Verify illustrative US retail inkjet printer vs. ink-per-gallon math using Decimal."""
from __future__ import annotations

import json
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

ML_PER_US_GALLON = Decimal("3785.41")  # Exact US liquid gallon = 3.785411784 L


def round_money(value: Decimal) -> str:
    return str(value.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP))


def main() -> None:
    printer_price_usd = Decimal("50.00")
    refill_combo_price_usd = Decimal("60.00")
    refill_combo_ml = Decimal("24.0")  # e.g., two 12 mL tanks (black + tri-color)

    single_cartridge_price_usd = Decimal("30.00")
    single_cartridge_ml = Decimal("12.0")

    price_per_ml = single_cartridge_price_usd / single_cartridge_ml
    combo_price_per_ml = refill_combo_price_usd / refill_combo_ml
    price_per_gallon = price_per_ml * ML_PER_US_GALLON
    cartridges_per_gallon = ML_PER_US_GALLON / single_cartridge_ml
    combo_packs_per_gallon = ML_PER_US_GALLON / refill_combo_ml

    # Example lifetime lock-in: 4 combo packs over ~2 years
    refills_example = Decimal("4")
    refills_spend_usd = refill_combo_price_usd * refills_example
    total_2yr_cost_usd = printer_price_usd + refills_spend_usd
    ink_share_of_total_pct = (refills_spend_usd / total_2yr_cost_usd) * Decimal("100")

    # Sanity check against typical gas ($3.50/gal illustrative US average)
    gas_price_per_gal = Decimal("3.50")
    ink_vs_gas_multiple = price_per_gallon / gas_price_per_gal

    result = {
        "episode": "20-sec-business-part-1",
        "title": "Why Printers Are Cheap and Ink Costs Gold",
        "model": "razor-and-blade",
        "currency": "USD",
        "illustrative_disclaimer": (
            "Illustrative US retail benchmark modeled on entry-level inkjet printers "
            "(~$50) and small standard/combo replacement cartridges (~12 mL per $30 "
            "or ~24 mL combo for $60). Actual yields, volumes, and prices vary by brand and retailer."
        ),
        "constants": {
            "ml_per_us_gallon": str(ML_PER_US_GALLON),
        },
        "inputs": {
            "printer_price_usd": round_money(printer_price_usd),
            "refill_combo_price_usd": round_money(refill_combo_price_usd),
            "refill_combo_ml": str(refill_combo_ml),
            "single_cartridge_price_usd": round_money(single_cartridge_price_usd),
            "single_cartridge_ml": str(single_cartridge_ml),
            "gas_price_per_gal_usd": round_money(gas_price_per_gal),
        },
        "computed": {
            "single_price_per_ml_usd": round_money(price_per_ml),
            "combo_price_per_ml_usd": round_money(combo_price_per_ml),
            "price_per_us_gallon_usd": round_money(price_per_gallon),
            "cartridges_per_gallon": str(cartridges_per_gallon.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)),
            "combo_packs_per_gallon": str(combo_packs_per_gallon.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)),
            "four_combo_refills_usd": round_money(refills_spend_usd),
            "total_cost_printer_plus_four_refills_usd": round_money(total_2yr_cost_usd),
            "ink_share_of_total_pct": str(ink_share_of_total_pct.quantize(Decimal("0.1"), rounding=ROUND_HALF_UP)),
            "ink_vs_gas_multiple": str(ink_vs_gas_multiple.quantize(Decimal("0.1"), rounding=ROUND_HALF_UP)),
        },
        "assertions": {
            "rate_matches": price_per_ml == combo_price_per_ml,
            "refill_exceeds_printer": refill_combo_price_usd > printer_price_usd,
            "over_9000_per_gallon": price_per_gallon > Decimal("9000"),
        },
    }

    assert all(result["assertions"].values()), f"Assertion failed: {result['assertions']}"

    out_path = Path(__file__).parent / "verified_calculations.json"
    out_path.write_text(json.dumps(result, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote {out_path}")
    print(f"  Price/mL:       ${result['computed']['single_price_per_ml_usd']}")
    print(f"  Price/gallon:   ${result['computed']['price_per_us_gallon_usd']}")
    print(f"  Packs/gallon:   {result['computed']['combo_packs_per_gallon']}")
    print(f"  Ink vs gas:     {result['computed']['ink_vs_gas_multiple']}x")


if __name__ == "__main__":
    main()
