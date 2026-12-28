# Research Notes — 20-Sec Tech Part 3
**Title:** Why 5 Bars of Wi-Fi Still Loads Nothing  
**Series:** `20-sec-tech` (Part 3)

## Verified Facts
- **Bars measure local radio loudness (RSSI), not internet speed.** Phones convert the router's radio signal strength (typically `-30 dBm` to `-50 dBm` for full bars) into the bar icon. That signal only spans your room to the router.
- **Unplugged router proof:** Even if the internet cable outside the router is completely disconnected, your phone still displays full Wi-Fi bars as long as the router's radio is powered on.
- **Local link vs. internet road:** A home or café Wi-Fi radio can handle high local speeds (`~1,200 Mbps` on Wi-Fi 6), while the shared internet pipe (`50 Mbps` example) feeds everyone.
- **Congestion math:** Splitting a `50 Mbps` line across `25` devices gives each phone `2 Mbps`. Loading a `2.5 MB` (`20 Mb`) page jumps from `0.4s` alone to `10s` shared (`25x` slower) — and `40s` if congested down to `0.5 Mbps`.
- **ELI10 Analogy:** Crystal-clear walkie-talkie to your driveway (full bars) does not clear a bumper-to-bumper highway downtown (slow/jammed internet line).
