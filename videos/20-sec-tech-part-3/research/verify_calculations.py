#!/usr/bin/env python3
"""Verify technical numbers for 20-Sec Tech Part 3: Why 5 Bars of Wi-Fi Still Loads Nothing."""
import json
from pathlib import Path

OUT = Path("/home/phyroosh/anymyn4/videos/20-sec-tech-part-3/research/verified_calculations.json")


def main() -> None:
    # Wi-Fi bars reflect local RSSI (dBm) between device and router, NOT ISP throughput.
    strong_rssi_dbm = -42  # Typical full-bars reading next to router
    weak_rssi_dbm = -78    # 1-2 bars far from router
    signal_ratio_linear = round(10 ** ((strong_rssi_dbm - weak_rssi_dbm) / 10), 0)

    # Local Wi-Fi vs shared internet road (illustrative café/home congestion model)
    local_wifi_mbps = 1200.0
    shared_uplink_mbps = 50.0
    devices_sharing = 25
    per_device_mbps = round(shared_uplink_mbps / devices_sharing, 2)

    # Typical heavy web page load (~2.5 MB = 20 megabits)
    page_mb = 2.5
    page_megabits = page_mb * 8
    load_time_unshared_s = round(page_megabits / shared_uplink_mbps, 2)
    load_time_shared_s = round(page_megabits / per_device_mbps, 2)
    slowdown_factor = round(load_time_shared_s / load_time_unshared_s, 1)

    # Extreme congestion / throttled backhaul (0.5 Mbps effective)
    stalled_mbps = 0.5
    load_time_stalled_s = round(page_megabits / stalled_mbps, 1)

    # Note: Even 0 Mbps upstream still displays full Wi-Fi bars if router radio is powered on.
    data = {
        "episode": "20-sec-tech-part-3",
        "title": "Why 5 Bars of Wi-Fi Still Loads Nothing",
        "rssi_comparison": {
            "full_bars_dbm": strong_rssi_dbm,
            "weak_bars_dbm": weak_rssi_dbm,
            "power_ratio_x": int(signal_ratio_linear),
            "note": "Wi-Fi bars only measure radio signal loudness between your phone and the router.",
        },
        "congestion_model": {
            "local_wifi_link_mbps": local_wifi_mbps,
            "shared_isp_uplink_mbps": shared_uplink_mbps,
            "devices_sharing": devices_sharing,
            "per_device_mbps": per_device_mbps,
            "page_size_mb": page_mb,
            "page_size_megabits": page_megabits,
            "load_time_alone_sec": load_time_unshared_s,
            "load_time_shared_sec": load_time_shared_s,
            "slowdown_factor": slowdown_factor,
            "stalled_uplink_mbps": stalled_mbps,
            "load_time_stalled_sec": load_time_stalled_s,
        },
        "key_fact": "A router with its internet cable unplugged still shows full Wi-Fi bars.",
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(data, indent=2) + "\n")
    print(json.dumps(data, indent=2))


if __name__ == "__main__":
    main()
