#!/usr/bin/env python3
"""Verify exact compound-interest doubling math vs Rule of 72 for 20-Sec Money Part 6."""
from __future__ import annotations

import json
import math
from decimal import Decimal, getcontext
from pathlib import Path

getcontext().prec = 50


def main() -> None:
    rates = [2, 6, 8, 12]
    table = []
    for r_pct in rates:
        r = r_pct / 100.0
        rule72 = 72.0 / r_pct
        exact = math.log(2.0) / math.log(1.0 + r)
        # Verify $1,000 balance after rule72 years
        bal_rule72 = float(Decimal("1000") * ((Decimal("1") + Decimal(str(r))) ** int(round(rule72))))
        table.append({
            "annualRatePct": r_pct,
            "ruleOf72Years": round(rule72, 2),
            "exactDoublingYears": round(exact, 2),
            "errorYears": round(rule72 - exact, 2),
            "thousandAtRule72IntYearsUsd": round(bal_rule72, 2),
        })

    # Verify $1,000 at 8% for 9 years -> $1,999.00
    assert abs(table[2]["thousandAtRule72IntYearsUsd"] - 1999.00) < 0.01

    out = {
        "episode": "20-sec-money-part-6",
        "title": "The 3-Second Math Trick That Doubles Money",
        "currency": "USD",
        "startingExampleUsd": 1000,
        "comparisons": table,
        "mathVerification": "PASS",
    }
    out_path = Path(__file__).parent / "verified_calculations.json"
    out_path.write_text(json.dumps(out, indent=2) + "\n")
    print(json.dumps(out, indent=2))


if __name__ == "__main__":
    main()
