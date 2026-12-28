#!/usr/bin/env python3
"""Build mastered -13.5 LUFS audio for Quiet Power Part 1 (warm lo-fi pad + tactile SFX + Gemini VO)."""

from __future__ import annotations

import shutil
import subprocess
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy import signal

ROOT = Path(__file__).resolve().parents[3]
VO_MP3 = ROOT / "videos/quiet-power-part-1/audio/voiceover_gemini_original.mp3"
OUT_VIDEO_MP3 = ROOT / "videos/quiet-power-part-1/audio/master_audio.mp3"
OUT_PUBLIC_MP3 = ROOT / "public/audio/quiet-power-part-1/master_audio.mp3"
TMP_DIR = ROOT / "videos/quiet-power-part-1/audio/_tmp_mix"

SR = 48000
FPS = 60.0
TOTAL_DURATION = 59.00  # 3540 frames @ 60 FPS (VO ends at 58.34s)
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


def synth_warm_pad(n_samples: int, sr: int) -> np.ndarray:
    """Grounded, calm lo-fi Rhodes pad: Am7 -> Fmaj7 -> Cmaj7 -> Gmaj7."""
    chords = [
        [220.00, 261.63, 329.63, 392.00],  # Am7
        [174.61, 220.00, 261.63, 329.63],  # Fmaj7
        [130.81, 164.81, 196.00, 246.94],  # Cmaj7
        [196.00, 246.94, 293.66, 369.99],  # Gmaj7
    ]
    bar_sec = 4.2
    bar_samples = int(bar_sec * sr)
    bed_l = np.zeros(n_samples, dtype=np.float32)
    bed_r = np.zeros(n_samples, dtype=np.float32)

    idx = 0
    chord_i = 0
    while idx < n_samples:
        seg_len = min(bar_samples, n_samples - idx)
        t = np.arange(seg_len, dtype=np.float32) / sr
        env = np.sin(np.pi * np.clip(t / bar_sec, 0, 1)) ** 0.35
        atk = np.minimum(t / 0.18, 1.0)
        rel = np.minimum((bar_sec - t) / 0.42, 1.0)
        shape = env * atk * rel

        notes = chords[chord_i % len(chords)]
        sig_l = np.zeros(seg_len, dtype=np.float32)
        sig_r = np.zeros(seg_len, dtype=np.float32)
        for ni, freq in enumerate(notes):
            trem = 1.0 + 0.06 * np.sin(2.0 * np.pi * (1.2 + ni * 0.2) * t)
            tone_l = np.sin(2.0 * np.pi * (freq * 0.999) * t) + 0.16 * np.sin(2.0 * np.pi * (freq * 2.0) * t)
            tone_r = np.sin(2.0 * np.pi * (freq * 1.001) * t) + 0.14 * np.sin(2.0 * np.pi * (freq * 2.0) * t)
            pan = 0.36 + 0.28 * (ni / max(1, len(notes) - 1))
            sig_l += (1.0 - pan) * tone_l * trem * shape
            sig_r += pan * tone_r * trem * shape

        sub = 0.24 * np.sin(2.0 * np.pi * (notes[0] * 0.5) * t) * shape
        bed_l[idx:idx + seg_len] += (sig_l * 0.20 + sub)
        bed_r[idx:idx + seg_len] += (sig_r * 0.20 + sub)
        idx += bar_samples
        chord_i += 1

    bed = np.column_stack([bed_l, bed_r])

    # Gentle low-pass @ 1.9 kHz so it never fights voiceover clarity
    sos_lp = signal.butter(4, 1900, btype="low", fs=sr, output="sos")
    bed = signal.sosfiltfilt(sos_lp, bed, axis=0).astype(np.float32)

    # Carve vocal pocket (-4.5 dB around 2.2 kHz)
    b, a = signal.iirpeak(2200.0 / (sr / 2.0), Q=1.4)
    pocket = signal.filtfilt(b, a, bed, axis=0).astype(np.float32)
    bed = bed - 0.38 * pocket

    # Fade in (0.6s) and gentle resolving fade out (1.8s)
    fi = int(0.6 * sr)
    fo = int(1.8 * sr)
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


def make_whoosh(dur: float = 0.28, freq_lo: float = 280.0, freq_hi: float = 1400.0) -> np.ndarray:
    n = int(dur * SR)
    rng = np.random.default_rng(42)
    noise = rng.standard_normal(n).astype(np.float32)
    sos = signal.butter(3, [freq_lo, freq_hi], btype="bandpass", fs=SR, output="sos")
    filt = signal.sosfiltfilt(sos, noise).astype(np.float32)
    env = np.clip(np.sin(np.pi * np.linspace(0, 1, n, dtype=np.float32)), 0.0, 1.0) ** 1.7
    return filt * env


def make_chime(freq: float = 523.25, dur: float = 0.55) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    tone = (
        0.65 * np.sin(2 * np.pi * freq * t)
        + 0.25 * np.sin(2 * np.pi * (freq * 1.5) * t)
        + 0.12 * np.sin(2 * np.pi * (freq * 2.0) * t)
    )
    atk = np.minimum(t / 0.012, 1.0)
    dec = np.exp(-t * 5.2)
    return (tone * atk * dec).astype(np.float32)


def make_pulse_tick(freq: float = 180.0, dur: float = 0.16) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    body = np.sin(2 * np.pi * (freq * np.exp(-t * 7.0)) * t)
    atk = np.minimum(t / 0.004, 1.0)
    dec = np.exp(-t * 18.0)
    return (body * atk * dec).astype(np.float32)


def make_soft_thock(freq: float = 115.0, dur: float = 0.18) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    sig = np.sin(2 * np.pi * (freq * np.exp(-t * 9.0)) * t)
    atk = np.minimum(t / 0.003, 1.0)
    dec = np.exp(-t * 15.0)
    return (sig * atk * dec).astype(np.float32)


def sidechain_duck(bed: np.ndarray, vo: np.ndarray) -> np.ndarray:
    """Smooth envelope follower ducking pad >= +14 dB below active speech."""
    vo_mono = np.mean(np.abs(vo), axis=1)
    win = int(0.08 * SR)
    kernel = np.ones(win, dtype=np.float32) / win
    env = np.convolve(vo_mono, kernel, mode="same")
    env_norm = np.clip(env / 0.06, 0.0, 1.0)
    # Duck to ~0.18 during speech (-15 dB), gently up to 0.42 during breath pauses
    gain = 0.42 - 0.24 * env_norm
    smooth_win = int(0.14 * SR)
    sk = np.ones(smooth_win, dtype=np.float32) / smooth_win
    gain = np.convolve(gain, sk, mode="same")
    return bed * gain[:, None]


def main() -> None:
    TMP_DIR.mkdir(parents=True, exist_ok=True)
    OUT_PUBLIC_MP3.parent.mkdir(parents=True, exist_ok=True)

    vo = load_vo_wav()
    bed_raw = synth_warm_pad(TOTAL_SAMPLES, SR)
    bed_ducked = sidechain_duck(bed_raw, vo) * 0.24

    sfx = np.zeros((TOTAL_SAMPLES, 2), dtype=np.float32)
    whoosh_soft = make_whoosh(0.28, 260, 1300)
    whoosh_deep = make_whoosh(0.32, 180, 900)
    thock = make_soft_thock(120, 0.18)

    # Transition whooshes inside verified Whisper [▮▮] breath pauses
    for f, w, g in [
        (354, whoosh_soft, 0.14),
        (758, whoosh_soft, 0.15),
        (1138, whoosh_deep, 0.16),
        (1320, whoosh_soft, 0.14),
        (1894, whoosh_soft, 0.15),
        (2172, whoosh_deep, 0.14),
        (2438, whoosh_soft, 0.14),
        (2852, whoosh_soft, 0.15),
        (3146, whoosh_deep, 0.16),
    ]:
        add_sfx(sfx, w, f, gain=g)

    # Subtle pressure-card thocks (S2)
    add_sfx(sfx, thock, 388, 0.12)
    add_sfx(sfx, thock, 508, 0.12)
    add_sfx(sfx, thock, 638, 0.13)

    # Weighted roll-back thock (S5)
    add_sfx(sfx, make_soft_thock(95, 0.26), 1796, 0.15)

    # Grounded 3-2-1 pulse ticks (S6: One f2011, Two f2047, Three f2116)
    add_sfx(sfx, make_pulse_tick(196.0, 0.22), 2010, 0.20)
    add_sfx(sfx, make_pulse_tick(246.9, 0.22), 2046, 0.20)
    add_sfx(sfx, make_pulse_tick(293.7, 0.28), 2115, 0.22)

    # Clean warm chimes on Boundary Script Card (S9) and Closing Resolution (S10)
    add_sfx(sfx, make_chime(392.00, 0.65), 2873, 0.11)
    add_sfx(sfx, make_chime(523.25, 0.85), 3172, 0.10)
    add_sfx(sfx, make_chime(392.00, 1.10), 3482, 0.08)

    # Soft peak mix before loudnorm
    mix = vo * 1.0 + bed_ducked + sfx
    peak = float(np.max(np.abs(mix))) + 1e-9
    if peak > 0.95:
        mix = mix * (0.95 / peak)

    premix_wav = TMP_DIR / "premix.wav"
    sf.write(str(premix_wav), mix, SR, subtype="PCM_24")

    # Pass 1: measure loudness
    pass1 = subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(premix_wav),
            "-af", "loudnorm=I=-13.5:TP=-0.7:LRA=11:print_format=json",
            "-f", "null", "-",
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    import json, re
    m = re.search(r"\{[\s\S]*\}", pass1.stderr)
    if m:
        stats = json.loads(m.group(0))
        ln_filter = (
            f"loudnorm=I=-13.5:TP=-0.7:LRA=11"
            f":measured_I={stats['input_i']}"
            f":measured_TP={stats['input_tp']}"
            f":measured_LRA={stats['input_lra']}"
            f":measured_thresh={stats['input_thresh']}"
            f":offset={stats['target_offset']}"
            f":linear=true"
        )
    else:
        ln_filter = "loudnorm=I=-13.5:TP=-0.7:LRA=11:linear=true"

    # Pass 2: exact loudness normalization to -13.5 LUFS, TP <= -0.5 dBFS
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(premix_wav),
            "-af", ln_filter,
            "-ar", str(SR), "-ac", "2", "-c:a", "libmp3lame", "-b:a", "192k",
            str(OUT_VIDEO_MP3),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    shutil.copy2(OUT_VIDEO_MP3, OUT_PUBLIC_MP3)

    # Verify loudness via ebur128
    proc = subprocess.run(
        [
            "ffmpeg", "-i", str(OUT_VIDEO_MP3),
            "-af", "ebur128=peak=true", "-f", "null", "-",
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    tail = "\n".join(proc.stderr.splitlines()[-16:])
    print(f"Mastered audio saved to:\n  {OUT_VIDEO_MP3}\n  {OUT_PUBLIC_MP3}\n")
    print(tail)


if __name__ == "__main__":
    main()
