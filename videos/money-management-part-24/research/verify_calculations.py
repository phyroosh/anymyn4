#!/usr/bin/env python3
"""
Exact Python Decimal verification for Money Management Part 24:
"The Two-Account Trick That Stops Overspending"

Models a realistic US take-home paycheck example comparing:
  A) Single-pot checking account (bills + fun money mixed)
  B) Two-account cashflow firewall (Locked Bill Box vs. Weekly Snack Wallet)
"""
from __future__ import annotations

import json
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

OUT_PATH = Path("/home/phyroosh/anymyn4/videos/money-management-part-24/research/verified_calculations.json")


def money(val: Decimal) -> str:
    return f"{val.quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)}"


def main() -> None:
    biweekly_paycheck = Decimal("1600.00")
    paychecks_per_month_baseline = Decimal("2")
    monthly_take_home = biweekly_paycheck * paychecks_per_month_baseline  # $3,200.00

    # Monthly allocation baseline
    fixed_bills_monthly = Decimal("2000.00")   # Rent, utilities, phone, transit/insurance
    savings_monthly = Decimal("400.00")        # Automated savings transfer
    fun_allowance_monthly = Decimal("800.00")  # $200.00/week x 4 weeks
    fun_allowance_weekly = fun_allowance_monthly / Decimal("4")

    assert fixed_bills_monthly + savings_monthly + fun_allowance_monthly == monthly_take_home

    # Per-paycheck splits (2 paychecks/mo budgeting baseline)
    fixed_bills_per_paycheck = fixed_bills_monthly / paychecks_per_month_baseline
    savings_per_paycheck = savings_monthly / paychecks_per_month_baseline
    fun_per_paycheck = fun_allowance_monthly / paychecks_per_month_baseline

    # Scenario A: Single-Pot Checking Account
    # Consumer overspends fun/variable category by $450.00 over the month
    # (about $15/day extra across takeout, rides, coffee, impulse buys)
    overspend_amount = Decimal("450.00")
    single_pot_fun_spent = fun_allowance_monthly + overspend_amount  # $1,250.00
    # After automated savings ($400) and variable spending ($1,250):
    single_pot_remaining_for_bills = monthly_take_home - savings_monthly - single_pot_fun_spent
    single_pot_bill_shortfall = fixed_bills_monthly - single_pot_remaining_for_bills
    legacy_overdraft_fee = Decimal("35.00")
    single_pot_after_overdraft_fee = single_pot_bill_shortfall + legacy_overdraft_fee

    # Scenario B: Two-Account Cashflow Firewall
    # Account 1: Locked Bill Box receives paycheck, keeps bills + routes savings
    bill_box_balance_before_bills = monthly_take_home - savings_monthly - fun_allowance_monthly
    # Account 2: Snack Wallet receives $200/wk ($800/mo total); card stops at $0
    attempted_fun_spend = single_pot_fun_spent
    actual_fun_spend = min(attempted_fun_spend, fun_allowance_monthly)
    blocked_overspend = attempted_fun_spend - actual_fun_spend
    snack_wallet_end_balance = fun_allowance_monthly - actual_fun_spend
    bill_box_shortfall = fixed_bills_monthly - bill_box_balance_before_bills
    bill_box_protected_pct = (bill_box_balance_before_bills / fixed_bills_monthly) * Decimal("100")

    payload = {
        "episode": "money-management-part-24",
        "currency": "USD",
        "assumptions": {
            "biweekly_paycheck": money(biweekly_paycheck),
            "paychecks_per_month_baseline": int(paychecks_per_month_baseline),
            "monthly_take_home": money(monthly_take_home),
            "fixed_bills_monthly": money(fixed_bills_monthly),
            "savings_monthly": money(savings_monthly),
            "fun_allowance_monthly": money(fun_allowance_monthly),
            "fun_allowance_weekly": money(fun_allowance_weekly),
            "per_paycheck_split": {
                "bills": money(fixed_bills_per_paycheck),
                "savings": money(savings_per_paycheck),
                "fun": money(fun_per_paycheck),
            },
            "note": "Uses 2 biweekly paychecks ($3,200/mo) as a standard monthly budgeting baseline; in 26-paycheck years, two months include a 3rd paycheck.",
        },
        "scenario_a_single_pot": {
            "starting_balance": money(monthly_take_home),
            "savings_transferred": money(savings_monthly),
            "overspend_amount": money(overspend_amount),
            "total_fun_spent": money(single_pot_fun_spent),
            "remaining_for_bills": money(single_pot_remaining_for_bills),
            "bill_shortfall": money(single_pot_bill_shortfall),
            "example_legacy_overdraft_fee": money(legacy_overdraft_fee),
            "total_gap_with_fee": money(single_pot_after_overdraft_fee),
        },
        "scenario_b_two_account_firewall": {
            "account_1_bill_box_funded": money(bill_box_balance_before_bills),
            "account_1_bills_due": money(fixed_bills_monthly),
            "account_1_shortfall": money(bill_box_shortfall),
            "account_1_protected_percent": money(bill_box_protected_pct),
            "account_2_snack_wallet_funded": money(fun_allowance_monthly),
            "account_2_weekly_transfer": money(fun_allowance_weekly),
            "attempted_fun_spend": money(attempted_fun_spend),
            "actual_fun_spend": money(actual_fun_spend),
            "blocked_overspend": money(blocked_overspend),
            "account_2_end_balance": money(snack_wallet_end_balance),
            "overdraft_fee_triggered": "0.00",
        },
        "sources": [
            {
                "name": "Federal Reserve SHED 2024 (published May 2025)",
                "fact": "63% of U.S. adults would cover a $400 emergency expense using cash or its equivalent; 37% would not (13% could not pay it by any means).",
            },
            {
                "name": "Consumer Financial Protection Bureau (CFPB)",
                "fact": "Traditional legacy bank overdraft fee benchmark has historically hovered around $35 per transaction, though some banks have reduced or eliminated fees.",
            },
        ],
        "spoken_eli10_numbers": [
            "$1,600 (every two weeks)",
            "$200 (weekly fun card transfer)",
            "$0 (automatic hard stop)",
        ],
    }

    OUT_PATH.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")
    print(f"Verified calculations saved to {OUT_PATH}")
    print(json.dumps(payload["scenario_a_single_pot"], indent=2))
    print(json.dumps(payload["scenario_b_two_account_firewall"], indent=2))


if __name__ == "__main__":
    main()
