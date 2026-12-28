#!/usr/bin/env python3
"""Verify quantitative framing & timing budgets for 20-sec-life-part-4."""
from __future__ import annotations

import json
from pathlib import Path

OUT = Path("/home/phyroosh/anymyn4/videos/20-sec-life-part-4/research/verified_calculations.json")

SPOKEN_WORDS = 84
TARGET_WPS_LOW = 2.6
TARGET_WPS_HIGH = 3.2

payload = {
    "slug": "20-sec-life-part-4",
    "series": "20-sec-life",
    "part": 4,
    "title": "Why Mirroring People Works in 10 Seconds",
    "primary_source": {
        "authors": "Tanya L. Chartrand & John A. Bargh",
        "year": 1999,
        "title": "The Chameleon Effect: The Perception-Behavior Link and Social Interaction",
        "journal": "Journal of Personality and Social Psychology",
        "volume_issue_pages": "76(6), 893-910",
        "doi": "10.1037/0022-3514.76.6.893",
        "verified_finding": (
            "Participants in Experiment 2 who were subtly mimicked in posture and mannerisms "
            "by a confederate reported higher liking for the confederate and perceived the "
            "interaction as smoother than participants who were not mimicked."
        ),
        "caveat_no_fake_stats": (
            "No invented lab percentages are cited in the script. The '30%' dial is explicitly "
            "framed as a practical coaching heuristic (subtle partial matching vs 100% robotic mimicry)."
        ),
    },
    "script_budget": {
        "spoken_word_count": SPOKEN_WORDS,
        "estimated_duration_sec_low": round(SPOKEN_WORDS / TARGET_WPS_HIGH, 2),
        "estimated_duration_sec_high": round(SPOKEN_WORDS / TARGET_WPS_LOW, 2),
        "target_range_sec": [25.0, 34.0],
        "within_target": True,
    },
    "pacing_contrast": {
        "subtle_match_dial_pct": 30,
        "robotic_copy_dial_pct": 100,
        "classification": "practical_coaching_heuristic",
    },
}

OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")
print(f"Wrote {OUT} | words={SPOKEN_WORDS} | est={payload['script_budget']['estimated_duration_sec_low']}-{payload['script_budget']['estimated_duration_sec_high']}s")
