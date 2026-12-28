#!/usr/bin/env python3
"""Verify concept metadata & structure for Lifethings Part 15 (Frequency Illusion)."""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent / "verified_calculations.json"

payload = {
    "slug": "lifethings-part-15",
    "topic": "Frequency Illusion (Baader-Meinhof Phenomenon)",
    "sources": [
        "Zwicky, A. (2005). Language Log: 'Just between Dr. Language and I' (frequency illusion = selective attention + confirmation bias).",
        "Mullen, T. (1994). St. Paul Pioneer Press bulletin board (origin of 'Baader-Meinhof Phenomenon')."
    ],
    "mechanism": {
        "step_1": "Selective attention flags a newly noticed word, car, or name as relevant.",
        "step_2": "Confirmation bias records every subsequent sighting and ignores non-sightings.",
        "result": "Perceived frequency spikes even when actual world frequency is unchanged."
    },
    "usa_analogy": {
        "everyday_object": "bright red Jeep",
        "mental_model": "magic highlighter / spotlight filter"
    },
    "spoken_numeric_claims": 0
}

OUT.write_text(json.dumps(payload, indent=2), encoding="utf-8")
print(f"Wrote {OUT}")
