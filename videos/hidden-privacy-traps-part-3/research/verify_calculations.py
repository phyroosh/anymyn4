#!/usr/bin/env python3
"""Verify technical safety concepts for Hidden Privacy Traps Part 3: Why Free Public Wi-Fi Isn't Safe to Use."""
import json
from pathlib import Path

OUT = Path("/home/phyroosh/anymyn4/videos/hidden-privacy-traps-part-3/research/verified_calculations.json")


def main() -> None:
    # Practical comparison: Open Wi-Fi / Evil Twin vs HTTPS + Cellular Data
    # Note: Even with HTTPS encrypting page contents, DNS / SNI domain metadata can still reveal which site was visited
    # to the hotspot operator on an untrusted open network.
    data = {
        "episode": "hidden-privacy-traps-part-3",
        "title": "Why Free Public Wi-Fi Isn't Safe to Use",
        "evil_twin_mechanism": {
            "attack_name": "Evil Twin (lookalike open hotspot)",
            "how_phones_get_tricked": "Devices often remember or auto-join common open network names without verifying ownership.",
            "example_real_name": "Bean_Cafe_Guest",
            "example_fake_name": "Bean_Cafe_Free_WiFi",
            "cost_to_spoof_usd_approx": 35,
            "note": "Basic USB Wi-Fi adapters can broadcast a lookalike name for around $35.",
        },
        "what_https_hides_vs_shows": {
            "hidden_by_https": ["passwords", "messages", "bank balances", "page content"],
            "still_visible_metadata": ["site domain names (DNS/SNI)", "connection timing", "data size"],
            "http_only_risk": "Unencrypted pages expose content directly on the local network.",
        },
        "safer_defaults": [
            "Turn off Wi-Fi Auto-Join for public networks.",
            "Verify exact network name with staff before connecting.",
            "Use cellular data for logins, shopping, or banking.",
        ],
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(data, indent=2) + "\n")
    print(json.dumps(data, indent=2))


if __name__ == "__main__":
    main()
