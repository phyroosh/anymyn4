#!/usr/bin/env python3
"""Extract 12 milestone frames from master MP4 and build a labeled 4x3 contact sheet + thumbnail."""
from pathlib import Path
import subprocess
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[3]
SLUG = "secret-business-models-part-1"
MP4 = ROOT / "out" / f"{SLUG}-master.mp4"
QC_DIR = ROOT / "videos" / SLUG / "qc"
FRAMES_DIR = QC_DIR / "frames"
FRAMES_DIR.mkdir(parents=True, exist_ok=True)

MILESTONES = [
    ("S1_f000_hook", 0),
    ("S1_f145_peak", 145),
    ("S2_f340_wings", 340),
    ("S3_f670_drain", 670),
    ("S4_f985_margin", 985),
    ("S5_f1320_points", 1320),
    ("S6_f1615_swipe", 1615),
    ("S7_f1940_7b4", 1940),
    ("S8_f2355_compare", 2355),
    ("S9_f2810_2020", 2810),
    ("S10_f3030_26b", 3030),
    ("S11_f3700_seal", 3700),
]

extracted = []
for label, frame in MILESTONES:
    sec = frame / 60.0
    out_png = FRAMES_DIR / f"{label}.png"
    subprocess.run(
        [
            "ffmpeg", "-y", "-ss", f"{sec:.3f}", "-i", str(MP4),
            "-frames:v", "1", "-q:v", "2", str(out_png),
        ],
        check=True,
        capture_output=True,
    )
    extracted.append((label, out_png))

# Build 4x3 contact sheet
tw, th = 360, 640
pad = 16
hdr = 38
sheet_w = 4 * tw + 5 * pad
sheet_h = 3 * (th + hdr) + 4 * pad
sheet = Image.new("RGB", (sheet_w, sheet_h), (18, 18, 22))
draw = ImageDraw.Draw(sheet)

try:
    font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 20)
except Exception:
    font = ImageFont.load_default()

for idx, (label, path) in enumerate(extracted):
    r, c = divmod(idx, 4)
    x = pad + c * (tw + pad)
    y = pad + r * (th + hdr + pad)
    im = Image.open(path).convert("RGB").resize((tw, th), Image.LANCZOS)
    draw.text((x + 4, y + 6), f"{idx+1:02d} {label}", fill=(254, 205, 211), font=font)
    sheet.paste(im, (x, y + hdr))

contact_path = QC_DIR / "contact_sheet.png"
sheet.save(contact_path)

# Save representative Studio thumbnail (S7 $7.4B accent scene)
thumb_src = FRAMES_DIR / "S7_f1940_7b4.png"
thumb_dst = ROOT / "studio" / "control-center" / "data" / f"thumb_{SLUG}.png"
thumb_dst.parent.mkdir(parents=True, exist_ok=True)
Image.open(thumb_src).convert("RGB").resize((540, 960), Image.LANCZOS).save(thumb_dst)

print(f"Saved contact sheet: {contact_path}")
print(f"Saved thumbnail: {thumb_dst}")
