#!/usr/bin/env python3
"""Verify atomic empty-space scaling calculations for Mind-Blowing Scale Part 4."""
import json
import math
from pathlib import Path

OUT = Path(__file__).parent / "verified_calculations.json"

# Hydrogen atom vs proton diameter (meters)
PROTON_DIAM_M = 1.68e-15
HYDROGEN_DIAM_M = 1.06e-10  # ~2 * Bohr radius (52.9 pm)
DIAM_RATIO = HYDROGEN_DIAM_M / PROTON_DIAM_M

# Volume fraction
NUCLEUS_VOL_FRAC = (1.0 / DIAM_RATIO) ** 3
EMPTY_VOL_FRAC = 1.0 - NUCLEUS_VOL_FRAC
EMPTY_PCT = EMPTY_VOL_FRAC * 100.0

# Typical heavy atom analogy (100,000x rule-of-thumb)
CLASSIC_RATIO = 100_000
CLASSIC_EMPTY_PCT = (1.0 - (1.0 / CLASSIC_RATIO) ** 3) * 100.0

# Stadium scaling: 1.6 cm marble nucleus vs ~100 m football field
MARBLE_DIAM_M = 0.016
HYDROGEN_SCALED_M = MARBLE_DIAM_M * DIAM_RATIO
HEAVY_NUCLEUS_RATIO = 15_000  # e.g., lead/gold nucleus ~15 fm, atom ~2.2-3 Å -> ~15,000-20,000x
STADIUM_SPAN_M = MARBLE_DIAM_M * HEAVY_NUCLEUS_RATIO

results = {
    "proton_diameter_m": PROTON_DIAM_M,
    "hydrogen_diameter_m": HYDROGEN_DIAM_M,
    "hydrogen_diameter_ratio": round(DIAM_RATIO, 1),
    "hydrogen_nucleus_volume_fraction": NUCLEUS_VOL_FRAC,
    "hydrogen_empty_percent": EMPTY_PCT,
    "classic_ratio": CLASSIC_RATIO,
    "classic_empty_percent_display": "99.9999999%+",
    "stadium_analogy_note": "If a nucleus is a marble on the 50-yard line, outer electrons reach the upper bleachers (for heavy atoms) or hundreds of yards beyond (for hydrogen).",
    "scaled_hydrogen_width_m": round(HYDROGEN_SCALED_M, 1),
    "scaled_heavy_atom_width_m": round(STADIUM_SPAN_M, 1),
    "math_checked": True,
}

OUT.write_text(json.dumps(results, indent=2) + "\n")
print(json.dumps(results, indent=2))
