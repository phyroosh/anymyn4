#!/usr/bin/env python3
"""Build mastered audio track for how-ai-actually-works-part-1.

Combines real Gemini TTS voiceover with a subtle warm lo-fi indigo-mood pad
and beat-locked tactile SFX (soft clicks, filtered whooshes, glass chimes).
Ducking under voice >= 14 dB. Mastered to -13.5 LUFS ± 0.5, TP <= -0.5 dBFS.
"""

from pathlib import Path
import subprocess
import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfilt

ROOT = Path("/home/phyroosh/anymyn4")
EP_DIR = ROOT / "videos/how-ai-actually-works-part-1/audio"
PUB_DIR = ROOT / "public/audio/how-ai-actually-works-part-1"
EP_DIR.mkdir(parents=True, exist_ok=True)
PUB_DIR.mkdir(parents=True, exist_ok=True)

VO_MP3 = EP_DIR / "voiceover_gemini_original.mp3"
VO_WAV = EP_DIR / "_tmp_vo.wav"
MIX_RAW_WAV = EP_DIR / "_tmp_mix_raw.wav"
MASTER_EP_MP3 = EP_DIR / "master_audio.mp3"
MASTER_PUB_MP3 = PUB_DIR / "master_audio.mp3"

SR = 44100
TARGET_DUR_S = 59.00  # 3540 frames @ 60 FPS
N = int(TARGET_DUR_S * SR)

# 1. Decode voiceover to 44.1kHz stereo WAV
subprocess.run(
    [
        "ffmpeg", "-y", "-i", str(VO_MP3),
        "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", str(VO_WAV),
    ],
    check=True,
    stdout=subprocess.DEVNULL,
    stderr=subprocess.DEVNULL,
)

vo_data, _ = sf.read(str(VO_WAV), dtype="float32")
if vo_data.ndim == 1:
    vo_data = np.column_stack([vo_data, vo_data])
vo = np.zeros((N, 2), dtype=np.float32)
copy_len = min(len(vo_data), N)
vo[:copy_len] = vo_data[:copy_len]

# 2. Synthesize warm lo-fi synth pad (Am9 -> Fmaj7 -> Cmaj7 -> G6)
t = np.linspace(0, TARGET_DUR_S, N, endpoint=False, dtype=np.float32)
chords = [
    [220.00, 261.63, 329.63, 392.00],  # Am7
    [174.61, 220.00, 261.63, 329.63],  # Fmaj7
    [130.81, 196.00, 246.94, 329.63],  # Cmaj7
    [196.00, 246.94, 293.66, 329.63],  # G6
]
chord_len_s = 7.375
pad_mono = np.zeros(N, dtype=np.float32)
pad_r = np.zeros(N, dtype=np.float32)

for idx in range(int(np.ceil(TARGET_DUR_S / chord_len_s))):
    c = chords[idx % len(chords)]
    s0 = int(idx * chord_len_s * SR)
    s1 = min(N, int((idx + 1) * chord_len_s * SR))
    if s1 <= s0:
        continue
    seg_t = t[s0:s1] - t[s0]
    dur = (s1 - s0) / SR
    # Smooth bell envelope per chord
    env = np.minimum(1.0, seg_t / 0.8) * np.minimum(1.0, (dur - seg_t) / 0.9)
    wave_l = np.zeros_like(seg_t)
    wave_r = np.zeros_like(seg_t)
    for k, freq in enumerate(c):
        detune = 1.0 + (k - 1.5) * 0.0018
        wave_l += 0.24 * np.sin(2 * np.pi * freq * seg_t)
        wave_r += 0.24 * np.sin(2 * np.pi * freq * detune * seg_t + 0.4)
        # Subtle warm second harmonic
        wave_l += 0.06 * np.sin(2 * np.pi * freq * 0.5 * seg_t)
        wave_r += 0.06 * np.sin(2 * np.pi * freq * 0.5 * seg_t)
    pad_mono[s0:s1] += wave_l * env
    pad_r[s0:s1] += wave_r * env

# Low-pass filter for warm lo-fi silkiness
sos_lp = butter(4, 920.0 / (SR / 2), btype="low", output="sos")
pad_l = sosfilt(sos_lp, pad_mono).astype(np.float32)
pad_r = sosfilt(sos_lp, pad_r).astype(np.float32)
pad = np.column_stack([pad_l, pad_r])

# Gentle fade in/out on bed
fade_in = np.minimum(1.0, t / 0.6)
fade_out = np.minimum(1.0, (TARGET_DUR_S - t) / 1.4)
pad *= (fade_in * fade_out)[:, None]

# Subtle ducking envelope driven by smoothed VO RMS so music stays >= 14 dB below voice
vo_mono = np.mean(np.abs(vo), axis=1)
win = int(0.08 * SR)
kernel = np.ones(win, dtype=np.float32) / win
vo_env = np.convolve(vo_mono, kernel, mode="same")
duck = np.where(vo_env > 0.015, 0.34, 0.80).astype(np.float32)
duck_smooth = np.convolve(duck, np.ones(int(0.18 * SR), dtype=np.float32) / int(0.18 * SR), mode="same")

# Set bed base level very subtle (~ -24 dB relative to voice peak)
pad *= 0.095 * duck_smooth[:, None]

# 3. Synthesize subtle tactile SFX synced to Whisper scene cuts & key reveals
rng = np.random.default_rng(42)
sfx = np.zeros((N, 2), dtype=np.float32)


def add_mono(buf, start_s, sig, gain=0.12, pan=0.0):
    i0 = int(start_s * SR)
    i1 = min(N, i0 + len(sig))
    if i0 < 0 or i0 >= N or i1 <= i0:
        return
    seg = sig[: i1 - i0] * gain
    gl = np.sqrt(0.5 * (1.0 - pan))
    gr = np.sqrt(0.5 * (1.0 + pan))
    buf[i0:i1, 0] += seg * gl
    buf[i0:i1, 1] += seg * gr


def make_whoosh(dur=0.26, f_lo=260, f_hi=1400):
    n = int(dur * SR)
    noise = rng.standard_normal(n).astype(np.float32)
    sos = butter(3, [f_lo / (SR / 2), f_hi / (SR / 2)], btype="band", output="sos")
    w = sosfilt(sos, noise).astype(np.float32)
    env = np.maximum(0.0, np.sin(np.linspace(0, np.pi, n, dtype=np.float32))) ** 1.6
    return w * env


def make_click(freq=950, dur=0.045):
    n = int(dur * SR)
    tt = np.linspace(0, dur, n, endpoint=False, dtype=np.float32)
    return (np.sin(2 * np.pi * freq * tt) * np.exp(-tt * 95.0)).astype(np.float32)


def make_chime(freq=659.25, dur=0.45):
    n = int(dur * SR)
    tt = np.linspace(0, dur, n, endpoint=False, dtype=np.float32)
    s = 0.7 * np.sin(2 * np.pi * freq * tt) + 0.3 * np.sin(2 * np.pi * freq * 1.5 * tt)
    return (s * np.exp(-tt * 6.5)).astype(np.float32)


def make_thud(freq=92, dur=0.22):
    n = int(dur * SR)
    tt = np.linspace(0, dur, n, endpoint=False, dtype=np.float32)
    sweep = freq * (1.0 + 0.8 * np.exp(-tt * 30.0))
    return (np.sin(2 * np.pi * np.cumsum(sweep) / SR) * np.exp(-tt * 14.0)).astype(np.float32)


# Transition whooshes (aligned to exact scene cuts from constants.ts)
scene_cuts_s = [5.53, 8.37, 16.20, 22.72, 29.23, 34.98, 43.03, 48.37, 52.13]
for i, sc in enumerate(scene_cuts_s):
    pan = -0.25 if i % 2 == 0 else 0.25
    add_mono(sfx, sc - 0.10, make_whoosh(0.24, 300, 1500), gain=0.14, pan=pan)

# Key story beats
add_mono(sfx, 5.80, make_thud(88, 0.22), gain=0.20, pan=0.0)          # "Nope."
add_mono(sfx, 15.00, make_chime(587.33, 0.42), gain=0.10, pan=0.1)    # "supercharged"
add_mono(sfx, 18.10, make_click(1100, 0.045), gain=0.11, pan=-0.2)    # token 1
add_mono(sfx, 18.44, make_click(1250, 0.045), gain=0.11, pan=0.0)     # token 2
add_mono(sfx, 18.80, make_click(1400, 0.045), gain=0.11, pan=0.2)     # token 3
add_mono(sfx, 30.30, make_chime(783.99, 0.45), gain=0.12, pan=-0.15)  # "62%"
add_mono(sfx, 32.20, make_chime(659.25, 0.38), gain=0.10, pan=0.10)   # "21%"
add_mono(sfx, 34.20, make_click(520, 0.06), gain=0.11, pan=0.20)      # "1%"
add_mono(sfx, 36.56, make_click(880, 0.05), gain=0.11, pan=0.0)       # "glues"
add_mono(sfx, 44.48, make_thud(82, 0.24), gain=0.22, pan=0.0)         # "trap"
add_mono(sfx, 51.36, make_thud(76, 0.26), gain=0.18, pan=0.0)         # "confidence"
add_mono(sfx, 56.60, make_chime(880.0, 0.55), gain=0.11, pan=0.0)     # "double-check"

mix = vo + pad + sfx
peak = float(np.max(np.abs(mix)))
if peak > 0.98:
    mix *= 0.95 / peak

sf.write(str(MIX_RAW_WAV), mix, SR, subtype="PCM_24")

# 4. Loudnorm two-pass mastering to exact -13.5 LUFS, TP <= -0.5 dBFS
pass1 = subprocess.run(
    [
        "ffmpeg", "-y", "-i", str(MIX_RAW_WAV),
        "-af", "loudnorm=I=-13.5:TP=-0.8:LRA=9:print_format=json",
        "-f", "null", "-",
    ],
    capture_output=True,
    text=True,
    check=True,
)

import json, re
m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", pass1.stderr, re.S)
stats = json.loads(m.group(0))
af = (
    f"loudnorm=I=-13.5:TP=-0.8:LRA=9"
    f":measured_I={stats['input_i']}"
    f":measured_TP={stats['input_tp']}"
    f":measured_LRA={stats['input_lra']}"
    f":measured_thresh={stats['input_thresh']}"
    f":offset={stats['target_offset']}"
    f":linear=true"
)

subprocess.run(
    [
        "ffmpeg", "-y", "-i", str(MIX_RAW_WAV),
        "-af", af,
        "-ar", str(SR), "-ac", "2", "-c:a", "libmp3lame", "-b:a", "192k",
        str(MASTER_EP_MP3),
    ],
    check=True,
    stdout=subprocess.DEVNULL,
    stderr=subprocess.DEVNULL,
)

MASTER_PUB_MP3.write_bytes(MASTER_EP_MP3.read_bytes())

# Cleanup temp WAVs
for p in (VO_WAV, MIX_RAW_WAV):
    if p.exists():
        p.unlink()

# Print final ebur128 verification
ebur = subprocess.run(
    [
        "ffmpeg", "-i", str(MASTER_EP_MP3),
        "-af", "ebur128=peak=true", "-f", "null", "-",
    ],
    capture_output=True,
    text=True,
)
for line in ebur.stderr.splitlines()[-12:]:
    print(line)
print(f"Saved master audio to:\n  {MASTER_EP_MP3}\n  {MASTER_PUB_MP3}")
