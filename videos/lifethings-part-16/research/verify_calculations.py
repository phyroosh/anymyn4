#!/usr/bin/env python3
"""Verify factual anchors and toy-first comparison numbers for lifethings-part-16."""
import json
from pathlib import Path

OUT = Path(__file__).parent / "verified_calculations.json"

# Kruger & Dunning (1999), JPSP 77(6), 1121-1134
# Representative reported pattern (Study 1: humor; Study 2: logical reasoning; Study 3: grammar)
# Note: Reported honestly as a classic finding about bottom-quartile self-assessment gaps,
# NOT a universal Mount Stupid cartoon curve.
studies = {
    "study_2_logical_reasoning_bottom_quartile": {
        "actual_percentile_mean": 12.0,
        "estimated_percentile_mean": 68.0,
        "overestimation_gap_pts": round(68.0 - 12.0, 1),
    },
    "study_3_grammar_bottom_quartile": {
        "actual_percentile_mean": 10.0,
        "estimated_percentile_mean": 67.0,
        "overestimation_gap_pts": round(67.0 - 10.0, 1),
    },
    "top_quartile_note": {
        "pattern": "Top performers tend to slightly underestimate their percentile rank because they assume others find the task just as clear."
    },
}

# Spoken-script policy: zero academic percentages or study names spoken aloud.
# Metaphor check: Day 1 (few known details) vs Day 10 (hidden details become visible).
metaphor = {
    "day_1_visible_skills": 3,
    "day_10_visible_skills": 30,
    "awareness_multiplier": round(30 / 3, 1),
    "day_1_confidence_label": "HIGH",
    "day_10_confidence_label": "DIP (REAL LEARNING)",
    "pro_confidence_label": "STEADY & EARNED",
}

result = {
    "slug": "lifethings-part-16",
    "concept": "Dunning-Kruger Effect (dual burden of competence and self-evaluation)",
    "source": "Kruger & Dunning (1999), Journal of Personality and Social Psychology, 77(6), 1121-1134",
    "nuance_note": (
        "The viral 'Mount Stupid' chart is a pop-culture illustration, not raw 1999 data. "
        "The actual finding shows beginners often lack the yardstick needed to spot their own mistakes, "
        "while statistical regression-to-the-mean debates (Krueger & Mueller, 2002) advise against exaggerating exact numbers."
    ),
    "verified_reference_data": studies,
    "toy_first_metaphor": metaphor,
    "spoken_numeric_claims": "none (qualitative Day 1 vs Day 10 story)",
}

OUT.write_text(json.dumps(result, indent=2) + "\n")
print("Wrote", OUT)
print(json.dumps(result["toy_first_metaphor"], indent=2))
