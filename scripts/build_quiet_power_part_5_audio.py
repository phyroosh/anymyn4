#!/usr/bin/env python3
"""
Synthesize and master audio for quiet-power-part-5:
"Stop Giving Excuses When You Say No"
- Calm, grounded lo-fi Rhodes pad + minimal pulse.
- Tactile SFX locked to real Whisper frame timestamps (60 FPS).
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
SLUG = "quiet-power-part-5"
VO_PATH = ROOT / f"videos/{SLUG}/audio/voiceover_gemini_original.mp3"
OUT_PUBLIC = ROOT / f"public/audio/{SLUG}/master_audio.mp3"
OUT_VIDEO = ROOT / f"videos/{SLUG}/audio/master_audio.mp3"
TMP_RAW = ROOT / f"videos/{SLUG}/audio/_raw_mix.wav"
TMP_VO = ROOT / f"videos/{SLUG}/audio/_vo_48k.wav"

SR = 48000
DURATION_SEC = 37.65  # 2259 frames @ 60 FPS (VO 37.15s + 0.50s tail)
N_SAMPLES = int(round(DURATION_SEC * SR))


def load_vo() -> np.ndarray:
    subprocess.run(
        ["ffmpeg", "-y", "-i", str(VO_PATH), "-ar", str(SR), "-ac", "2", "-c:a", "pcm_f32le", str(TMP_VO)],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    data, sr = sf.read(TMP_VO, dtype="float32")
    assert sr == SR
    if data.ndim == 1:
        data = np.stack([data, data], axis=1)
    out = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    n = min(len(data), N_SAMPLES)
    out[:n] = data[:n]
    sos_hp = signal.butter(2, 80, btype="highpass", fs=SR, output="sos")
    return signal.sosfiltfilt(sos_hp, out, axis=0).astype(np.float32)


def env_speech(vo: np.ndarray) -> np.ndarray:
    mono = np.mean(np.abs(vo), axis=1)
    win = int(0.06 * SR)
    rms = np.sqrt(np.convolve(mono * mono, np.ones(win, dtype=np.float32) / win, mode="same") + 1e-12)
    active = np.clip((rms - 0.008) / 0.038, 0.0, 1.0)
    sos = signal.butter(1, 3.5, btype="lowpass", fs=SR, output="sos")
    return np.clip(signal.sosfiltfilt(sos, active), 0.0, 1.0).astype(np.float32)


def synth_calm_bed() -> np.ndarray:
    bed = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    # Grounded calm progression (Am7 - Fmaj7 - Cmaj7 - G6)
    chords = [
        (0.0, 8.4, [110.00, 164.81, 196.00, 261.63]),
        (8.4, 16.0, [174.61, 220.00, 261.63, 329.63]),
        (16.0, 22.6, [130.81, 196.00, 246.94, 329.63]),
        (22.6, 28.4, [196.00, 246.94, 293.66, 329.63]),
        (28.4, 34.4, [110.00, 164.81, 196.00, 261.63]),
        (34.4, DURATION_SEC, [130.81, 196.00, 246.94, 329.63]),
    ]
    for start, end, freqs in chords:
        s0, s1 = int(start * SR), min(int(end * SR), N_SAMPLES)
        lt = np.arange(s1 - s0, dtype=np.float32) / SR
        env = (np.clip(lt / 0.45, 0.0, 1.0) * np.clip((end - start - lt) / 0.65, 0.0, 1.0)) ** 1.35
        l_ch, r_ch = np.zeros_like(lt), np.zeros_like(lt)
        for i, f in enumerate(freqs):
            det = 1.0 + (0.0024 if i % 2 == 0 else -0.0024)
            l_ch += (np.sin(2 * np.pi * f * lt) + 0.12 * np.sin(2 * np.pi * 2 * f * lt) * np.exp(-lt * 0.6)) * (0.24 / len(freqs))
            r_ch += (np.sin(2 * np.pi * f * det * lt) + 0.12 * np.sin(2 * np.pi * 2 * f * det * lt) * np.exp(-lt * 0.6)) * (0.24 / len(freqs))
        bed[s0:s1, 0] += l_ch * env
        bed[s0:s1, 1] += r_ch * env

    sos_lp = signal.butter(2, 1180, btype="lowpass", fs=SR, output="sos")
    bed = signal.sosfiltfilt(sos_lp, bed, axis=0).astype(np.float32)
    fade_n = int(0.85 * SR)
    bed[-fade_n:] *= np.linspace(1.0, 0.0, fade_n, dtype=np.float32)[:, None]
    return bed


def add_stereo(buf: np.ndarray, t_sec: float, w: np.ndarray, gain: float = 1.0, pan: float = 0.0) -> None:
    s0 = int(round(t_sec * SR))
    if s0 >= N_SAMPLES or s0 < 0:
        return
    n = min(len(w), N_SAMPLES - s0)
    buf[s0:s0 + n, 0] += w[:n] * gain * np.sqrt(0.5 * (1.0 - pan))
    buf[s0:s0 + n, 1] += w[:n] * gain * np.sqrt(0.5 * (1.0 + pan))


def sfx_chime(freq: float = 587.33, dur: float = 0.58) -> np.ndarray:
    lt = np.arange(int(dur * SR), dtype=np.float32) / SR
    return (np.sin(2 * np.pi * freq * lt) * 0.65 + np.sin(2 * np.pi * freq * 1.5 * lt) * 0.25) * np.exp(-lt * 4.8)


def sfx_whoosh(dur: float = 0.22, high: bool = False) -> np.ndarray:
    rng = np.random.default_rng(307 if not high else 311)
    n = int(dur * SR)
    f_lo, f_hi = (500, 2200) if high else (200, 1250)
    sos = signal.butter(3, [f_lo, f_hi], btype="bandpass", fs=SR, output="sos")
    return signal.sosfiltfilt(sos, rng.standard_normal(n).astype(np.float32)) * (
        np.clip(np.sin(np.linspace(0, np.pi, n, dtype=np.float32)), 0.0, 1.0) ** 1.7
    )


def sfx_sub_hit(dur: float = 0.34) -> np.ndarray:
    lt = np.arange(int(dur * SR), dtype=np.float32) / SR
    return np.sin(2 * np.pi * np.cumsum(120.0 * np.exp(-lt * 15.0) + 42.0) / SR) * np.exp(-lt * 9.5)


def synth_sfx_stem() -> np.ndarray:
    sfx = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    f = lambda fr: fr / 60.0
    add_stereo(sfx, f(4), sfx_chime(493.88, 0.52), gain=0.12)
    add_stereo(sfx, f(143), sfx_sub_hit(0.32), gain=0.22)      # "handle"
    add_stereo(sfx, f(222), sfx_whoosh(0.22, high=True), gain=0.18)
    add_stereo(sfx, f(498), sfx_whoosh(0.22, high=False), gain=0.18)
    add_stereo(sfx, f(698), sfx_whoosh(0.22, high=True), gain=0.18)
    add_stereo(sfx, f(950), sfx_whoosh(0.22, high=False), gain=0.18)
    add_stereo(sfx, f(1079), sfx_sub_hit(0.32), gain=0.22)     # "calendar"
    add_stereo(sfx, f(1164), sfx_whoosh(0.22, high=True), gain=0.18)
    add_stereo(sfx, f(1273), sfx_sub_hit(0.30), gain=0.20)     # "problems"
    add_stereo(sfx, f(1350), sfx_whoosh(0.22, high=False), gain=0.18)
    add_stereo(sfx, f(1639), sfx_chime(659.25, 0.55), gain=0.20) # "can't make it"
    add_stereo(sfx, f(1692), sfx_whoosh(0.22, high=True), gain=0.18)
    add_stereo(sfx, f(1874), sfx_sub_hit(0.34), gain=0.24)     # "no handle"
    add_stereo(sfx, f(1902), sfx_whoosh(0.22, high=False), gain=0.18)
    add_stereo(sfx, f(2038), sfx_chime(783.99, 0.60), gain=0.20) # "final"
    add_stereo(sfx, f(2203), sfx_chime(523.25, 0.80), gain=0.18) # "breathe"
    return sfx


def measure_rms_db(x: np.ndarray) -> float:
    return 20.0 * np.log10(max(float(np.sqrt(np.mean(x * x) + 1e-12)), 1e-9))


def main() -> None:
    OUT_PUBLIC.parent.mkdir(parents=True, exist_ok=True)
    OUT_VIDEO.parent.mkdir(parents=True, exist_ok=True)
    vo = load_vo()
    speech_env = env_speech(vo)
    bed_ducked = synth_calm_bed() * (0.16 - 0.10 * speech_env[:, None])
    vo_scaled = vo * 1.05
    sfx_scaled = synth_sfx_stem() * 0.48
    mask = speech_env > 0.35
    vm = measure_rms_db(vo_scaled[mask]) - measure_rms_db(bed_ducked[mask])
    print(f"[{SLUG}] Pre-master | Voice: {measure_rms_db(vo_scaled[mask]):.1f} dB | Music: {measure_rms_db(bed_ducked[mask]):.1f} dB (V-M = {vm:+.1f} dB)")
    raw_mix = vo_scaled + bed_ducked + sfx_scaled
    peak = float(np.max(np.abs(raw_mix)))
    if peak > 0.98:
        raw_mix *= 0.95 / peak
    sf.write(TMP_RAW, raw_mix, SR, subtype="PCM_24")

    p1 = subprocess.run(
        ["ffmpeg", "-y", "-i", str(TMP_RAW), "-af", "loudnorm=I=-13.5:TP=-1.0:LRA=7:print_format=json", "-f", "null", "-"],
        capture_output=True, text=True, check=True,
    )
    stats = json.loads(re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", p1.stderr, re.S).group(0))
    ln = (
        f"loudnorm=I=-13.5:TP=-1.0:LRA=7:linear=true:"
        f"measured_I={stats['input_i']}:measured_TP={stats['input_tp']}:"
        f"measured_LRA={stats['input_lra']}:measured_thresh={stats['input_thresh']}:offset={stats['target_offset']}"
    )
    subprocess.run(
        ["ffmpeg", "-y", "-i", str(TMP_RAW), "-af", ln, "-ar", str(SR), "-ac", "2", "-b:a", "192k", str(OUT_PUBLIC)],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    subprocess.run(["cp", str(OUT_PUBLIC), str(OUT_VIDEO)], check=True)
    eb = subprocess.run(["ffmpeg", "-i", str(OUT_PUBLIC), "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True, check=True)
    print("\n".join(eb.stderr.splitlines()[-14:]))


if __name__ == "__main__":
    main()
