#!/usr/bin/env python3
"""
Synthesize and master audio for Quiet Power Part 4:
"The Calm Line That Stops Someone Interrupting You"
- Warm grounded Sapphire lo-fi Rhodes pad.
- Subtle Whisper-locked tactile SFX (60 FPS).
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
VO_PATH = ROOT / "videos/quiet-power-part-4/audio/voiceover_gemini_original.mp3"
OUT_PUBLIC = ROOT / "public/audio/quiet-power-part-4/master_audio.mp3"
OUT_VIDEO = ROOT / "videos/quiet-power-part-4/audio/master_audio.mp3"
TMP_RAW = ROOT / "videos/quiet-power-part-4/audio/_raw_mix.wav"
TMP_VO = ROOT / "videos/quiet-power-part-4/audio/_vo_48k.wav"

SR = 48000
DURATION_SEC = 40.14  # 2408 frames @ 60 FPS (VO 39.59s + 0.55s tail)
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


def synth_warm_bed() -> np.ndarray:
    bed = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    # Ebmaj7 -> Cm9 -> Abmaj7 -> Bb6 (calm, steady, warm authority)
    cycle = [
        [155.56, 196.00, 233.08, 293.66],
        [130.81, 155.56, 196.00, 233.08],
        [207.65, 261.63, 311.13, 392.00],
        [116.54, 146.83, 174.61, 196.00],
    ]
    bar_len = 4.40
    t = 0.0
    idx = 0
    while t < DURATION_SEC:
        end = min(t + bar_len, DURATION_SEC)
        freqs = cycle[idx % len(cycle)]
        s0, s1 = int(t * SR), min(int(end * SR), N_SAMPLES)
        lt = np.arange(s1 - s0, dtype=np.float32) / SR
        dur = end - t
        env = np.clip(lt / 0.28, 0.0, 1.0) * np.clip((dur - lt) / 0.55, 0.0, 1.0) * (0.55 + 0.45 * np.exp(-lt * 0.42))
        l_ch, r_ch = np.zeros_like(lt), np.zeros_like(lt)
        for i, f in enumerate(freqs):
            det = 1.0 + (0.0017 if i % 2 == 0 else -0.0017)
            l_ch += (np.sin(2 * np.pi * f * lt) + 0.12 * np.sin(2 * np.pi * 2 * f * lt) * np.exp(-lt * 1.5)) * (0.22 / len(freqs))
            r_ch += (np.sin(2 * np.pi * f * det * lt) + 0.12 * np.sin(2 * np.pi * 2 * f * det * lt) * np.exp(-lt * 1.5)) * (0.22 / len(freqs))
        bed[s0:s1, 0] += l_ch * env
        bed[s0:s1, 1] += r_ch * env
        t += bar_len
        idx += 1

    sos_lp = signal.butter(3, 1380, btype="lowpass", fs=SR, output="sos")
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


def sfx_sub(dur: float = 0.25, f0: float = 128.0, f1: float = 42.0) -> np.ndarray:
    t = np.arange(int(dur * SR), dtype=np.float32) / SR
    return np.sin(2 * np.pi * np.cumsum(f0 * np.exp(-t * np.log(f0 / f1) / dur)) / SR) * np.exp(-t * 12.0) * 0.58


def sfx_whoosh(dur: float = 0.20, f_lo: float = 320.0, f_hi: float = 2100.0) -> np.ndarray:
    rng = np.random.default_rng(404)
    n = int(dur * SR)
    sos = signal.butter(2, [f_lo, f_hi], btype="bandpass", fs=SR, output="sos")
    filt = signal.sosfiltfilt(sos, rng.standard_normal(n).astype(np.float32))
    env = np.maximum(0.0, np.sin(np.linspace(0.0, np.pi, n, dtype=np.float32))) ** 1.6
    return (filt * env * 0.40).astype(np.float32)


def sfx_pop(f: float = 500.0, dur: float = 0.09) -> np.ndarray:
    t = np.arange(int(dur * SR), dtype=np.float32) / SR
    return np.sin(2 * np.pi * np.cumsum(f * np.exp(-t * 11.0) + 170.0) / SR) * np.exp(-t * 36.0) * 0.40


def sfx_chime(freqs: list[float], dur: float = 0.68) -> np.ndarray:
    t = np.arange(int(dur * SR), dtype=np.float32) / SR
    out = np.zeros_like(t)
    for i, f in enumerate(freqs):
        out += np.sin(2 * np.pi * f * t) * np.exp(-t * (4.0 + i * 0.8)) * (0.26 / len(freqs))
    return out.astype(np.float32)


def main() -> None:
    vo = load_vo()
    speech_env = env_speech(vo)
    duck = 0.062 + (1.0 - speech_env) * 0.13
    bed_ducked = synth_warm_bed() * duck[:, None]

    mask = speech_env > 0.5
    vm_db = 20.0 * np.log10(float(np.sqrt(np.mean(vo[mask] ** 2) + 1e-12)) / float(np.sqrt(np.mean(bed_ducked[mask] ** 2) + 1e-12)))
    print(f"Pre-master Voice-to-Music separation: {vm_db:.2f} dB (target >= +14 dB)")

    sfx = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    f = lambda fr: fr / 60.0

    # Whisper-locked hits for Quiet Power Part 4
    add_stereo(sfx, sfx_sub(0.24, 128, 42), f(2), gain=0.24)
    add_stereo(sfx, sfx_whoosh(0.20), f(232), gain=0.20)
    add_stereo(sfx, sfx_pop(460), f(360), gain=0.18, pan=-0.15)
    add_stereo(sfx, sfx_whoosh(0.20), f(612), gain=0.22)
    add_stereo(sfx, sfx_chime([523.25, 659.25], 0.55), f(740), gain=0.22)
    add_stereo(sfx, sfx_whoosh(0.20), f(998), gain=0.20)
    add_stereo(sfx, sfx_whoosh(0.20), f(1210), gain=0.22)
    add_stereo(sfx, sfx_chime([466.16, 587.33], 0.65), f(1285), gain=0.24)
    add_stereo(sfx, sfx_whoosh(0.20), f(1555), gain=0.20)
    add_stereo(sfx, sfx_whoosh(0.20), f(1826), gain=0.20)
    add_stereo(sfx, sfx_whoosh(0.20), f(2020), gain=0.22)
    add_stereo(sfx, sfx_pop(540), f(2040), gain=0.16, pan=-0.2)
    add_stereo(sfx, sfx_pop(600), f(2100), gain=0.16)
    add_stereo(sfx, sfx_pop(660), f(2170), gain=0.16, pan=0.2)
    add_stereo(sfx, sfx_chime([466.16, 587.33, 698.46, 932.33], 1.15), f(2252), gain=0.28)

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
    print("\n".join(eb.stderr.splitlines()[-12:]))


if __name__ == "__main__":
    main()
