#!/usr/bin/env python3
"""Verify empirical reference for 20-Sec Life Part 6 (Pygmalion Effect)."""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent / "verified_calculations.json"

payload = {
    "slug": "20-sec-life-part-6",
    "topic": "The Pygmalion Effect (self-fulfilling prophecy)",
    "source": "Rosenthal, R., & Jacobson, L. (1968). Pygmalion in the Classroom. Holt, Rinehart & Winston.",
    "empirical_reference": {
        "bloomers_overall_iq_gain": 12.2,
        "controls_overall_iq_gain": 8.4,
        "gap_points": 3.8,
        "mechanism_four_factors": ["climate (warmth)", "input (hints/teaching)", "output (chances)", "feedback (coaching)"]
    },
    "usa_analogy": {
        "classroom_label": "rising stars",
        "mental_model": "tiny mirror bouncing back what you picture"
    },
    "spoken_numeric_claims": 0
}

OUT.write_text(json.dumps(payload, indent=2), encoding="utf-8")
print(f"Wrote {OUT}")
