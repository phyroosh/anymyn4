#!/usr/bin/env python3
"""Verify exact Door-in-the-Face compliance ratios from Cialdini et al. (1975) Exp 1."""
from decimal import Decimal, ROUND_HALF_UP
import json
from pathlib import Path

OUT_PATH = Path(__file__).parent / "verified_calculations.json"

def main() -> None:
    # Cialdini, Vincent, Lewis, Catalan, Wheeler, & Darby (1975),
    # Journal of Personality and Social Psychology, 31(2), 206-215, Experiment 1.
    # Direct small-request control: 2-hour trip to the zoo with juvenile delinquents
    control_yes = Decimal("4")
    control_total = Decimal("24")
    control_pct_exact = (control_yes / control_total) * Decimal("100")
    control_pct_reported = Decimal("16.7")
    control_pct_display = Decimal("17")

    # Door-in-the-Face (reciprocal concessions): 2 hrs/week for 2 years -> refused -> 2-hr zoo trip
    ditf_yes = Decimal("12")
    ditf_total = Decimal("24")
    ditf_pct_exact = (ditf_yes / ditf_total) * Decimal("100")
    ditf_pct_display = Decimal("50")

    ratio_exact = ditf_pct_exact / control_pct_exact
    ratio_from_reported = (ditf_pct_exact / control_pct_reported).quantize(
        Decimal("0.01"), rounding=ROUND_HALF_UP
    )
    ratio_from_display = (ditf_pct_display / control_pct_display).quantize(
        Decimal("0.01"), rounding=ROUND_HALF_UP
    )
    lift_pct_points = (ditf_pct_exact - control_pct_reported).quantize(
        Decimal("0.1"), rounding=ROUND_HALF_UP
    )

    payload = {
        "topic": "Door-in-the-Face Technique",
        "primary_source": (
            "Cialdini, R. B., Vincent, J. E., Lewis, S. K., Catalan, J., "
            "Wheeler, D., & Darby, B. L. (1975). Reciprocal concessions procedure "
            "for inducing compliance: The door-in-the-face technique. Journal of "
            "Personality and Social Psychology, 31(2), 206-215. Experiment 1."
        ),
        "control_condition": {
            "description": "Direct ask: one 2-hour trip to the zoo",
            "agreed": int(control_yes),
            "total": int(control_total),
            "exact_percent": str(control_pct_exact.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)),
            "reported_percent": str(control_pct_reported),
            "rounded_display_percent": int(control_pct_display),
        },
        "door_in_the_face_condition": {
            "description": "Giant ask (2 hours/week for 2 years) -> polite refusal -> step-down 2-hour zoo trip",
            "agreed": int(ditf_yes),
            "total": int(ditf_total),
            "exact_percent": str(ditf_pct_exact.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)),
            "rounded_display_percent": int(ditf_pct_display),
        },
        "comparison": {
            "exact_ratio": str(ratio_exact.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)),
            "ratio_from_16_7_pct": str(ratio_from_reported),
            "ratio_from_17_pct": str(ratio_from_display),
            "summary_multiplier": "3x",
            "absolute_lift_percentage_points": str(lift_pct_points),
        },
    }

    OUT_PATH.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(payload, indent=2))

if __name__ == "__main__":
    main()
