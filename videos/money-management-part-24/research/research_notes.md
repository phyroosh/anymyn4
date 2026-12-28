# Research Notes — Money Management Part 24
## "The Two-Account Trick That Stops Overspending"

### Core Mechanism
A **two-checking-account cashflow firewall** physically separates fixed obligations (rent, utilities, phone, transit/insurance) from variable discretionary spending (coffee, takeout, dining, treats). Instead of relying on daily mental math or willpower inside one shared balance, every paycheck splits automatically:
- **Account 1 — Locked Bill Box:** Receives direct deposit. Fixed bills stay locked inside. The debit card stays in a drawer (or is never linked to shopping apps).
- **Account 2 — Snack Wallet:** Receives a fixed automated weekly transfer (e.g., `$200/week`). No overdraft linkage. When the balance hits `$0`, spending stops cleanly before rent money is ever touched.

### Distinct From Prior Series Episodes
- Not Pay-Yourself-First (Part 1) — focuses on checking-account separation for *bills vs. fun money*, not savings rate ordering.
- Not 3-Bucket Split (Part 2) — focuses on the *physical card firewall and $0 hard stop* preventing rent raids.
- Not BNPL (Part 13), Subscriptions (Part 14), Store Cards (Part 22), or 72-Hour Rule (Part 23).

### Verified U.S. Consumer Context (Conservative Framing)
1. **Federal Reserve 2024 SHED** (published May 2025): 63% of U.S. adults say they would cover a hypothetical `$400` emergency expense using cash or its equivalent; **37%** would use another method (borrowing, carrying a credit balance, selling something) or could not cover it at all (13% could not pay by any means).
2. **CFPB Overdraft Fee Context:** Traditional large U.S. banks historically used a `$35` overdraft fee benchmark per transaction (though broader averages vary and some banks reduced/eliminated fees).

*Note: Spoken script uses NO study names or jargon—only relatable math and everyday mechanics.*

### Verified Model (`verify_calculations.py`, Python `Decimal`)
Baseline: `$1,600.00` biweekly take-home (`$3,200.00/mo` across 2 paychecks) -> `$2,000.00` fixed bills, `$400.00` savings, `$800.00` fun money (`$200.00/wk`).
- **Single-Pot Failure:** Overspending fun money by `$450.00` (`$1,250.00` total) leaves only **`$1,550.00`** for `$2,000.00` in bills -> **`$450.00` rent/bill shortfall** (plus a potential `$35.00` legacy overdraft fee = `$485.00` gap).
- **Two-Account Firewall:** Fun card stops cleanly at **`$0.00`** after `$800.00`. The `$450.00` overspend is blocked. Bill Box stays **100% protected (`$2,000.00` intact, `$0.00` shortfall)**.

### ELI10 Translation Table (3-Number Diet)
| Concept | Technical Term | ELI10 Spoken Phrase |
| :--- | :--- | :--- |
| Primary Checking (Fixed) | Obligation-dedicated DDA | "locked bill box" |
| Secondary Checking (Variable) | Discretionary spending account | "snack wallet" |
| Auto-Transfer Schedule | Recurring ACH allocation | "two hundred bucks on auto-pilot" |
| Overdraft Opt-Out | Hard balance floor | "hits zero, it just stops" |
| **3 Spoken Numbers** | `$1,600` (biweekly) · `$200` (weekly) · `$0` (hard stop) | Keeps math effortless in 55 seconds |
