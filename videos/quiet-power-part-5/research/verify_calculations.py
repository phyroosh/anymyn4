#!/usr/bin/env python3
"""Verify communication structure & word-count comparison for quiet-power-part-5."""
import json
from pathlib import Path

OUT = Path(__file__).parent / "verified_calculations.json"

over_explained = (
    "Sorry, I'm super tired tonight and I have laundry to finish, "
    "plus maybe my cousin might call later so I should probably stay home."
)
clean_boundary = "Thanks for asking. I can't make it this time."

result = {
    "slug": "quiet-power-part-5",
    "concept": "Brief, polite boundary statement without debateable excuses",
    "comparison": {
        "over_explained_words": len(over_explained.split()),
        "clean_boundary_words": len(clean_boundary.split()),
        "excuse_handles_given": 3,
        "excuse_handles_clean": 0,
        "words_saved": len(over_explained.split()) - len(clean_boundary.split()),
    },
    "script_line": clean_boundary,
    "distinct_from_prior_parts": [
        "3-second pause",
        "stop saying sorry",
        "repeat last 3 words",
        "interruption line",
    ],
    "sources": [
        "American Psychological Association (APA) — Healthy boundaries & assertive communication guidance",
        "Manuel J. Smith (1975) — When I Say No, I Feel Guilty (brief, calm assertiveness principles)",
    ],
}

OUT.write_text(json.dumps(result, indent=2) + "\n")
print("Wrote", OUT)
print(json.dumps(result["comparison"], indent=2))
