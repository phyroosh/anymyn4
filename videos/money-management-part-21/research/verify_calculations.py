"""Verify compounding math for Money Management Part 21: 72-Hour Waiting Box."""

import json
from decimal import Decimal, ROUND_HALF_UP, getcontext
from pathlib import Path

getcontext().prec = 50


def fv_ordinary_annuity(payment: Decimal, annual_rate: Decimal, months: int) -> Decimal:
    r = annual_rate / Decimal("12")
    if r == 0:
        return payment * Decimal(months)
    factor = ((Decimal("1") + r) ** months - Decimal("1")) / r
    return payment * factor


def fv_annuity_due(payment: Decimal, annual_rate: Decimal, months: int) -> Decimal:
    r = annual_rate / Decimal("12")
    return fv_ordinary_annuity(payment, annual_rate, months) * (Decimal("1") + r)


def money(value: Decimal) -> str:
    return str(value.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP))


def main() -> None:
    monthly_payment = Decimal("150.00")
    daily_equiv = monthly_payment / Decimal("30")
    annual_rate = Decimal("0.07")
    years = 10
    months = years * 12

    principal = monthly_payment * Decimal(months)
    fv_ord = fv_ordinary_annuity(monthly_payment, annual_rate, months)
    fv_due = fv_annuity_due(monthly_payment, annual_rate, months)
    growth_ord = fv_ord - principal
    growth_due = fv_due - principal

    fv_ord_5y = fv_ordinary_annuity(monthly_payment, annual_rate, 60)
    fv_ord_20y = fv_ordinary_annuity(monthly_payment, annual_rate, 240)
    fv_ord_30y = fv_ordinary_annuity(monthly_payment, annual_rate, 360)

    # Cooling off math
    waiting_hours = 72
    waiting_days = waiting_hours // 24

    payload = {
        "topic": "Impulse Spending & The 72-Hour Cooling-Off Rule",
        "episode": "money-management-part-21",
        "currency": "USD",
        "inputs": {
            "monthly_contribution_usd": float(monthly_payment),
            "daily_equivalent_30d_usd": float(daily_equiv.quantize(Decimal("0.01"))),
            "annual_nominal_rate": float(annual_rate),
            "compounding_frequency": "monthly",
            "years": years,
            "months": months,
            "cooling_off_hours": waiting_hours,
            "cooling_off_days": waiting_days,
        },
        "results": {
            "total_principal_10y_usd": float(principal.quantize(Decimal("0.01"))),
            "ordinary_annuity_fv_10y_usd": float(fv_ord.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)),
            "ordinary_annuity_growth_10y_usd": float(growth_ord.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)),
            "annuity_due_fv_10y_usd": float(fv_due.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)),
            "annuity_due_growth_10y_usd": float(growth_due.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)),
            "rounded_headline_fv_usd": 26000,
            "milestones_ordinary_annuity_usd": {
                "5_years": float(fv_ord_5y.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)),
                "10_years": float(fv_ord.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)),
                "20_years": float(fv_ord_20y.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)),
                "30_years": float(fv_ord_30y.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)),
            },
        },
        "formatted": {
            "daily_equiv": f"${money(daily_equiv)}/day",
            "monthly_payment": f"${money(monthly_payment)}/month",
            "principal_10y": f"${money(principal)}",
            "fv_ordinary_10y": f"${money(fv_ord)}",
            "growth_ordinary_10y": f"${money(growth_ord)}",
            "fv_due_10y": f"${money(fv_due)}",
            "growth_due_10y": f"${money(growth_due)}",
        },
        "assumptions_and_sources": [
            "7% annual return compounded monthly is a commonly cited long-term historical inflation-adjusted US stock market benchmark (approximate S&P 500 real return after inflation; actual returns vary year to year and are not guaranteed).",
            "Monthly compounding uses r = 0.07 / 12 = 0.0058333333... over 120 monthly contributions.",
            "Ordinary annuity assumes deposits at the end of each month; annuity due assumes deposits at the start of each month.",
            "Excludes taxes, trading fees, and market volatility.",
        ],
    }

    out_path = Path(__file__).parent / "verified_calculations.json"
    out_path.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")

    print("=== VERIFIED DECIMAL MATH ===")
    print(f"Daily equiv (30-day mo): ${money(daily_equiv)}/day")
    print(f"Monthly payment:         ${money(monthly_payment)}/mo")
    print(f"Principal (10 yrs):      ${money(principal)}")
    print(f"FV Ordinary (10 yrs):    ${money(fv_ord)}  (Growth: ${money(growth_ord)})")
    print(f"FV Annuity Due (10 yrs): ${money(fv_due)}  (Growth: ${money(growth_due)})")
    print(f"5y / 20y / 30y (Ord):    ${money(fv_ord_5y)} / ${money(fv_ord_20y)} / ${money(fv_ord_30y)}")
    print(f"Saved: {out_path}")


if __name__ == "__main__":
    main()
