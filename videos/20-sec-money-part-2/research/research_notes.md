# Research Notes — 20-Sec Money Part 2: Stock Splits (10-for-1)

## Primary Sources (US)
- **U.S. SEC Investor.gov — Stock Splits:** Explains that in a forward stock split, a company increases the number of its outstanding shares while proportionally dividing the share price. Total market capitalization and each shareholder's proportional ownership remain unchanged.
- **Nvidia (NVDA) 10-for-1 Stock Split (June 2024):** One of the most famous recent 10-for-1 splits; shareholders received 9 additional shares for every 1 share held, bringing each share to one-tenth of its prior price.
- **Chipotle (CMG) 50-for-1 Stock Split (June 2024):** One of the largest splits in NYSE history, aimed at making individual shares more accessible to employees and retail buyers.
- **Apple (AAPL) 4-for-1 Stock Split (August 2020):** Classic example of a high-priced tech stock splitting to keep individual share prices approachable.

## Verified Math Summary (`verify_calculations.py`)
- **Pre-split:** `1` share × `$1,000.00` = **`$1,000.00`**
- **Split Ratio:** **`10-for-1`**
- **Post-split:** `10` shares × `$100.00` = **`$1,000.00`**
- **Per-share price drop:** **`-90.00%`**
- **Total value change:** **`$0.00` (`0.00%`)**
- **Company ownership invariant:** `0.0001%` before == `0.0001%` after (for 1M → 10M total shares)

## ELI10 Translation Table (Toy-First / Label-Last)

| Verified Fact | Kid-World Toy / Mini-Character | Plain Spoken Line |
| :--- | :--- | :--- |
| Per-share price drops 90% in a 10-for-1 split | Waking up to a `$1,000` stock sticker suddenly reading `$100` | "Wake up tomorrow and your thousand-dollar stock says one hundred bucks. Did you just lose ninety percent?" |
| Total shareholder value does not change (`$1,000` == `$1,000`) | Zero pennies missing | "Nope! Not a single penny." |
| 1 share = whole company slice | One giant `$1,000` pizza | "Picture one giant pizza worth a thousand bucks. That's one share." |
| 10-for-1 split divides 1 share into 10 equal shares | Slicing the pizza into 10 equal pieces | "Overnight, the shop slices it into ten equal pieces. Now each slice costs a hundred bucks." |
| Market cap & ownership stay identical | Same cheese, same box, same total | "Same cheese. Same box. Same total." |
| Companies split so more buyers can afford a whole share | Buying 1 slice instead of the whole pie | "Why do it? Because way more people can afford one slice than the whole pie." |
| Label-last term reveal ("stock split") | Final takeaway stamp | "That's a stock split. It changes the slice size, never the pizza. Ten shares at a hundred still equal one at a thousand." |

## 3-Number Diet
1. `$1,000` (one share / whole pizza)
2. `$100` (new share price / one slice)
3. `10` (slices / shares — plus `90%` hook shock number)
