#!/usr/bin/env python3
"""Verify Venus orbital and rotational period math using Python Decimal.

Primary source: NASA NSSDC Planetary Fact Sheet (Venus)
https://nssdc.gsfc.nasa.gov/planetary/factsheet/venusfact.html
"""
from __future__ import annotations

import json
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

OUT_PATH = Path(__file__).resolve().parent / "verified_calculations.json"

def main() -> None:
    # NASA Planetary Fact Sheet values (Earth days = 24h)
    sidereal_rotation_signed = Decimal("-243.025")  # negative = retrograde (backwards)
    sidereal_rotation_abs = abs(sidereal_rotation_signed)
    orbital_period = Decimal("224.701")

    diff_exact = sidereal_rotation_abs - orbital_period
    diff_rounded = diff_exact.quantize(Decimal("1"), rounding=ROUND_HALF_UP)

    # Synodic (solar) day: 1 / T_solar = 1 / T_orbit - 1 / T_rot_signed
    inv_solar = (Decimal("1") / orbital_period) - (Decimal("1") / sidereal_rotation_signed)
    solar_day_exact = (Decimal("1") / inv_solar).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
    solar_day_nasa = Decimal("116.75")

    spin_to_year_ratio = (sidereal_rotation_abs / orbital_period).quantize(Decimal("0.001"), rounding=ROUND_HALF_UP)
    # Fraction of a full spin completed when 1 year (224.701 d) ends
    spin_pct_at_birthday = ((orbital_period / sidereal_rotation_abs) * Decimal("100")).quantize(
        Decimal("0.1"), rounding=ROUND_HALF_UP
    )
    spin_deg_at_birthday = ((orbital_period / sidereal_rotation_abs) * Decimal("360")).quantize(
        Decimal("0.1"), rounding=ROUND_HALF_UP
    )
    remaining_deg = (Decimal("360") - spin_deg_at_birthday).quantize(Decimal("0.1"), rounding=ROUND_HALF_UP)

    payload = {
        "source": "NASA NSSDC Planetary Fact Sheet - Venus",
        "source_url": "https://nssdc.gsfc.nasa.gov/planetary/factsheet/venusfact.html",
        "venus_sidereal_rotation_days_signed": float(sidereal_rotation_signed),
        "venus_sidereal_rotation_days": float(sidereal_rotation_abs),
        "venus_sidereal_rotation_rounded": int(sidereal_rotation_abs.quantize(Decimal("1"), rounding=ROUND_HALF_UP)),
        "venus_orbital_period_days": float(orbital_period),
        "venus_orbital_period_rounded": int(orbital_period.quantize(Decimal("1"), rounding=ROUND_HALF_UP)),
        "difference_days_exact": float(diff_exact.quantize(Decimal("0.001"), rounding=ROUND_HALF_UP)),
        "difference_days_rounded": int(diff_rounded),
        "venus_solar_day_days_computed": float(solar_day_exact),
        "venus_solar_day_days_nasa": float(solar_day_nasa),
        "spin_to_year_ratio": float(spin_to_year_ratio),
        "spin_percent_complete_at_one_year": float(spin_pct_at_birthday),
        "spin_degrees_complete_at_one_year": float(spin_deg_at_birthday),
        "spin_degrees_remaining_at_one_year": float(remaining_deg),
        "retrograde_spin": True,
        "earth_comparison": {
            "earth_rotation_hours": 23.934,
            "earth_orbital_period_days": 365.256,
        },
        "checks": {
            "spin_longer_than_year": bool(sidereal_rotation_abs > orbital_period),
            "difference_is_18_days_rounded": bool(diff_rounded == Decimal("18")),
            "solar_day_matches_nasa_within_0_1": bool(abs(solar_day_exact - solar_day_nasa) < Decimal("0.1")),
        },
    }

    assert all(payload["checks"].values()), f"Verification check failed: {payload['checks']}"
    OUT_PATH.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")
    print(f"Verified and wrote {OUT_PATH}")
    print(f"  1 spin = {sidereal_rotation_abs} d (retrograde) | 1 year = {orbital_period} d")
    print(f"  Diff = +{diff_exact:.3f} d (rounded: +{diff_rounded} d)")
    print(f"  At 1 year: {spin_pct_at_birthday}% of a spin ({spin_deg_at_birthday}°, {remaining_deg}° remaining)")
    print(f"  Solar day (sunrise-to-sunrise): {solar_day_exact} d (NASA: {solar_day_nasa} d)")


if __name__ == "__main__":
    main()
