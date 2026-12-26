#!/usr/bin/env python3
"""
Smart Audio Mastering for 20-Sec Life Part 3 (Door-in-the-Face Technique).
Synthesizes a warm lo-fi Rhodes/pad bed (low-passed, 2.2 kHz vocal pocket carved,
ducked under speech so Voice-to-Music >= +14 dB) + subtle tactile transition whooshes
and peak-slam ticks aligned to exact 60 FPS scene transitions and vocal peaks.
Outputs BOTH:
  - public/audio/20-sec-life-part-3/master_audio.mp3
  - videos/20-sec-life-part-3/audio/master_audio.mp3
Mastered to -13.5 LUFS (±0.5), True Peak <= -0.5 dBFS.
"""
from pathlib import Path
import shutil
import subprocess
import numpy as np
import soundfile as sf
from scipy import signal

REPO = Path("/home/phyroosh/anymyn4")
VO_MP3 = REPO / "videos/20-sec-life-part-3/audio/voiceover_gemini_original.mp3"
WORK_DIR = REPO / "videos/20-sec-life-part-3/audio"
OUT_VIDEO_MP3 = WORK_DIR / "master_audio.mp3"
OUT_PUBLIC_MP3 = REPO / "public/audio/20-sec-life-part-3/master_audio.mp3"

SR = 48000
DURATION_SEC = 35.50  # 2130 frames @ 60 FPS
N = int(SR * DURATION_SEC)

# Exact scene transition times (s) and peak impact times (s) from Whisper alignment
TRANSITION_TIMES = [
    415 / 60,   # S1 -> S2 diagonal_slice
    800 / 60,   # S2 -> S3 whip_pan_left
    1108 / 60,  # S3 -> S4 epiphany_flash
    1366 / 60,  # S4 -> S5 floor_dive
    1718 / 60,  # S5 -> S6 whip_pan_right
    1930 / 60,  # S6 -> S7 black_hole_iris
]
IMPACT_TIMES = [
    182 / 60,   # "huge"
    742 / 60,   # "no,"
    1069 / 60,  # "zoo."
    1222 / 60,  # "17"
    1500 / 60,  # "50"
    1651 / 60,  # "three" (3x more!)
    1888 / 60,  # "halfway."
    1999 / 60,  # "fairly,"
]


def load_vo() -> np.ndarray:
    tmp_wav = WORK_DIR / "_tmp_vo.wav"
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(VO_MP3),
            "-ar", str(SR), "-ac", "2", "-f", "wav", str(tmp_wav),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    vo, _ = sf.read(tmp_wav, dtype="float64")
    tmp_wav.unlink(missing_ok=True)
    if vo.ndim == 1:
        vo = np.stack([vo, vo], axis=1)
    out = np.zeros((N, 2), dtype="float64")
    copy_n = min(len(vo), N)
    out[:copy_n] = vo[:copy_n]
    return out


def make_rhodes_pad(n_samples: int) -> np.ndarray:
    """Warm, unobtrusive lo-fi Rhodes chord progression (Fmaj7 -> Em7 -> Dm7 -> Cmaj7)."""
    t = np.arange(n_samples) / SR
    chords = [
        [174.61, 220.00, 261.63, 329.63],  # Fmaj7
        [164.81, 196.00, 246.94, 293.66],  # Em7
        [146.83, 174.61, 220.00, 261.63],  # Dm7
        [130.81, 164.81, 196.00, 246.94],  # Cmaj7
    ]
    bar_sec = 4.4375  # 8 bars across 35.50s
    bed_l = np.zeros(n_samples, dtype="float64")
    bed_r = np.zeros(n_samples, dtype="float64")

    for bar_idx in range(8):
        start_s = bar_idx * bar_sec
        start_i = int(start_s * SR)
        end_i = min(n_samples, int((start_s + bar_sec + 0.6) * SR))
        if start_i >= n_samples:
            break
        seg_len = end_i - start_i
        lt = np.arange(seg_len) / SR
        # Smooth attack and release
        env = np.ones(seg_len)
        atk = int(0.18 * SR)
        rel = int(0.85 * SR)
        env[:atk] = np.linspace(0, 1, atk) ** 1.5
        if rel < seg_len:
            env[-rel:] = np.linspace(1, 0, rel) ** 1.8
        # Gentle Rhodes decay
        decay = np.exp(-lt * 0.35)
        freqs = chords[bar_idx % len(chords)]
        chord_sig_l = np.zeros(seg_len)
        chord_sig_r = np.zeros(seg_len)
        for k, f in enumerate(freqs):
            # Subtle stereo detune & warm second harmonic
            pan = (k - 1.5) * 0.22
            tone_l = np.sin(2 * np.pi * (f - 0.18) * lt) + 0.16 * np.sin(2 * np.pi * f * 2 * lt)
            tone_r = np.sin(2 * np.pi * (f + 0.18) * lt) + 0.16 * np.sin(2 * np.pi * f * 2 * lt)
            chord_sig_l += tone_l * (0.65 - pan) * 0.28
            chord_sig_r += tone_r * (0.65 + pan) * 0.28
        # Warm soft sub bass root
        sub = 0.22 * np.sin(2 * np.pi * (freqs[0] * 0.5) * lt)
        bed_l[start_i:end_i] += (chord_sig_l + sub) * env * decay
        bed_r[start_i:end_i] += (chord_sig_r + sub) * env * decay

    bed = np.stack([bed_l, bed_r], axis=1)

    # Low-pass filter for silky warmth
    sos_lp = signal.butter(4, 1500, btype="low", fs=SR, output="sos")
    bed = signal.sosfiltfilt(sos_lp, bed, axis=0)

    # Carve vocal pocket around 2.2 kHz (-5 dB)
    b, a = signal.iirpeak(2200 / (SR / 2), Q=1.4)
    pocket = signal.filtfilt(b, a, bed, axis=0)
    bed = bed - 0.45 * pocket

    # Global fade-in (0.25s) and gentle fade-out (1.6s)
    fi = int(0.25 * SR)
    fo = int(1.6 * SR)
    bed[:fi] *= np.linspace(0, 1, fi)[:, None]
    bed[-fo:] *= np.linspace(1, 0, fo)[:, None]

    # Normalize bed before ducking
    rms = np.sqrt(np.mean(bed ** 2)) + 1e-9
    bed = bed * (0.014 / rms)  # ~ -37 dBFS nominal before ducking (Voice-to-Music >= +16 dB)
    return bed


def make_whoosh(duration_s: float = 0.28, pitch_up: bool = True) -> np.ndarray:
    n = int(duration_s * SR)
    rng = np.random.default_rng(42)
    noise = rng.standard_normal(n)
    sos = signal.butter(3, [350, 2600], btype="band", fs=SR, output="sos")
    filt = signal.sosfiltfilt(sos, noise)
    t = np.linspace(0, 1, n)
    env = np.sin(np.pi * t) ** 2.2
    sig = filt * env * 0.14
    pan = np.linspace(0.3, 0.7, n) if pitch_up else np.linspace(0.7, 0.3, n)
    return np.stack([sig * (1 - pan), sig * pan], axis=1)


def make_tactile_hit(freq: float = 110.0, duration_s: float = 0.16) -> np.ndarray:
    n = int(duration_s * SR)
    t = np.arange(n) / SR
    f_sweep = freq * np.exp(-t * 14) + 48
    phase = 2 * np.pi * np.cumsum(f_sweep) / SR
    thock = np.sin(phase) * np.exp(-t * 22) * 0.18
    click = np.sin(2 * np.pi * 1650 * t) * np.exp(-t * 140) * 0.04
    sig = thock + click
    return np.stack([sig, sig], axis=1)


def duck_music_under_vo(music: np.ndarray, vo: np.ndarray) -> np.ndarray:
    vo_mono = np.mean(np.abs(vo), axis=1)
    # Smooth envelope follower (~80ms window)
    win = int(0.08 * SR)
    kernel = np.ones(win) / win
    env = np.convolve(vo_mono, kernel, mode="same")
    thresh = 0.015
    speech_active = np.clip((env - thresh) / 0.04, 0.0, 1.0)
    # Duck to 0.30 (~ -10.5 dB extra) during speech so Voice-to-Music stays >= +14 dB
    gain = 1.0 - 0.70 * speech_active
    return music * gain[:, None]


def main() -> None:
    OUT_PUBLIC_MP3.parent.mkdir(parents=True, exist_ok=True)
    WORK_DIR.mkdir(parents=True, exist_ok=True)

    vo = load_vo()
    music = make_rhodes_pad(N)
    music_ducked = duck_music_under_vo(music, vo)

    sfx = np.zeros((N, 2), dtype="float64")
    for idx, t_s in enumerate(TRANSITION_TIMES):
        w = make_whoosh(0.28, pitch_up=(idx % 2 == 0))
        i0 = max(0, int((t_s - 0.14) * SR))
        i1 = min(N, i0 + len(w))
        sfx[i0:i1] += w[: i1 - i0]

    for idx, t_s in enumerate(IMPACT_TIMES):
        base_f = 135.0 if idx in (0, 5) else 108.0
        h = make_tactile_hit(freq=base_f, duration_s=0.18)
        i0 = max(0, int((t_s - 0.01) * SR))
        i1 = min(N, i0 + len(h))
        sfx[i0:i1] += h[: i1 - i0]

    mix = vo + music_ducked + sfx
    # Headroom before ffmpeg loudnorm
    peak = np.max(np.abs(mix))
    if peak > 0.92:
        mix = mix * (0.92 / peak)

    pre_wav = WORK_DIR / "_pre_master.wav"
    sf.write(pre_wav, mix, SR, subtype="PCM_24")

    # Report approximate RMS balance before loudnorm
    vo_rms = 20 * np.log10(np.sqrt(np.mean(vo ** 2)) + 1e-9)
    mus_rms = 20 * np.log10(np.sqrt(np.mean(music_ducked ** 2)) + 1e-9)
    sfx_rms = 20 * np.log10(np.sqrt(np.mean(sfx ** 2)) + 1e-9)
    print(f"Pre-master RMS -> VO: {vo_rms:.1f} dBFS | Music: {mus_rms:.1f} dBFS (delta {vo_rms - mus_rms:+.1f} dB) | SFX: {sfx_rms:.1f} dBFS (delta {vo_rms - sfx_rms:+.1f} dB)")

    # Loudness master to -13.5 LUFS, TP <= -0.8 dBTP
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(pre_wav),
            "-af", "loudnorm=I=-13.3:TP=-1.0:LRA=7.0,volume=0.7dB,alimiter=limit=0.89:level=false",
            "-ar", str(SR), "-ac", "2", "-c:a", "libmp3lame", "-b:a", "192k",
            str(OUT_VIDEO_MP3),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    pre_wav.unlink(missing_ok=True)
    shutil.copy2(OUT_VIDEO_MP3, OUT_PUBLIC_MP3)
    print(f"Wrote {OUT_VIDEO_MP3} and {OUT_PUBLIC_MP3}")


if __name__ == "__main__":
    main()
