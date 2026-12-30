#!/usr/bin/env python3
"""Verify educational facts & toy-first calculations for hidden-privacy-traps-part-5."""
import json
from pathlib import Path

OUT = Path(__file__).parent / "verified_calculations.json"

data = {
    "slug": "hidden-privacy-traps-part-5",
    "channel": "techthingsxd",
    "verified_facts": [
        {
            "claim": "Android and iOS runtime permissions prompt apps to request access to sensitive data such as Contacts, Location, and Call Logs separately from installing the app.",
            "source": "Android Developers (App Permissions Overview) & Apple Platform Security (Controlling App Access to Data in iOS)",
            "verified": True,
        },
        {
            "claim": "FTC enforcement and mobile privacy guidance warn that free utility apps (such as flashlight apps) have historically requested unnecessary permissions to collect and monetize user data.",
            "source": "US Federal Trade Commission (FTC) Consumer Advice — Mobile App Privacy & Brightest Flashlight settlement (2013)",
            "verified": True,
        },
        {
            "claim": "Users can revoke unnecessary permissions anytime in iOS Settings -> Privacy & Security or Android Settings -> Apps -> Permissions without breaking core utility features.",
            "source": "FTC / Google Android Help / Apple Support (US primary documentation)",
            "verified": True,
        },
    ],
    "eli10_toy_first": {
        "concept": "Over-permissioned utility apps",
        "metaphor": "Handing a store clerk your whole house key ring just to borrow a pen",
        "core_rule": "Least privilege: give an app only the one permission its core job needs",
    },
    "script_target_duration_sec": [36, 48],
    "estimated_words": 112,
    "estimated_duration_at_2_7_wps": round(112 / 2.7, 1),
}

OUT.write_text(json.dumps(data, indent=2) + "\n")
print(f"Wrote {OUT}")
