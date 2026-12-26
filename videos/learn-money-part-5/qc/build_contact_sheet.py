#!/usr/bin/env python3
"""Extract 12 milestone frames from learn_money_part_5_master.mp4 and build a 4x3 QC contact sheet."""

from __future__ import annotations

import shutil
import subprocess
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path("/home/phyroosh/anymyn4")
MP4 = ROOT / "videos" / "learn-money-part-5" / "renders" / "learn_money_part_5_master.mp4"
FRAMES_DIR = ROOT / "videos" / "learn-money-part-5" / "qc" / "frames"
OUT_SHEET = ROOT / "videos" / "learn-money-part-5" / "qc" / "contact_sheet.png"
OUT_THUMB = ROOT / "studio" / "control-center" / "data" / "thumb_learn-money-part-5.png"

MILESTONES = [
    (0, "S1 f0000 Hook (Zero-Blank)"),
    (256, "S1 f0256 'nothing.' peak"),
    (352, "S1 f0352 'money go?' ?"),
    (680, "S2 f0680 Jar fills 10x$10"),
    (1180, "S3 f1180 Lemons/Sugar -$37"),
    (1480, "S3 f1480 All 5 costs -$90"),
    (1795, "S4 f1795 $90 vanished"),
    (2165, "S5 f2165 Just $10 left"),
    (2472, "S6 f2472 REVENUE"),
    (2660, "S7 f2660 EXPENSES"),
    (2862, "S8 f2862 PROFIT"),
    (3708, "S10 f3708 Final PROFIT seal"),
]


def main() -> None:
    FRAMES_DIR.mkdir(parents=True, exist_ok=True)
    OUT_THUMB.parent.mkdir(parents=True, exist_ok=True)

    imgs: list[tuple[str, Image.Image]] = []
    for idx, (frame, label) in enumerate(MILESTONES, start=1):
        ts = frame / 60.0
        out_png = FRAMES_DIR / f"frame_{idx:02d}_f{frame:04d}.png"
        subprocess.run(
            [
                "ffmpeg",
                "-y",
                "-ss",
                f"{ts:.3f}",
                "-i",
                str(MP4),
                "-frames:v",
                "1",
                str(out_png),
            ],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        im = Image.open(out_png).convert("RGB")
        imgs.append((label, im))

    # Save crisp representative studio thumbnail (S2 f0680 or S1 f0352 — use S2 f0680 bright $100 jar!)
    shutil.copy2(FRAMES_DIR / "frame_04_f0680.png", OUT_THUMB)

    # Composite 4x3 grid (each cell 360x640 -> sheet 1440x1920 + padding)
    cols, rows = 4, 3
    cw, ch = 360, 640
    pad = 16
    sheet_w = cols * cw + (cols + 1) * pad
    sheet_h = rows * (ch + 36) + (rows + 1) * pad
    sheet = Image.new("RGB", (sheet_w, sheet_h), (18, 18, 18))
    draw = ImageDraw.Draw(sheet)
    try:
        font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 18)
    except Exception:
        font = ImageFont.load_default()

    for i, (label, im) in enumerate(imgs):
        r = i // cols
        c = i % cols
        x = pad + c * (cw + pad)
        y = pad + r * (ch + 36 + pad)
        thumb = im.resize((cw, ch), Image.Resampling.LANCZOS)
        sheet.paste(thumb, (x, y))
        draw.rectangle([x, y + ch, x + cw, y + ch + 36], fill=(32, 32, 32))
        draw.text((x + 10, y + ch + 8), label, fill=(240, 240, 240), font=font)

    sheet.save(OUT_SHEET)
    print(f"Contact sheet saved -> {OUT_SHEET} ({sheet_w}x{sheet_h})")
    print(f"Studio thumbnail saved -> {OUT_THUMB}")


if __name__ == "__main__":
    main()
