#!/usr/bin/env python3
"""Build mastered -13.5 LUFS audio for Lifethings Part 11 (warm lo-fi Rhodes bed + tactile SFX + Gemini VO)."""

from __future__ import annotations

import shutil
import subprocess
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy import signal

ROOT = Path(__file__).resolve().parents[3]
VO_MP3 = ROOT / "videos/lifethings-part-11/audio/voiceover_gemini_original.mp3"
OUT_VIDEO_MP3 = ROOT / "videos/lifethings-part-11/audio/master_audio.mp3"
OUT_PUBLIC_MP3 = ROOT / "public/audio/lifethings-part-11/master_audio.mp3"
TMP_DIR = ROOT / "videos/lifethings-part-11/audio/_tmp_mix"

SR = 48000
FPS = 60.0
TOTAL_DURATION = 57.70  # 3462 frames @ 60 FPS
TOTAL_SAMPLES = int(round(TOTAL_DURATION * SR))


def load_vo_wav() -> np.ndarray:
    TMP_DIR.mkdir(parents=True, exist_ok=True)
    vo_wav = TMP_DIR / "vo_48k.wav"
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(VO_MP3),
            "-ar", str(SR), "-ac", "2", "-c:a", "pcm_f32le",
            str(vo_wav),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    data, _ = sf.read(vo_wav, dtype="float32")
    if data.ndim == 1:
        data = np.column_stack([data, data])
    out = np.zeros((TOTAL_SAMPLES, 2), dtype=np.float32)
    n = min(len(data), TOTAL_SAMPLES)
    out[:n] = data[:n]
    return out


def synth_rhodes_bed(n_samples: int, sr: int) -> np.ndarray:
    """Warm, soft lo-fi Rhodes pad progression: Fmaj7 -> Em7 -> Dm7 -> Cmaj7."""
    chords = [
        [174.61, 220.00, 261.63, 329.63],  # Fmaj7
        [164.81, 196.00, 246.94, 293.66],  # Em7
        [146.83, 174.61, 220.00, 261.63],  # Dm7
        [130.81, 164.81, 196.00, 246.94],  # Cmaj7
    ]
    bar_sec = 4.0
    bar_samples = int(bar_sec * sr)
    bed_l = np.zeros(n_samples, dtype=np.float32)
    bed_r = np.zeros(n_samples, dtype=np.float32)

    idx = 0
    chord_i = 0
    while idx < n_samples:
        seg_len = min(bar_samples, n_samples - idx)
        t = np.arange(seg_len, dtype=np.float32) / sr
        env = np.sin(np.pi * np.clip(t / bar_sec, 0, 1)) ** 0.38
        # Gentle attack/decay per chord
        atk = np.minimum(t / 0.14, 1.0)
        rel = np.minimum((bar_sec - t) / 0.35, 1.0)
        shape = env * atk * rel

        notes = chords[chord_i % len(chords)]
        sig_l = np.zeros(seg_len, dtype=np.float32)
        sig_r = np.zeros(seg_len, dtype=np.float32)
        for ni, freq in enumerate(notes):
            # Subtle stereo detune & warm fundamental + soft 2nd harmonic
            trem = 1.0 + 0.08 * np.sin(2.0 * np.pi * (1.8 + ni * 0.25) * t)
            tone_l = np.sin(2.0 * np.pi * (freq * 0.999) * t) + 0.20 * np.sin(2.0 * np.pi * (freq * 2.0) * t)
            tone_r = np.sin(2.0 * np.pi * (freq * 1.001) * t) + 0.18 * np.sin(2.0 * np.pi * (freq * 2.0) * t)
            pan = 0.38 + 0.24 * (ni / max(1, len(notes) - 1))
            sig_l += (1.0 - pan) * tone_l * trem * shape
            sig_r += pan * tone_r * trem * shape

        # Very soft warm sub root
        sub = 0.28 * np.sin(2.0 * np.pi * (notes[0] * 0.5) * t) * shape
        bed_l[idx:idx + seg_len] += (sig_l * 0.22 + sub)
        bed_r[idx:idx + seg_len] += (sig_r * 0.22 + sub)
        idx += bar_samples
        chord_i += 1

    bed = np.column_stack([bed_l, bed_r])

    # Soft low-pass @ 2.2 kHz so it never fights vocal clarity
    sos_lp = signal.butter(4, 2200, btype="low", fs=sr, output="sos")
    bed = signal.sosfiltfilt(sos_lp, bed, axis=0).astype(np.float32)

    # Carve vocal pocket (-4.5 dB around 2.2 kHz)
    b, a = signal.iirpeak(2200.0 / (sr / 2.0), Q=1.4)
    pocket = signal.filtfilt(b, a, bed, axis=0).astype(np.float32)
    bed = bed - 0.38 * pocket

    # Fade in (0.6s) and gentle resolving tail fade (1.6s)
    fi = int(0.6 * sr)
    fo = int(1.6 * sr)
    bed[:fi] *= np.linspace(0, 1, fi, dtype=np.float32)[:, None]
    bed[-fo:] *= np.linspace(1, 0, fo, dtype=np.float32)[:, None]
    return bed


def add_sfx(buf: np.ndarray, sample: np.ndarray, at_frame: int, gain: float = 1.0) -> None:
    start = int(round((at_frame / FPS) * SR))
    if start >= len(buf) or start < 0:
        return
    end = min(len(buf), start + len(sample))
    n = end - start
    if sample.ndim == 1:
        buf[start:end, 0] += sample[:n] * gain
        buf[start:end, 1] += sample[:n] * gain
    else:
        buf[start:end] += sample[:n] * gain


def make_whoosh(dur: float = 0.22, f0: float = 280.0, f1: float = 1400.0) -> np.ndarray:
    n = int(dur * SR)
    rng = np.random.default_rng(42)
    noise = rng.standard_normal(n).astype(np.float32)
    # Band-pass filtered breathy transition swipe
    sos = signal.butter(3, [f0, f1], btype="band", fs=SR, output="sos")
    filtered = signal.sosfilt(sos, noise).astype(np.float32)
    env = np.clip(np.sin(np.pi * np.linspace(0, 1, n, dtype=np.float32)), 0.0, 1.0) ** 1.4
    out = filtered * env
    peak = max(1e-6, float(np.max(np.abs(out))))
    return (out / peak) * 0.45


def make_sticker_pop(freq: float = 520.0, dur: float = 0.085) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    f = freq * (1.0 - 0.55 * (t / dur))
    phase = 2.0 * np.pi * np.cumsum(f) / SR
    tone = np.sin(phase) * np.exp(-t * 36.0)
    click = np.sin(2.0 * np.pi * 1650.0 * t) * np.exp(-t * 140.0) * 0.35
    out = tone + click
    peak = max(1e-6, float(np.max(np.abs(out))))
    return (out / peak) * 0.55


def make_chime(freq: float = 659.25, dur: float = 0.55) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    tone = (
        np.sin(2.0 * np.pi * freq * t) * 0.7
        + np.sin(2.0 * np.pi * (freq * 1.5) * t) * 0.25
        + np.sin(2.0 * np.pi * (freq * 2.0) * t) * 0.12
    )
    env = np.minimum(t / 0.012, 1.0) * np.exp(-t * 5.2)
    out = tone * env
    peak = max(1e-6, float(np.max(np.abs(out))))
    return (out / peak) * 0.38


def make_sub_hit(dur: float = 0.28) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    f = 115.0 * np.exp(-t * 8.0) + 46.0
    phase = 2.0 * np.pi * np.cumsum(f) / SR
    env = np.minimum(t / 0.008, 1.0) * np.exp(-t * 10.5)
    out = np.sin(phase) * env
    peak = max(1e-6, float(np.max(np.abs(out))))
    return (out / peak) * 0.50


def main() -> None:
    vo = load_vo_wav()

    # High-pass VO gently @ 80Hz to clean rumble
    sos_hp = signal.butter(2, 80, btype="high", fs=SR, output="sos")
    vo = signal.sosfiltfilt(sos_hp, vo, axis=0).astype(np.float32)

    # Normalize VO stem gently to target RMS ~ -17 dBFS before mixing
    vo_rms = float(np.sqrt(np.mean(vo ** 2)) + 1e-8)
    target_vo_rms = 10 ** (-17.5 / 20.0)
    vo = vo * (target_vo_rms / vo_rms)

    # Compute smooth speech envelope for ducking BGM (>= +14 dB Voice-to-Music)
    mono_abs = np.abs(vo.mean(axis=1))
    win = int(0.18 * SR)
    kernel = np.ones(win, dtype=np.float32) / win
    env = np.convolve(mono_abs, kernel, mode="same")
    speaking = np.clip((env - 0.012) / 0.04, 0.0, 1.0)

    bed = synth_rhodes_bed(TOTAL_SAMPLES, SR)
    bed_rms = float(np.sqrt(np.mean(bed ** 2)) + 1e-8)
    # Base pause level ~ -29 dBFS; ducked under speech ~ -35 dBFS -> >= +17 dB VTM!
    pause_gain = (10 ** (-29.5 / 20.0)) / bed_rms
    duck_gain = (10 ** (-35.5 / 20.0)) / bed_rms
    dyn_gain = pause_gain * (1.0 - speaking) + duck_gain * speaking
    bed = bed * dyn_gain[:, None]

    # Tactile SFX bus
    sfx = np.zeros((TOTAL_SAMPLES, 2), dtype=np.float32)
    whoosh_up = make_whoosh(0.20, 260, 1500)
    whoosh_soft = make_whoosh(0.18, 220, 1050)
    pop_hi = make_sticker_pop(580, 0.085)
    pop_mid = make_sticker_pop(490, 0.085)
    pop_top = make_sticker_pop(690, 0.09)
    chime_safe = make_chime(659.25, 0.55)
    chime_good = make_chime(783.99, 0.65)
    chime_end = make_chime(523.25, 0.90)
    sub_hit = make_sub_hit(0.26)

    # Scene transition whooshes aligned inside Whisper breath pauses
    for f_tr in [180, 368, 560, 790, 1172, 1498, 1830, 2076, 2322, 2908]:
        add_sfx(sfx, whoosh_soft, f_tr, gain=0.22)

    # Key story beats & kinetic slams
    add_sfx(sfx, pop_mid, 114, gain=0.32)      # "skip"
    add_sfx(sfx, chime_safe, 338, gain=0.20)   # "shower" glow
    add_sfx(sfx, whoosh_up, 480, gain=0.24)    # "turn" flip
    add_sfx(sfx, sub_hit, 744, gain=0.28)      # "shortcut"
    add_sfx(sfx, chime_safe, 1142, gain=0.26)  # "safe."
    add_sfx(sfx, sub_hit, 1451, gain=0.24)     # "warning"

    # Triple rapid sticker stamp beat!
    add_sfx(sfx, pop_mid, 1618, gain=0.40)     # car -> sticker
    add_sfx(sfx, pop_hi, 1702, gain=0.42)      # store -> sticker
    add_sfx(sfx, pop_top, 1799, gain=0.45)     # friend -> sticker

    add_sfx(sfx, pop_hi, 2038, gain=0.28)      # "faster"
    add_sfx(sfx, sub_hit, 2288, gain=0.34)     # "good."
    add_sfx(sfx, chime_good, 2288, gain=0.24)  # "good."
    add_sfx(sfx, pop_mid, 2454, gain=0.22)     # "logos"
    add_sfx(sfx, pop_hi, 2576, gain=0.22)      # "faces"
    add_sfx(sfx, pop_mid, 2735, gain=0.22)     # "snack"
    add_sfx(sfx, sub_hit, 3113, gain=0.30)     # "pause."
    add_sfx(sfx, chime_end, 3396, gain=0.26)   # "five times?"

    mix = vo + bed + sfx
    # Soft tanh ceiling safety before ffmpeg loudnorm
    mix = np.tanh(mix * 1.1) / 1.1

    raw_mix_wav = TMP_DIR / "pre_norm_mix.wav"
    sf.write(raw_mix_wav, mix, SR, subtype="FLOAT")

    OUT_VIDEO_MP3.parent.mkdir(parents=True, exist_ok=True)
    OUT_PUBLIC_MP3.parent.mkdir(parents=True, exist_ok=True)

    # Master to -13.5 LUFS, True Peak -1.0 dBTP (strictly <= -0.5 dBFS)
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(raw_mix_wav),
            "-af", "loudnorm=I=-13.5:TP=-1.0:LRA=7:linear=true,volume=1.0dB,alimiter=limit=0.85:attack=3:release=40:level=disabled",
            "-ar", "48000", "-ac", "2", "-c:a", "libmp3lame", "-b:a", "192k",
            str(OUT_VIDEO_MP3),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    shutil.copy2(OUT_VIDEO_MP3, OUT_PUBLIC_MP3)
    shutil.rmtree(TMP_DIR, ignore_errors=True)
    print(f"Mastered audio written to:\n  {OUT_VIDEO_MP3}\n  {OUT_PUBLIC_MP3}")


if __name__ == "__main__":
    main()
