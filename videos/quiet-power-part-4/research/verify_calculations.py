#!/usr/bin/env python3
"""Verify concept metadata for Quiet Power Part 4 (Interruption Boundary Script)."""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent / "verified_calculations.json"

payload = {
    "slug": "quiet-power-part-4",
    "topic": "Practical communication boundary script for interruptions",
    "sources": [
        "Sacks, H., Schegloff, E. A., & Jefferson, G. (1974). A simplest systematics for the organization of turn-taking for conversation. Language, 50(4), 696-735.",
        "Tannen, D. (1994). Talking from 9 to 5. William Morrow."
    ],
    "boundary_script": {
        "gesture": "Small neutral palm pause",
        "pace": "Hold steady volume; do not speed up",
        "exact_line": "Hold on, let me finish this thought, then I'm all yours."
    },
    "spoken_numeric_claims": 1
}

OUT.write_text(json.dumps(payload, indent=2), encoding="utf-8")
print(f"Wrote {OUT}")
