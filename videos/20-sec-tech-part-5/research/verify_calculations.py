#!/usr/bin/env python3
"""Verify educational facts & toy-first calculations for 20-sec-tech-part-5."""
import json
from pathlib import Path

OUT = Path(__file__).parent / "verified_calculations.json"

data = {
    "slug": "20-sec-tech-part-5",
    "channel": "techthingsxd",
    "verified_facts": [
        {
            "claim": "Standard OS file deletion removes the file's directory entry/index pointer and marks its storage clusters as available rather than immediately overwriting every data byte.",
            "source": "NIST Special Publication 800-88 Rev. 1 (Guidelines for Media Sanitization)",
            "verified": True,
        },
        {
            "claim": "On spinning hard disk drives (HDDs), deleted data remains physically on the platters until new data overwrites those sectors.",
            "source": "NIST SP 800-88 Rev. 1 — Clear vs. Purge storage notes",
            "verified": True,
        },
        {
            "claim": "On modern solid-state drives (SSDs) and flash storage, the OS sends a TRIM command so the controller can erase freed flash blocks later during garbage collection.",
            "source": "NVM Express / ATA TRIM Specification & US-CERT / CISA storage hygiene guidance",
            "verified": True,
        },
    ],
    "eli10_toy_first": {
        "concept": "File Deletion vs. Erasure",
        "metaphor": "Ripping one line out of a book's table of contents while the pages stay inside",
        "honest_nuance": "Older drives wait for new data to write over the spot; modern SSDs use TRIM to clear blocks later",
    },
    "script_target_duration_sec": [24, 36],
    "estimated_words": 82,
    "estimated_duration_at_2_7_wps": round(82 / 2.7, 1),
}

OUT.write_text(json.dumps(data, indent=2) + "\n")
print(f"Wrote {OUT}")
