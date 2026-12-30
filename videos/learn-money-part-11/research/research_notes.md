# Research Notes — Learn Money Part 11
**Title:** How One Number Measures a Whole Country

## Core Verified Numbers (USD, Decimal)
Source: `verified_calculations.json`.
- Toy-Town Yearly Receipt (counted in GDP):
  - 100 fresh lemonade cups × `$2` = **`$200`**
  - 20 haircuts × `$15` = **`$300`**
  - 5 brand-new bikes × `$100` = **`$500`**
  - **Total Toy-Town GDP = `$1,000`**
- Excluded Transactions (`$0` added):
  - Lemons and sugar bought by stand (`$40`) — intermediate ingredient (already inside the `$2` cup)
  - Used bike resold by neighbor (`$60`) — secondhand resale (already counted when new)
  - Naive double-counted total would be **`$1,100`** (`$100` error)
- Real U.S. Context:
  - 2024 U.S. nominal GDP: **`$29.38 trillion`** (BEA / FRED, NIPA Table 1.1.5)
  - 2025 U.S. nominal GDP: **`$30.86 trillion`** (BEA / FRED, NIPA Table 1.1.5)
  - Script phrasing: "nearly thirty trillion dollars"

## Primary US Sources
- U.S. Bureau of Economic Analysis (BEA) — Gross Domestic Product (GDP)
- Federal Reserve Economic Data (FRED), St. Louis Fed — Nominal GDP (Series `GDP`)

## ELI10 Toy-First Translation Table
| Finance Term | Toy-First Everyday Phrase |
| :--- | :--- |
| Gross Domestic Product (GDP) | "One giant yearly receipt for a whole town" |
| Final goods and services | "Brand-new finished things you buy" |
| Intermediate goods | "Lemons and sugar already inside the cup" |
| Secondhand resale | "A used bike sold twice" |
