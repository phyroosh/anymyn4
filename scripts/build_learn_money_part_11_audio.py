#!/usr/bin/env python3
"""Master audio for Learn Money Part 11: How One Number Measures a Whole Country."""
from __future__ import annotations

import json
import re
import subprocess
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy import signal

ROOT = Path("/home/phyroosh/anymyn4")
SLUG = "learn-money-part-11"
VO_PATH = ROOT / f"videos/{SLUG}/audio/voiceover_gemini_original.mp3"
OUT_PUBLIC = ROOT / f"public/audio/{SLUG}/master_audio.mp3"
OUT_VIDEO = ROOT / f"videos/{SLUG}/audio/master_audio.mp3"
TMP_RAW = ROOT / f"videos/{SLUG}/audio/_raw_mix.wav"
TMP_VO = ROOT / f"videos/{SLUG}/audio/_vo_48k.wav"

SR = 48000
DURATION_SEC = 43.90  # 2634 frames @ 60 FPS (VO 43.44s + 0.46s tail)
N_SAMPLES = int(round(DURATION_SEC * SR))


def load_vo() -> np.ndarray:
    subprocess.run(["ffmpeg", "-y", "-i", str(VO_PATH), "-ar", str(SR), "-ac", "2", "-c:a", "pcm_f32le", str(TMP_VO)], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    data, sr = sf.read(TMP_VO, dtype="float32")
    assert sr == SR
    if data.ndim == 1:
        data = np.stack([data, data], axis=1)
    out = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    n = min(len(data), N_SAMPLES)
    out[:n] = data[:n]
    return signal.sosfiltfilt(signal.butter(2, 80, btype="highpass", fs=SR, output="sos"), out, axis=0).astype(np.float32)


def env_speech(vo: np.ndarray) -> np.ndarray:
    mono = np.mean(np.abs(vo), axis=1)
    win = int(0.06 * SR)
    rms = np.sqrt(np.convolve(mono * mono, np.ones(win, dtype=np.float32) / win, mode="same") + 1e-12)
    active = np.clip((rms - 0.008) / 0.038, 0.0, 1.0)
    return np.clip(signal.sosfiltfilt(signal.butter(1, 3.5, btype="lowpass", fs=SR, output="sos"), active), 0.0, 1.0).astype(np.float32)


def synth_warm_bed() -> np.ndarray:
    bed = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    chords = [
        (0.0, 6.5, [130.81, 196.00, 246.94, 329.63]),
        (6.5, 13.0, [174.61, 220.00, 261.63, 329.63]),
        (13.0, 19.0, [146.83, 220.00, 261.63, 349.23]),
        (19.0, 25.5, [196.00, 246.94, 293.66, 392.00]),
        (25.5, 31.5, [110.00, 164.81, 196.00, 261.63]),
        (31.5, 37.5, [174.61, 220.00, 261.63, 349.23]),
        (37.5, 43.9, [130.81, 164.81, 196.00, 261.63]),
    ]
    for start, end, freqs in chords:
        s0, s1 = int(start * SR), min(int(end * SR), N_SAMPLES)
        lt = np.arange(s1 - s0, dtype=np.float32) / SR
        env = (np.clip(lt / 0.4, 0.0, 1.0) * np.clip((end - start - lt) / 0.55, 0.0, 1.0)) ** 1.3
        l_ch, r_ch = np.zeros_like(lt), np.zeros_like(lt)
        for i, f in enumerate(freqs):
            det = 1.0 + (0.0025 if i % 2 == 0 else -0.0025)
            l_ch += (np.sin(2 * np.pi * f * lt) + 0.14 * np.sin(2 * np.pi * 2 * f * lt) * np.exp(-lt * 0.5)) * (0.24 / len(freqs))
            r_ch += (np.sin(2 * np.pi * f * det * lt) + 0.14 * np.sin(2 * np.pi * 2 * f * det * lt) * np.exp(-lt * 0.5)) * (0.24 / len(freqs))
        bed[s0:s1, 0] += l_ch * env
        bed[s0:s1, 1] += r_ch * env
    for beat_t in np.arange(0.5, 42.5, 0.96):
        s0, blen = int(beat_t * SR), int(0.18 * SR)
        if s0 + blen >= N_SAMPLES:
            break
        lt = np.arange(blen, dtype=np.float32) / SR
        kick = np.sin(2 * np.pi * np.cumsum(86.0 * np.exp(-lt * 18.0) + 45.0) / SR) * np.exp(-lt * 16.0) * 0.08
        bed[s0:s0 + blen] += kick[:, None]
    bed = signal.sosfiltfilt(signal.butter(2, 1320, btype="lowpass", fs=SR, output="sos"), bed, axis=0).astype(np.float32)
    fade_n = int(0.8 * SR)
    bed[-fade_n:] *= np.linspace(1.0, 0.0, fade_n, dtype=np.float32)[:, None]
    return bed


def add_stereo(buf: np.ndarray, t_sec: float, w: np.ndarray, gain: float = 1.0, pan: float = 0.0) -> None:
    s0 = int(round(t_sec * SR))
    if s0 < 0 or s0 >= N_SAMPLES:
        return
    n = min(len(w), N_SAMPLES - s0)
    buf[s0:s0 + n, 0] += w[:n] * gain * np.sqrt(0.5 * (1.0 - pan))
    buf[s0:s0 + n, 1] += w[:n] * gain * np.sqrt(0.5 * (1.0 + pan))


def sfx_pop(freq: float = 540.0, dur: float = 0.13) -> np.ndarray:
    lt = np.arange(int(dur * SR), dtype=np.float32) / SR
    return np.sin(2 * np.pi * np.cumsum(freq * np.exp(-lt * 14.0) + 180.0) / SR) * np.exp(-lt * 26.0)


def sfx_chime(freq: float = 880.0, dur: float = 0.50) -> np.ndarray:
    lt = np.arange(int(dur * SR), dtype=np.float32) / SR
    return (np.sin(2 * np.pi * freq * lt) * 0.65 + np.sin(2 * np.pi * freq * 1.5 * lt) * 0.25) * np.exp(-lt * 5.5)


def sfx_whoosh(dur: float = 0.24, high: bool = False) -> np.ndarray:
    rng = np.random.default_rng(11 if not high else 13)
    n = int(dur * SR)
    f_lo, f_hi = (520, 2500) if high else (220, 1400)
    sos = signal.butter(3, [f_lo, f_hi], btype="bandpass", fs=SR, output="sos")
    return signal.sosfiltfilt(sos, rng.standard_normal(n).astype(np.float32)) * (np.clip(np.sin(np.linspace(0, np.pi, n, dtype=np.float32)), 0.0, 1.0) ** 1.7)


def sfx_sub_hit(dur: float = 0.34) -> np.ndarray:
    lt = np.arange(int(dur * SR), dtype=np.float32) / SR
    return np.sin(2 * np.pi * np.cumsum(132.0 * np.exp(-lt * 14.0) + 42.0) / SR) * np.exp(-lt * 8.5)


def synth_sfx_stem() -> np.ndarray:
    sfx = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    f = lambda fr: fr / 60.0
    add_stereo(sfx, f(4), sfx_chime(587.33, 0.55), gain=0.14)
    add_stereo(sfx, f(176), sfx_whoosh(0.22, high=True), gain=0.22)
    add_stereo(sfx, f(564), sfx_whoosh(0.22, high=False), gain=0.20)
    add_stereo(sfx, f(643), sfx_pop(520.0), gain=0.22)
    add_stereo(sfx, f(756), sfx_pop(620.0), gain=0.22)
    add_stereo(sfx, f(872), sfx_pop(740.0), gain=0.24)
    add_stereo(sfx, f(917), sfx_whoosh(0.22, high=True), gain=0.20)
    add_stereo(sfx, f(1061), sfx_sub_hit(0.38), gain=0.28)
    add_stereo(sfx, f(1118), sfx_whoosh(0.24, high=False), gain=0.20)
    add_stereo(sfx, f(1502), sfx_whoosh(0.22, high=True), gain=0.20)
    add_stereo(sfx, f(1857), sfx_whoosh(0.22, high=False), gain=0.20)
    add_stereo(sfx, f(2029), sfx_sub_hit(0.40), gain=0.30)
    add_stereo(sfx, f(2070), sfx_whoosh(0.22, high=True), gain=0.22)
    add_stereo(sfx, f(2240), sfx_chime(1046.5, 0.55), gain=0.22)
    add_stereo(sfx, f(2555), sfx_chime(880.0, 0.72), gain=0.20)
    return sfx


def main() -> None:
    OUT_PUBLIC.parent.mkdir(parents=True, exist_ok=True)
    OUT_VIDEO.parent.mkdir(parents=True, exist_ok=True)
    vo = load_vo()
    speech_env = env_speech(vo)
    raw_mix = vo * 1.05 + synth_warm_bed() * (0.18 - 0.11 * speech_env[:, None]) + synth_sfx_stem() * 0.50
    peak = float(np.max(np.abs(raw_mix)))
    if peak > 0.98:
        raw_mix *= 0.95 / peak
    sf.write(TMP_RAW, raw_mix, SR, subtype="PCM_24")

    p1 = subprocess.run(["ffmpeg", "-y", "-i", str(TMP_RAW), "-af", "loudnorm=I=-13.5:TP=-1.0:LRA=7:print_format=json", "-f", "null", "-"], capture_output=True, text=True, check=True)
    stats = json.loads(re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", p1.stderr, re.S).group(0))
    ln = f"loudnorm=I=-13.5:TP=-1.0:LRA=7:linear=true:measured_I={stats['input_i']}:measured_TP={stats['input_tp']}:measured_LRA={stats['input_lra']}:measured_thresh={stats['input_thresh']}:offset={stats['target_offset']}"
    subprocess.run(["ffmpeg", "-y", "-i", str(TMP_RAW), "-af", ln, "-ar", str(SR), "-ac", "2", "-b:a", "192k", str(OUT_PUBLIC)], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    subprocess.run(["cp", str(OUT_PUBLIC), str(OUT_VIDEO)], check=True)
    eb = subprocess.run(["ffmpeg", "-i", str(OUT_PUBLIC), "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True, check=True)
    print(f"=== {SLUG} ===")
    print("\n".join(eb.stderr.splitlines()[-14:]))


if __name__ == "__main__":
    main()
