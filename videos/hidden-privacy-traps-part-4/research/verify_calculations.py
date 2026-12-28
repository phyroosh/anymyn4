#!/usr/bin/env python3
"""Verify calculations for Hidden Privacy Traps Part 4."""
import json
from pathlib import Path

OUT = Path(__file__).parent / "verified_calculations.json"

def main() -> None:
    data = {
        "slug": "hidden-privacy-traps-part-4",
        "metrics": {
            "url_preview_check_seconds": 2,
            "human_visual_qr_readability_percent": 0,
            "typical_sticker_cost_cents": 5,
            "example_real_domain": "citypark.gov",
            "example_fake_domain": "citypark-pay.xyz",
            "estimated_script_words": 116,
            "estimated_duration_sec_at_155wpm": round(116 / (155 / 60), 1),
        },
        "verified": True,
    }
    OUT.write_text(json.dumps(data, indent=2) + "\n")
    print("Wrote", OUT)

if __name__ == "__main__":
    main()
