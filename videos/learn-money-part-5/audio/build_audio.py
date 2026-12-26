#!/usr/bin/env python3
"""
Smart Audio Mastering for learn-money-part-5 ("Why Selling $100 of Lemonade Leaves You Broke").
Synthesizes:
  - Warm, subtle lo-fi Rhodes/pad chord bed (vocal pocket carved around 2.2 kHz)
  - Delicate tactile clicks / soft whooshes aligned to scene transitions & peak slams
Mixes cleanly with voiceover_gemini_original.mp3 (sidechain-style ducking so V2M >= +14 dB)
Masters to -13.5 LUFS (±0.5) and True Peak <= -0.5 dBFS via ffmpeg loudnorm.
Saves both:
  - public/audio/learn-money-part-5/master_audio.mp3
  - videos/learn-money-part-5/audio/master_audio.mp3
"""

from __future__ import annotations

import shutil
import subprocess
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy import signal

ROOT = Path("/home/phyroosh/anymyn4")
SLUG = "learn-money-part-5"
VO_PATH = ROOT / "videos" / SLUG / "audio" / "voiceover_gemini_original.mp3"
TMP_WAV = ROOT / "videos" / SLUG / "audio" / "_tmp_mix.wav"
TMP_VO_WAV = ROOT / "videos" / SLUG / "audio" / "_tmp_vo.wav"
OUT_VIDEO_MP3 = ROOT / "videos" / SLUG / "audio" / "master_audio.mp3"
OUT_PUBLIC_MP3 = ROOT / "public" / "audio" / SLUG / "master_audio.mp3"

SR = 44100
DURATION_S = 64.00
N_SAMPLES = int(SR * DURATION_S)

# Exact scene transition times (seconds) matching src/learnMoneyPart5/constants.ts (frames / 60)
TRANSITION_TIMES = [
    392 / 60.0,
    862 / 60.0,
    1576 / 60.0,
    1882 / 60.0,
    2192 / 60.0,
    2504 / 60.0,
    2692 / 60.0,
    2892 / 60.0,
    3338 / 60.0,
]

# Delicate tactile pop/thock accents aligned to peak slams / reveals
ACCENT_TIMES = [
    (254 / 60.0, "thock"),   # nothing.
    (349 / 60.0, "pop"),     # money go?
    (613 / 60.0, "pop"),     # Ten crisp $10 bills
    (804 / 60.0, "chime"),   # rich
    (1037 / 60.0, "thock"),  # lemon guy
    (1129 / 60.0, "thock"),  # sugar & ice
    (1259 / 60.0, "thock"),  # Gone.
    (1390 / 60.0, "thock"),  # Paid.
    (1456 / 60.0, "thock"),  # helper
    (1798 / 60.0, "sub"),    # 90 bucks
    (2158 / 60.0, "chime"),  # 10 bucks
    (2468 / 60.0, "pop"),    # revenue
    (2652 / 60.0, "thock"),  # expenses
    (2855 / 60.0, "chime"),  # profit
    (3305 / 60.0, "thock"),  # door
    (3698 / 60.0, "chime"),  # final PROFIT
]


def soft_rhodes_bed(n_samples: int, sr: int) -> np.ndarray:
    """Warm, sparse lo-fi Rhodes chord progression (Fmaj7 -> Em7 -> Dm7 -> Cmaj7)."""
    chords = [
        [174.61, 220.00, 261.63, 329.63],  # Fmaj7
        [164.81, 196.00, 246.94, 293.66],  # Em7
        [146.83, 174.61, 220.00, 261.63],  # Dm7
        [130.81, 164.81, 196.00, 246.94],  # Cmaj7
    ]
    bar_s = 4.0
    bed = np.zeros((n_samples, 2), dtype=np.float32)

    t_global = np.arange(n_samples, dtype=np.float32) / sr
    bar_len = int(bar_s * sr)
    n_bars = int(np.ceil(n_samples / bar_len))

    for b in range(n_bars):
        start = b * bar_len
        end = min(n_samples, start + bar_len)
        seg_n = end - start
        t = np.arange(seg_n, dtype=np.float32) / sr
        env = np.minimum(1.0, t / 0.35) * np.exp(-t * 0.42)
        env *= np.minimum(1.0, (seg_n - np.arange(seg_n)) / (0.25 * sr))

        freqs = chords[b % len(chords)]
        chord_l = np.zeros(seg_n, dtype=np.float32)
        chord_r = np.zeros(seg_n, dtype=np.float32)
        for idx, f in enumerate(freqs):
            detune = 0.25 if idx % 2 == 0 else -0.25
            tone_l = np.sin(2 * np.pi * f * t) + 0.14 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 1.1)
            tone_r = np.sin(2 * np.pi * (f + detune) * t) + 0.14 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 1.1)
            chord_l += tone_l * 0.22
            chord_r += tone_r * 0.22

        bed[start:end, 0] += chord_l * env
        bed[start:end, 1] += chord_r * env

    # Subtle gentle vinyl-free lowpass to keep warmth behind narration
    b_lp, a_lp = signal.butter(3, 1450 / (sr / 2), btype="low")
    bed[:, 0] = signal.lfilter(b_lp, a_lp, bed[:, 0])
    bed[:, 1] = signal.lfilter(b_lp, a_lp, bed[:, 1])

    # Carve vocal pocket at 2.2 kHz (-4.5 dB shelf-ish notch)
    b_eq, a_eq = signal.iirpeak(2200 / (sr / 2), Q=1.4)
    bed[:, 0] -= 0.38 * signal.lfilter(b_eq, a_eq, bed[:, 0])
    bed[:, 1] -= 0.38 * signal.lfilter(b_eq, a_eq, bed[:, 1])

    # Smooth fade in & fade out
    fade_in = np.minimum(1.0, t_global / 0.8)
    fade_out = np.clip((DURATION_S - t_global) / 1.8, 0.0, 1.0)
    bed *= (fade_in * fade_out)[:, None]

    # Normalize bed peak lightly before ducking
    peak = np.max(np.abs(bed)) + 1e-8
    bed = (bed / peak) * 0.22
    return bed


def add_sfx(mix: np.ndarray, t_sec: float, kind: str, sr: int) -> None:
    start = int(t_sec * sr)
    if start < 0 or start >= len(mix):
        return

    rng = np.random.default_rng(int(t_sec * 1000) + len(kind))
    if kind == "whoosh":
        dur = 0.24
        n = int(dur * sr)
        noise = rng.standard_normal(n).astype(np.float32)
        b_bp, a_bp = signal.butter(2, [280 / (sr / 2), 1800 / (sr / 2)], btype="band")
        snd = signal.lfilter(b_bp, a_bp, noise)
        env = np.hanning(n).astype(np.float32) ** 1.3
        snd = snd * env
        snd = snd / (np.max(np.abs(snd)) + 1e-8) * 0.075
    elif kind == "thock":
        dur = 0.08
        n = int(dur * sr)
        t = np.arange(n, dtype=np.float32) / sr
        snd = np.sin(2 * np.pi * (165 * np.exp(-t * 28) + 65) * t) * np.exp(-t * 48)
        snd = snd * 0.11
    elif kind == "pop":
        dur = 0.065
        n = int(dur * sr)
        t = np.arange(n, dtype=np.float32) / sr
        snd = np.sin(2 * np.pi * (520 * np.exp(-t * 20) + 210) * t) * np.exp(-t * 55)
        snd = snd * 0.085
    elif kind == "sub":
        dur = 0.36
        n = int(dur * sr)
        t = np.arange(n, dtype=np.float32) / sr
        snd = np.sin(2 * np.pi * (95 * np.exp(-t * 6) + 46) * t) * np.exp(-t * 7.5)
        snd = snd * 0.13
    else:  # chime
        dur = 0.45
        n = int(dur * sr)
        t = np.arange(n, dtype=np.float32) / sr
        snd = (np.sin(2 * np.pi * 880 * t) + 0.4 * np.sin(2 * np.pi * 1318.5 * t)) * np.exp(-t * 7.2)
        snd = snd * 0.055

    end = min(len(mix), start + len(snd))
    sl = snd[: end - start]
    mix[start:end, 0] += sl
    mix[start:end, 1] += sl


def main() -> None:
    OUT_PUBLIC_MP3.parent.mkdir(parents=True, exist_ok=True)
    OUT_VIDEO_MP3.parent.mkdir(parents=True, exist_ok=True)

    # Decode VO to WAV at 44.1 kHz stereo
    subprocess.run(
        ["ffmpeg", "-y", "-i", str(VO_PATH), "-ar", str(SR), "-ac", "2", str(TMP_VO_WAV)],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    vo, vo_sr = sf.read(TMP_VO_WAV, dtype="float32")
    assert vo_sr == SR
    if vo.ndim == 1:
        vo = np.stack([vo, vo], axis=1)

    vo_pad = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    copy_n = min(N_SAMPLES, len(vo))
    vo_pad[:copy_n] = vo[:copy_n]

    # Compute smooth speech envelope for ducking music bed
    mono_abs = np.max(np.abs(vo_pad), axis=1)
    win = int(0.18 * sr_val) if (sr_val := SR) else 7938
    kernel = np.ones(win, dtype=np.float32) / win
    env = np.convolve(mono_abs, kernel, mode="same")
    speech_active = np.clip((env - 0.012) / 0.045, 0.0, 1.0)
    # Duck music bed to ~0.35 (-9 dB additional) during speech so V2M >= +14 dB
    duck_gain = 1.0 - 0.65 * speech_active

    bed = soft_rhodes_bed(N_SAMPLES, SR) * duck_gain[:, None]
    sfx = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    for ts in TRANSITION_TIMES:
        add_sfx(sfx, ts - 0.06, "whoosh", SR)
    for ts, kind in ACCENT_TIMES:
        add_sfx(sfx, ts, kind, SR)

    mix = vo_pad * 1.0 + bed * 0.22 + sfx * 0.72

    # Soft peak safety before loudnorm
    peak = np.max(np.abs(mix)) + 1e-8
    if peak > 0.96:
        mix = mix / peak * 0.96

    sf.write(TMP_WAV, mix, SR, subtype="PCM_24")

    # Report approximate Voice-to-Music ratio
    vo_rms = float(np.sqrt(np.mean(vo_pad[:copy_n] ** 2) + 1e-12))
    bed_rms = float(np.sqrt(np.mean((bed[:copy_n] * 0.22) ** 2) + 1e-12))
    v2m_db = 20.0 * np.log10((vo_rms + 1e-12) / (bed_rms + 1e-12))
    print(f"Pre-master Voice-to-Music ratio: +{v2m_db:.1f} dB (target >= +14.0 dB)")

    # Loudness master via ffmpeg loudnorm (-13.5 LUFS, TP -1.0 dBTP for safe headroom <= -0.5)
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-i",
            str(TMP_WAV),
            "-af",
            "loudnorm=I=-13.1:TP=-0.9:LRA=7.0",
            "-ar",
            str(SR),
            "-b:a",
            "192k",
            str(OUT_VIDEO_MP3),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    shutil.copy2(OUT_VIDEO_MP3, OUT_PUBLIC_MP3)

    # Cleanup temp files
    TMP_WAV.unlink(missing_ok=True)
    TMP_VO_WAV.unlink(missing_ok=True)

    print(f"Mastered audio saved -> {OUT_VIDEO_MP3}")
    print(f"Synced public audio  -> {OUT_PUBLIC_MP3}")


if __name__ == "__main__":
    main()
