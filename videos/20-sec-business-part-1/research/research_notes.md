# Research Notes — 20-Sec Business Part 1: Why Printers Are Cheap and Ink Costs Gold

## Core Mechanism: Razor-and-Blade Pricing Model
- **Definition:** Sell a durable base product ("the razor" / printer) at a low margin or near cost, then earn recurring high-margin profit from proprietary consumables ("the blades" / ink cartridges).
- **Classic US Consumer Examples:** Entry-level inkjet printers + cartridges, cartridge razors + blades, pod coffee makers + pods.
- **Unique Episode Angle:** *The Cheap Box, Pricey Drop* — the printer is just the ticket booth; the tiny locked ink tank is where the real profit hides.

## Verified Illustrative US Retail Math
*(Verified via `verify_calculations.py` using Python `Decimal` and `3,785.41 mL` per US liquid gallon.)*

| Metric | Value | Notes |
| :--- | :--- | :--- |
| Entry Inkjet Printer | `$50.00` | Illustrative US retail box price |
| Refill Combo Pack (24 mL total) | `$60.00` | Two `12 mL` tanks (black + color) |
| Single Cartridge (12 mL) | `$30.00` | `$2.50` per milliliter |
| **Implied Cost per US Gallon** | **`$9,463.53`** | `($30 / 12 mL) × 3,785.41 mL/gal` |
| Combo Packs per Gallon | `157.73` | Tiny volume hides huge unit price |
| 4 Refills + Printer | `$290.00` | Ink is `82.8%` of total spend |

> **Transparency Note:** Illustrative benchmark modeled on common US entry-level inkjet printers and small standard/combo replacement cartridges. Actual fill volumes and retail pricing vary by brand, yield tier (standard vs. XL vs. ink-tank), and retailer.

## ELI10 Translation Table (Toy-First / Label-Last)

| Verified Fact | Kid-World Toy / Metaphor | Plain Spoken Line |
| :--- | :--- | :--- |
| `$50` printer sold near cost | Cheap ticket booth at a carnival | "Think of the printer like a cheap ticket booth." |
| Small locked `12 mL` ink tank costs `$30` | Tiny locked ink bottle | "The real prize is the tiny ink tank locked inside." |
| `$9,463.53` per US gallon | Giant glowing gallon jug vs. tiny drop | "Over nine thousand bucks a gallon." |
| Razor-and-blade recurring lock-in | Cheap handle + pricey refills loop | "It's the razor-and-blade trick." |
| Smart buyer habit | Flip the tag to price the refill | "Always price the ink before you buy the box." |
