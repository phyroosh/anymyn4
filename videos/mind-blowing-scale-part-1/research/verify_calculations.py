#!/usr/bin/env python3
"""Exact Decimal math verification for Mind-Blowing Scale Part 1:
Fold a 0.1 mm sheet of paper 42 times and reach the Moon."""

from decimal import Decimal, getcontext
import json
from pathlib import Path

getcontext().prec = 50

BASE_THICKNESS_MM = Decimal("0.1")
MM_PER_CM = Decimal("10")
MM_PER_M = Decimal("1000")
MM_PER_KM = Decimal("1000000")
KM_TO_MI = Decimal("0.621371192237334")
M_TO_FT = Decimal("3.280839895013123")
CM_TO_IN = Decimal("0.3937007874015748")

# Primary reference constants (NASA & FAI)
KARMAN_LINE_KM = Decimal("100")
MOON_AVG_DIST_KM = Decimal("384400")
MOON_PERIGEE_KM = Decimal("363300")
MOON_APOGEE_KM = Decimal("405500")
SUN_AVG_DIST_KM = Decimal("149597870.7")

MILESTONE_FOLDS = [0, 1, 2, 3, 4, 7, 10, 12, 14, 20, 23, 27, 30, 40, 41, 42, 43, 51]

rows = []
for n in MILESTONE_FOLDS:
    layers = Decimal(2) ** n
    mm = BASE_THICKNESS_MM * layers
    cm = mm / MM_PER_CM
    m = mm / MM_PER_M
    km = mm / MM_PER_KM
    mi = km * KM_TO_MI
    ft = m * M_TO_FT
    inches = cm * CM_TO_IN
    rows.append({
        "folds": n,
        "layers": int(layers),
        "thickness_mm": str(mm),
        "thickness_cm": str(round(cm, 4)),
        "thickness_m": str(round(m, 4)),
        "thickness_km": str(round(km, 4)),
        "thickness_in": str(round(inches, 2)),
        "thickness_ft": str(round(ft, 2)),
        "thickness_mi": str(round(mi, 2)),
        "ratio_to_moon": str(round(km / MOON_AVG_DIST_KM, 4)),
        "ratio_to_karman": str(round(km / KARMAN_LINE_KM, 4)),
    })

f42_km = (BASE_THICKNESS_MM * (Decimal(2) ** 42)) / MM_PER_KM
f42_mi = f42_km * KM_TO_MI
f41_km = (BASE_THICKNESS_MM * (Decimal(2) ** 41)) / MM_PER_KM
f30_km = (BASE_THICKNESS_MM * (Decimal(2) ** 30)) / MM_PER_KM
f20_m = (BASE_THICKNESS_MM * (Decimal(2) ** 20)) / MM_PER_M
f10_cm = (BASE_THICKNESS_MM * (Decimal(2) ** 10)) / MM_PER_CM

assert f41_km < MOON_AVG_DIST_KM < f42_km, "42 must be the exact fold crossing NASA mean lunar distance!"
assert f42_km > MOON_APOGEE_KM, "42 folds exceeds even lunar apogee!"
assert f30_km > KARMAN_LINE_KM, "30 folds exceeds the Kármán line!"

summary = {
    "base_thickness_mm": str(BASE_THICKNESS_MM),
    "base_thickness_in": str(round(BASE_THICKNESS_MM / MM_PER_CM * CM_TO_IN, 5)),
    "references": {
        "karman_line_km": str(KARMAN_LINE_KM),
        "karman_line_mi": str(round(KARMAN_LINE_KM * KM_TO_MI, 1)),
        "moon_avg_dist_km": str(MOON_AVG_DIST_KM),
        "moon_avg_dist_mi": str(round(MOON_AVG_DIST_KM * KM_TO_MI, 0)),
        "moon_perigee_km": str(MOON_PERIGEE_KM),
        "moon_apogee_km": str(MOON_APOGEE_KM),
        "sun_avg_dist_km": str(SUN_AVG_DIST_KM),
    },
    "key_milestones": {
        "fold_10_cm": str(round(f10_cm, 2)),
        "fold_10_in": str(round(f10_cm * CM_TO_IN, 2)),
        "fold_20_m": str(round(f20_m, 2)),
        "fold_20_ft": str(round(f20_m * M_TO_FT, 1)),
        "fold_30_km": str(round(f30_km, 2)),
        "fold_30_mi": str(round(f30_km * KM_TO_MI, 2)),
        "fold_41_km": str(round(f41_km, 2)),
        "fold_41_mi": str(round(f41_km * KM_TO_MI, 0)),
        "fold_42_km": str(round(f42_km, 2)),
        "fold_42_mi": str(round(f42_mi, 0)),
        "fold_42_overshoot_km": str(round(f42_km - MOON_AVG_DIST_KM, 2)),
        "fold_42_overshoot_mi": str(round((f42_km - MOON_AVG_DIST_KM) * KM_TO_MI, 0)),
    },
    "physical_folding_limit": {
        "standard_paper_typical_max": "7 to 8 folds",
        "world_record_britney_gallivan_2002": "12 folds (single 1.2 km / 4,000 ft tissue paper strip)",
        "note": "Math of pure exponential doubling ignores bending radius and paper width limits."
    },
    "milestones": rows,
}

out_path = Path(__file__).parent / "verified_calculations.json"
out_path.write_text(json.dumps(summary, indent=2) + "\n")
print("Verified OK ->", out_path)
print(f"10 folds = {round(f10_cm, 2)} cm ({round(f10_cm * CM_TO_IN, 2)} in)")
print(f"20 folds = {round(f20_m, 2)} m ({round(f20_m * M_TO_FT, 1)} ft)")
print(f"30 folds = {round(f30_km, 2)} km ({round(f30_km * KM_TO_MI, 1)} mi)")
print(f"41 folds = {round(f41_km, 2)} km ({round(f41_km * KM_TO_MI, 0)} mi)")
print(f"42 folds = {round(f42_km, 2)} km ({round(f42_mi, 0)} mi)  [overshoot: +{round(f42_km - MOON_AVG_DIST_KM, 1)} km]")
