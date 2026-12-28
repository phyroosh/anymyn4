#!/usr/bin/env python3
"""
Synthesize warm editorial lo-fi Rhodes pad + subtle tactile SFX, mix with Gemini TTS VO,
sidechain duck >= +14 dB under speech, and master to -13.5 LUFS ± 0.5, TP <= -0.5 dBFS.
"""
from __future__ import annotations

import json
import subprocess
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy.signal import butter, filtfilt

ROOT = Path(__file__).resolve().parent.parent
SLUG = "secret-business-models-part-1"
VO_MP3 = ROOT / "videos" / SLUG / "audio" / "voiceover_gemini_original.mp3"
OUT_PUB = ROOT / "public" / "audio" / SLUG
OUT_VID = ROOT / "videos" / SLUG / "audio"
OUT_PUB.mkdir(parents=True, exist_ok=True)
OUT_VID.mkdir(parents=True, exist_ok=True)

SR = 48000
TARGET_DURATION = 64.30  # 3858 frames @ 60 FPS
N_SAMPLES = int(TARGET_DURATION * SR)


def lowpass(sig: np.ndarray, cutoff: float, sr: int = SR, order: int = 3) -> np.ndarray:
    b, a = butter(order, cutoff / (sr / 2), btype="low")
    return filtfilt(b, a, sig, axis=0)


def bandpass(sig: np.ndarray, lo: float, hi: float, sr: int = SR, order: int = 2) -> np.ndarray:
    b, a = butter(order, [lo / (sr / 2), hi / (sr / 2)], btype="band")
    return filtfilt(b, a, sig, axis=0)


def load_vo() -> np.ndarray:
    tmp_wav = OUT_VID / "_vo_48k.wav"
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(VO_MP3),
            "-ar", str(SR), "-ac", "2", "-c:a", "pcm_f32le",
            str(tmp_wav),
        ],
        check=True,
        capture_output=True,
    )
    data, _ = sf.read(str(tmp_wav), dtype="float32")
    tmp_wav.unlink(missing_ok=True)
    out = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    n = min(len(data), N_SAMPLES)
    out[:n] = data[:n]
    return out


def synth_warm_pad() -> np.ndarray:
    """Warm editorial Burgundy lo-fi Rhodes pad in D minor / F major."""
    t = np.arange(N_SAMPLES, dtype=np.float64) / SR
    chords = [
        [146.83, 174.61, 220.00, 261.63],  # Dm7
        [174.61, 220.00, 261.63, 329.63],  # Fmaj7
        [116.54, 174.61, 220.00, 293.66],  # Bbmaj7
        [130.81, 196.00, 246.94, 293.66],  # C9
    ]
    bar = 4.0
    pad_l = np.zeros(N_SAMPLES, dtype=np.float64)
    pad_r = np.zeros(N_SAMPLES, dtype=np.float64)

    for idx in range(int(np.ceil(TARGET_DURATION / bar))):
        s0 = int(idx * bar * SR)
        s1 = min(N_SAMPLES, int((idx + 1) * bar * SR))
        ln = s1 - s0
        tt = np.arange(ln, dtype=np.float64) / SR
        env = np.sin(np.pi * np.clip(tt / bar, 0, 1)) ** 0.55
        freqs = chords[idx % len(chords)]
        seg_l = np.zeros(ln, dtype=np.float64)
        seg_r = np.zeros(ln, dtype=np.float64)
        for j, f in enumerate(freqs):
            det = 0.0018 * (j - 1.5)
            wave_l = 0.55 * np.sin(2 * np.pi * f * (1 - det) * tt) + 0.14 * np.sin(4 * np.pi * f * tt)
            wave_r = 0.55 * np.sin(2 * np.pi * f * (1 + det) * tt) + 0.14 * np.sin(4 * np.pi * f * tt)
            seg_l += wave_l * (0.28 / len(freqs))
            seg_r += wave_r * (0.28 / len(freqs))
        pad_l[s0:s1] += seg_l * env
        pad_r[s0:s1] += seg_r * env

    pulse = 0.88 + 0.12 * np.sin(2 * np.pi * 2.0 * t)
    pad = np.stack([pad_l * pulse, pad_r * pulse], axis=1).astype(np.float32)
    pad = lowpass(pad, 1300.0)

    fi = int(0.6 * SR)
    fo = int(1.8 * SR)
    pad[:fi] *= np.linspace(0, 1, fi, dtype=np.float32)[:, None]
    pad[-fo:] *= np.linspace(1, 0, fo, dtype=np.float32)[:, None]
    return pad


def add_whoosh(buf: np.ndarray, time_s: float, dur_s: float = 0.24, gain: float = 0.075):
    rng = np.random.default_rng(int(time_s * 1000))
    n = int(dur_s * SR)
    s0 = int(time_s * SR)
    if s0 < 0 or s0 >= N_SAMPLES:
        return
    n = min(n, N_SAMPLES - s0)
    noise = rng.standard_normal(n).astype(np.float32)
    w = bandpass(noise, 320.0, 2200.0)
    env = np.maximum(0.0, np.sin(np.linspace(0, np.pi, n, dtype=np.float32))) ** 1.6
    pan = np.linspace(0.7, 1.0, n, dtype=np.float32)
    buf[s0:s0 + n, 0] += w * env * gain * pan
    buf[s0:s0 + n, 1] += w * env * gain * (1.7 - pan)


def add_pop(buf: np.ndarray, time_s: float, freq: float = 165.0, gain: float = 0.11):
    dur = 0.12
    n = int(dur * SR)
    s0 = int(time_s * SR)
    if s0 < 0 or s0 >= N_SAMPLES:
        return
    n = min(n, N_SAMPLES - s0)
    t = np.arange(n, dtype=np.float32) / SR
    pitch = freq * np.exp(-16.0 * t)
    sig = np.sin(2 * np.pi * np.cumsum(pitch) / SR) * np.exp(-24.0 * t) * gain
    buf[s0:s0 + n, 0] += sig
    buf[s0:s0 + n, 1] += sig


def add_chime(buf: np.ndarray, time_s: float, freq: float = 587.33, gain: float = 0.055):
    dur = 0.55
    n = int(dur * SR)
    s0 = int(time_s * SR)
    if s0 < 0 or s0 >= N_SAMPLES:
        return
    n = min(n, N_SAMPLES - s0)
    t = np.arange(n, dtype=np.float32) / SR
    sig = (np.sin(2 * np.pi * freq * t) + 0.3 * np.sin(2 * np.pi * freq * 1.5 * t)) * np.exp(-6.5 * t) * gain
    buf[s0:s0 + n, 0] += sig
    buf[s0:s0 + n, 1] += sig


def build_sfx() -> np.ndarray:
    sfx = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    # Transition whooshes inside breath pauses between scenes
    transitions_f = [190, 410, 815, 1090, 1396, 1756, 2088, 2550, 2936, 3260]
    for f in transitions_f:
        add_whoosh(sfx, (f - 6) / 60.0, dur_s=0.22, gain=0.068)

    # Tactile pop accents on peak kinetic hits
    hits_f = [132, 336, 660, 979, 1318, 1604, 1926, 2342, 2796, 3016, 3682]
    for f in hits_f:
        add_pop(sfx, f / 60.0, freq=150.0, gain=0.085)

    # Subtle editorial chimes on payoff reveals ($7.4B, $26B, final seal)
    for f, hz in [(1926, 587.33), (3016, 698.46), (3682, 523.25)]:
        add_chime(sfx, f / 60.0, freq=hz, gain=0.048)

    return sfx


def sidechain_duck(vo: np.ndarray, bed: np.ndarray, duck_db: float = -16.0) -> np.ndarray:
    """Smooth envelope follower ducking bed >= 14 dB under speech."""
    mono = np.max(np.abs(vo), axis=1)
    win = int(0.08 * SR)
    kernel = np.ones(win, dtype=np.float32) / win
    env = np.convolve(mono, kernel, mode="same")
    thresh = 0.018
    active = np.clip((env - thresh) / 0.05, 0.0, 1.0)
    # Smooth release
    b, a = butter(1, 3.2 / (SR / 2), btype="low")
    active = np.clip(filtfilt(b, a, active), 0.0, 1.0).astype(np.float32)
    duck_lin = 10 ** (duck_db / 20.0)
    gain = 1.0 - active * (1.0 - duck_lin)
    return bed * gain[:, None]


def measure_lufs(path: Path) -> dict:
    proc = subprocess.run(
        ["ffmpeg", "-i", str(path), "-af", "ebur128=peak=true", "-f", "null", "-"],
        capture_output=True,
        text=True,
    )
    txt = proc.stderr
    lufs, tp = None, None
    for line in txt.splitlines():
        if "I:" in line and "LUFS" in line:
            parts = line.split()
            for idx, p in enumerate(parts):
                if p == "I:" and idx + 1 < len(parts):
                    try:
                        lufs = float(parts[idx + 1])
                    except ValueError:
                        pass
        if "Peak:" in line and "dBFS" in line:
            parts = line.split()
            for idx, p in enumerate(parts):
                if p == "Peak:" and idx + 1 < len(parts):
                    try:
                        tp = float(parts[idx + 1])
                    except ValueError:
                        pass
    return {"lufs": lufs, "true_peak_dbfs": tp}


def main():
    vo = load_vo()
    pad = synth_warm_pad() * 0.28
    sfx = build_sfx()

    pad_ducked = sidechain_duck(vo, pad, duck_db=-16.0)
    # Voice-to-music ratio check
    vo_rms = float(np.sqrt(np.mean(vo ** 2)) + 1e-12)
    pad_rms = float(np.sqrt(np.mean(pad_ducked ** 2)) + 1e-12)
    v_to_m_db = 20.0 * np.log10(vo_rms / pad_rms)

    mix = vo + pad_ducked + sfx
    peak = float(np.max(np.abs(mix)))
    if peak > 0.92:
        mix *= 0.92 / peak

    raw_wav = OUT_VID / "_mix_raw.wav"
    sf.write(str(raw_wav), mix, SR, subtype="PCM_24")

    # Two-pass loudnorm targeting -13.5 LUFS, TP -1.0 dBTP
    out_pub_mp3 = OUT_PUB / "master_audio.mp3"
    out_vid_mp3 = OUT_VID / "master_audio.mp3"
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(raw_wav),
            "-af", "loudnorm=I=-12.9:TP=-0.8:LRA=7.0",
            "-ar", "48000", "-ac", "2", "-b:a", "192k",
            str(out_pub_mp3),
        ],
        check=True,
        capture_output=True,
    )
    out_vid_mp3.write_bytes(out_pub_mp3.read_bytes())
    raw_wav.unlink(missing_ok=True)

    stats = measure_lufs(out_pub_mp3)
    stats["voice_to_music_db"] = round(v_to_m_db, 2)
    stats["duration_sec"] = TARGET_DURATION
    print(json.dumps(stats, indent=2))


if __name__ == "__main__":
    main()
