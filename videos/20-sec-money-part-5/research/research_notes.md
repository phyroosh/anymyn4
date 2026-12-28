# Research Notes — Why a 50% Loss Needs a 100% Gain to Break Even
**Slug:** `20-sec-money-part-5` | **Series:** `20-sec-money` (Part 5)

## Key Verified Math (Asymmetric Loss Recovery)
- Formula for required recovery gain after a percentage loss $L \in (0, 1)$:
  $$G = \frac{L}{1 - L}$$
- For a **50% loss** ($L = 0.50$):
  - Start: **$100.00**
  - After −50%: **$50.00**
  - After +50% on $50.00: $50.00 \times 1.50 = **$75.00** (still down $25.00 / −25% from start)
  - Required gain to recover to $100.00: $(100 - 50) / 50 = 1.00 = **$100%**
- Why it happens: percentage losses apply to a **larger starting base**, while percentage gains apply to the **shrunken remaining base**.

## Sources
- Standard financial mathematics — drawdown recovery asymmetry ($G = L / (1 - L)$)
