#!/usr/bin/env python3
"""Verify quantitative privacy & cost figures for Hidden Privacy Traps Part 1."""
from decimal import Decimal, ROUND_HALF_UP
import json
from pathlib import Path

OUT = Path(__file__).parent / "verified_calculations.json"

# Ikram et al. (2016) ACM IMC '16 — CSIRO / UC Berkeley / ICSI
total_apps_analyzed = Decimal("283")
tracker_library_pct = Decimal("72")
malware_flagged_pct = Decimal("38")
ipv6_leak_pct = Decimal("84")
sensitive_permissions_pct = Decimal("82")
unencrypted_traffic_pct = Decimal("18")

# Rounded counts for verification
tracker_apps_approx = (total_apps_analyzed * tracker_library_pct / Decimal("100")).quantize(Decimal("1"), rounding=ROUND_HALF_UP)
malware_apps_approx = (total_apps_analyzed * malware_flagged_pct / Decimal("100")).quantize(Decimal("1"), rounding=ROUND_HALF_UP)
ipv6_leak_apps_approx = (total_apps_analyzed * ipv6_leak_pct / Decimal("100")).quantize(Decimal("1"), rounding=ROUND_HALF_UP)

# Spoken ELI10 rounding ("seven out of ten" for 72%)
spoken_ratio_exact_pct = float(tracker_library_pct)
spoken_ratio_simplified = "7 out of 10"

# Retail paid VPN benchmark (USD)
paid_vpn_monthly_low = Decimal("5.00")
paid_vpn_monthly_high = Decimal("12.00")
paid_vpn_annual_low = paid_vpn_monthly_low * Decimal("12")
paid_vpn_annual_high = paid_vpn_monthly_high * Decimal("12")
free_vpn_front_door_price = Decimal("0.00")

data = {
    "episode": "hidden-privacy-traps-part-1",
    "currency": "USD",
    "primary_study": {
        "citation": "Ikram, Vallina-Rodriguez, Seneviratne, Kaafar, & Paxson (2016), ACM IMC '16 (CSIRO / UC Berkeley / ICSI)",
        "total_android_vpn_apps_analyzed": int(total_apps_analyzed),
        "embedded_third_party_trackers_pct": float(tracker_library_pct),
        "embedded_third_party_trackers_approx_count": int(tracker_apps_approx),
        "antivirus_flagged_malware_pct": float(malware_flagged_pct),
        "antivirus_flagged_malware_approx_count": int(malware_apps_approx),
        "ipv6_leak_pct": float(ipv6_leak_pct),
        "ipv6_leak_approx_count": int(ipv6_leak_apps_approx),
        "sensitive_permissions_pct": float(sensitive_permissions_pct),
        "no_encryption_pct": float(unencrypted_traffic_pct),
    },
    "spoken_number_diet": {
        "front_door_price_usd": float(free_vpn_front_door_price),
        "tracker_apps_spoken_ratio": spoken_ratio_simplified,
        "tracker_apps_exact_pct": spoken_ratio_exact_pct,
        "paid_vpn_typical_monthly_usd": [float(paid_vpn_monthly_low), float(paid_vpn_monthly_high)],
        "paid_vpn_typical_annual_usd": [float(paid_vpn_annual_low), float(paid_vpn_annual_high)],
        "fix_step_count": 1,
    },
    "verification_notes": [
        "72% of 283 apps = ~204 apps; conservatively stated as 'seven out of ten' in spoken script.",
        "Zero upfront price ($0) is accurate for ad- and data-supported free VPN tiers.",
        "Typical audited paid VPN runs $5-$12/month ($60-$144/year) in the US retail market.",
    ],
}

OUT.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
print(f"Wrote verified calculations to {OUT}")
print(f"Trackers: {tracker_apps_approx}/{total_apps_analyzed} ({tracker_library_pct}%) -> spoken '{spoken_ratio_simplified}'")
print(f"Paid VPN range: ${paid_vpn_monthly_low}-${paid_vpn_monthly_high}/mo (${paid_vpn_annual_low}-${paid_vpn_annual_high}/yr)")
