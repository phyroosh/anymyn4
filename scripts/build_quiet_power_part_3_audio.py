#!/usr/bin/env python3
"""
Synthesize and master audio for Quiet Power Part 3:
"Repeat Their Last 3 Words to Get Truth"
- Calm, grounded Sapphire ambient Rhodes pad (soft, spacious).
- Gentle Whisper-locked tactile SFX (60 FPS).
- Sidechain ducked under speech (V-M >= +14 dB).
- 2-pass ffmpeg loudnorm to -13.5 LUFS ± 0.5, True Peak <= -0.5 dBFS.
"""
from __future__ import annotations

import json
import re
import subprocess
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy import signal

ROOT = Path("/home/phyroosh/anymyn4")
VO_PATH = ROOT / "videos/quiet-power-part-3/audio/voiceover_gemini_original.mp3"
OUT_PUBLIC = ROOT / "public/audio/quiet-power-part-3/master_audio.mp3"
OUT_VIDEO = ROOT / "videos/quiet-power-part-3/audio/master_audio.mp3"
TMP_RAW = ROOT / "videos/quiet-power-part-3/audio/_raw_mix.wav"
TMP_VO = ROOT / "videos/quiet-power-part-3/audio/_vo_48k.wav"

SR = 48000
DURATION_SEC = 42.30  # 2538 frames @ 60 FPS (VO 41.75s + 0.55s tail)
N_SAMPLES = int(round(DURATION_SEC * SR))


def load_vo() -> np.ndarray:
    subprocess.run(
        ["ffmpeg", "-y", "-i", str(VO_PATH), "-ar", str(SR), "-ac", "2", "-c:a", "pcm_f32le", str(TMP_VO)],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    data, sr = sf.read(TMP_VO, dtype="float32")
    assert sr == SR
    if data.ndim == 1:
        data = np.stack([data, data], axis=1)
    out = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    n = min(len(data), N_SAMPLES)
    out[:n] = data[:n]
    sos_hp = signal.butter(2, 85, btype="highpass", fs=SR, output="sos")
    return signal.sosfiltfilt(sos_hp, out, axis=0).astype(np.float32)


def env_speech(vo: np.ndarray) -> np.ndarray:
    mono = np.mean(np.abs(vo), axis=1)
    win = int(0.06 * SR)
    rms = np.sqrt(np.convolve(mono * mono, np.ones(win, dtype=np.float32) / win, mode="same") + 1e-12)
    active = np.clip((rms - 0.008) / 0.036, 0.0, 1.0)
    sos = signal.butter(1, 3.5, btype="lowpass", fs=SR, output="sos")
    return np.clip(signal.sosfiltfilt(sos, active), 0.0, 1.0).astype(np.float32)


def synth_calm_pad() -> np.ndarray:
    bed = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    # Cmaj9 -> Am9 -> Fmaj7 -> G6 (calm, trusting, warm)
    cycle = [
        [130.81, 196.00, 246.94, 293.66],
        [110.00, 164.81, 196.00, 246.94],
        [174.61, 220.00, 261.63, 329.63],
        [196.00, 246.94, 293.66, 329.63],
    ]
    bar_len = 4.60
    t = 0.0
    idx = 0
    while t < DURATION_SEC:
        end = min(t + bar_len, DURATION_SEC)
        freqs = cycle[idx % len(cycle)]
        s0, s1 = int(t * SR), min(int(end * SR), N_SAMPLES)
        lt = np.arange(s1 - s0, dtype=np.float32) / SR
        dur = end - t
        env = np.clip(lt / 0.45, 0.0, 1.0) * np.clip((dur - lt) / 0.65, 0.0, 1.0)
        l_ch, r_ch = np.zeros_like(lt), np.zeros_like(lt)
        for i, f in enumerate(freqs):
            det = 1.0 + (0.0022 if i % 2 == 0 else -0.0022)
            l_ch += (np.sin(2 * np.pi * f * lt) + 0.11 * np.sin(2 * np.pi * 2 * f * lt) * np.exp(-lt * 0.9)) * (0.24 / len(freqs))
            r_ch += (np.sin(2 * np.pi * f * det * lt) + 0.11 * np.sin(2 * np.pi * 2 * f * det * lt) * np.exp(-lt * 0.9)) * (0.24 / len(freqs))
        bed[s0:s1, 0] += l_ch * env
        bed[s0:s1, 1] += r_ch * env
        t += bar_len
        idx += 1

    sos_lp = signal.butter(3, 1320, btype="lowpass", fs=SR, output="sos")
    return signal.sosfiltfilt(sos_lp, bed, axis=0).astype(np.float32)


def add_stereo(buf: np.ndarray, sig: np.ndarray, t_sec: float, gain: float = 1.0, pan: float = 0.0) -> None:
    s0 = int(round(t_sec * SR))
    if s0 < 0 or s0 >= N_SAMPLES:
        return
    n = min(len(sig), N_SAMPLES - s0)
    lg = gain * np.cos((pan + 1.0) * np.pi / 4.0)
    rg = gain * np.sin((pan + 1.0) * np.pi / 4.0)
    buf[s0:s0 + n, 0] += sig[:n] * lg
    buf[s0:s0 + n, 1] += sig[:n] * rg


def sfx_sub(dur: float = 0.28, f0: float = 120.0, f1: float = 42.0) -> np.ndarray:
    t = np.arange(int(dur * SR), dtype=np.float32) / SR
    return np.sin(2 * np.pi * np.cumsum(f0 * np.exp(-t * np.log(f0 / f1) / dur)) / SR) * np.exp(-t * 11.0) * 0.60


def sfx_whoosh(dur: float = 0.22, f_lo: float = 300.0, f_hi: float = 2000.0) -> np.ndarray:
    rng = np.random.default_rng(203)
    n = int(dur * SR)
    sos = signal.butter(2, [f_lo, f_hi], btype="bandpass", fs=SR, output="sos")
    filt = signal.sosfiltfilt(sos, rng.standard_normal(n).astype(np.float32))
    env = np.maximum(0.0, np.sin(np.linspace(0.0, np.pi, n, dtype=np.float32))) ** 1.7
    return (filt * env * 0.42).astype(np.float32)


def sfx_pop(f: float = 480.0, dur: float = 0.10) -> np.ndarray:
    t = np.arange(int(dur * SR), dtype=np.float32) / SR
    return np.sin(2 * np.pi * np.cumsum(f * np.exp(-t * 12.0) + 170.0) / SR) * np.exp(-t * 32.0) * 0.40


def sfx_chime(freqs: list[float], dur: float = 0.72) -> np.ndarray:
    t = np.arange(int(dur * SR), dtype=np.float32) / SR
    out = np.zeros_like(t)
    for i, f in enumerate(freqs):
        out += np.sin(2 * np.pi * f * t) * np.exp(-t * (3.8 + i * 0.7)) * (0.26 / len(freqs))
    return out.astype(np.float32)


def main() -> None:
    vo = load_vo()
    speech_env = env_speech(vo)
    duck = 0.068 + (1.0 - speech_env) * 0.145
    bed_ducked = synth_calm_pad() * duck[:, None]

    mask = speech_env > 0.5
    vm_db = 20.0 * np.log10(float(np.sqrt(np.mean(vo[mask] ** 2) + 1e-12)) / float(np.sqrt(np.mean(bed_ducked[mask] ** 2) + 1e-12)))
    print(f"Pre-master Voice-to-Music separation: {vm_db:.2f} dB (target >= +14 dB)")

    sfx = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    f = lambda fr: fr / 60.0

    add_stereo(sfx, sfx_chime([392.0, 523.25], 0.7), f(3), gain=0.18)
    add_stereo(sfx, sfx_pop(540), f(301), gain=0.20)
    add_stereo(sfx, sfx_whoosh(0.22), f(412), gain=0.24)
    add_stereo(sfx, sfx_pop(460), f(594), gain=0.18, pan=-0.15)
    add_stereo(sfx, sfx_whoosh(0.20), f(654), gain=0.24)
    add_stereo(sfx, sfx_sub(0.28, 128, 40), f(846), gain=0.26)
    add_stereo(sfx, sfx_whoosh(0.22), f(892), gain=0.24)
    add_stereo(sfx, sfx_chime([440.0, 587.33], 0.55), f(984), gain=0.18)
    add_stereo(sfx, sfx_whoosh(0.20), f(1168), gain=0.22)
    add_stereo(sfx, sfx_chime([523.25, 659.25], 0.65), f(1244), gain=0.22)
    add_stereo(sfx, sfx_chime([659.25, 783.99], 0.55), f(1272), gain=0.16, pan=0.25)
    add_stereo(sfx, sfx_whoosh(0.22), f(1390), gain=0.22)
    add_stereo(sfx, sfx_chime([523.25, 659.25, 783.99], 0.75), f(1541), gain=0.22)
    add_stereo(sfx, sfx_pop(500), f(1694), gain=0.18)
    add_stereo(sfx, sfx_whoosh(0.20), f(1928), gain=0.22)
    add_stereo(sfx, sfx_chime([440.0, 659.25], 0.55), f(1976), gain=0.20)
    add_stereo(sfx, sfx_whoosh(0.20), f(2068), gain=0.22)
    add_stereo(sfx, sfx_sub(0.24, 140, 44), f(2176), gain=0.26)
    add_stereo(sfx, sfx_whoosh(0.20), f(2312), gain=0.22)
    add_stereo(sfx, sfx_chime([523.25, 659.25, 783.99, 1046.50], 1.15), f(2461), gain=0.26)

    fade_n = int(0.60 * SR)
    fade = np.linspace(1.0, 0.0, fade_n, dtype=np.float32)[:, None]
    bed_ducked[-fade_n:] *= fade
    sfx[-fade_n:] *= fade

    mix = vo + bed_ducked + sfx
    peak = float(np.max(np.abs(mix)))
    if peak > 0.95:
        mix *= 0.95 / peak

    TMP_RAW.parent.mkdir(parents=True, exist_ok=True)
    sf.write(TMP_RAW, mix, SR, subtype="FLOAT")

    p1 = subprocess.run(
        ["ffmpeg", "-y", "-i", str(TMP_RAW), "-af", "loudnorm=I=-13.5:TP=-1.0:LRA=9:print_format=json", "-f", "null", "-"],
        capture_output=True, text=True, check=True,
    )
    stats = json.loads(re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", p1.stderr, re.S).group(0))
    ln = (
        f"loudnorm=I=-13.5:TP=-1.0:LRA=9:linear=true:"
        f"measured_I={stats['input_i']}:measured_TP={stats['input_tp']}:"
        f"measured_LRA={stats['input_lra']}:measured_thresh={stats['input_thresh']}:offset={stats['target_offset']}"
    )
    OUT_PUBLIC.parent.mkdir(parents=True, exist_ok=True)
    OUT_VIDEO.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        ["ffmpeg", "-y", "-i", str(TMP_RAW), "-af", ln, "-ar", str(SR), "-ac", "2", "-c:a", "libmp3lame", "-b:a", "192k", str(OUT_VIDEO)],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    OUT_PUBLIC.write_bytes(OUT_VIDEO.read_bytes())
    TMP_RAW.unlink(missing_ok=True)
    TMP_VO.unlink(missing_ok=True)

    eb = subprocess.run(["ffmpeg", "-i", str(OUT_PUBLIC), "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True, check=True)
    print("\n".join(eb.stderr.splitlines()[-18:]))


if __name__ == "__main__":
    main()
