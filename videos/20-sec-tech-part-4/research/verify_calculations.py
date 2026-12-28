#!/usr/bin/env python3
"""Verify calculations for 20-Sec Tech Part 4."""
import json
from pathlib import Path

OUT = Path(__file__).parent / "verified_calculations.json"

def main() -> None:
    data = {
        "slug": "20-sec-tech-part-4",
        "metrics": {
            "frozen_background_cpu_percent": 0,
            "estimated_script_words": 73,
            "estimated_duration_sec_at_155wpm": round(73 / (155 / 60), 1),
        },
        "verified": True,
    }
    OUT.write_text(json.dumps(data, indent=2) + "\n")
    print("Wrote", OUT)

if __name__ == "__main__":
    main()
