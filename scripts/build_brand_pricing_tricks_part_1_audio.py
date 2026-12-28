#!/usr/bin/env python3
"""
Synthesize warm editorial Rhodes pad + subtle tactile SFX for brand-pricing-tricks-part-1,
mix with Gemini TTS VO (en-us-koda), sidechain duck >= +14 dB under speech, and master
to -13.5 LUFS ± 0.5, True Peak <= -0.5 dBFS.
"""
from __future__ import annotations

import json
import re
import subprocess
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy.signal import butter, filtfilt

ROOT = Path(__file__).resolve().parent.parent
SLUG = "brand-pricing-tricks-part-1"
VO_MP3 = ROOT / "videos" / SLUG / "audio" / "voiceover_gemini_original.mp3"
OUT_PUB = ROOT / "public" / "audio" / SLUG
OUT_VID = ROOT / "videos" / SLUG / "audio"
OUT_PUB.mkdir(parents=True, exist_ok=True)
OUT_VID.mkdir(parents=True, exist_ok=True)

SR = 48000
TARGET_DURATION = 49.50  # 2970 frames @ 60 FPS (VO ends at 48.14s)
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
    """Warm editorial Rhodes pad in F major / D minor (sharp, classy retail-insider vibe)."""
    t = np.arange(N_SAMPLES, dtype=np.float64) / SR
    chords = [
        [146.83, 220.00, 261.63, 329.63],  # Dm9
        [116.54, 174.61, 220.00, 261.63],  # Bbmaj7
        [174.61, 220.00, 261.63, 329.63],  # Fmaj7
        [130.81, 196.00, 246.94, 293.66],  # C6/9
    ]
    bar = 4.0
    pad_l = np.zeros(N_SAMPLES, dtype=np.float64)
    pad_r = np.zeros(N_SAMPLES, dtype=np.float64)

    for idx in range(int(np.ceil(TARGET_DURATION / bar))):
        s0 = int(idx * bar * SR)
        s1 = min(N_SAMPLES, int((idx + 1) * bar * SR))
        ln = s1 - s0
        tt = np.arange(ln, dtype=np.float64) / SR
        env = np.sin(np.pi * np.clip(tt / bar, 0, 1)) ** 0.52
        freqs = chords[idx % len(chords)]
        seg_l = np.zeros(ln, dtype=np.float64)
        seg_r = np.zeros(ln, dtype=np.float64)
        for j, f in enumerate(freqs):
            det = 0.0017 * (j - 1.5)
            wave_l = 0.58 * np.sin(2 * np.pi * f * (1 - det) * tt) + 0.12 * np.sin(4 * np.pi * f * tt)
            wave_r = 0.58 * np.sin(2 * np.pi * f * (1 + det) * tt) + 0.12 * np.sin(4 * np.pi * f * tt)
            seg_l += wave_l * (0.28 / len(freqs))
            seg_r += wave_r * (0.28 / len(freqs))
        pad_l[s0:s1] += seg_l * env
        pad_r[s0:s1] += seg_r * env

    pulse = 0.90 + 0.10 * np.sin(2 * np.pi * 1.85 * t)
    pad = np.stack([pad_l * pulse, pad_r * pulse], axis=1).astype(np.float32)
    pad = lowpass(pad, 1280.0)

    # Gentle fade in (0.5s) and resolving fade out (1.8s)
    fi = int(0.5 * SR)
    fo = int(1.8 * SR)
    pad[:fi] *= np.linspace(0, 1, fi, dtype=np.float32)[:, None]
    pad[-fo:] *= np.linspace(1, 0, fo, dtype=np.float32)[:, None]
    return pad


def add_whoosh(buf: np.ndarray, time_s: float, dur_s: float = 0.22, gain: float = 0.075):
    rng = np.random.default_rng(int(time_s * 1000) + 7)
    n = int(dur_s * SR)
    s0 = int(time_s * SR)
    if s0 < 0 or s0 >= N_SAMPLES:
        return
    n = min(n, N_SAMPLES - s0)
    noise = rng.standard_normal(n).astype(np.float32)
    w = bandpass(noise, 340.0, 2100.0)
    env = np.maximum(0.0, np.sin(np.linspace(0, np.pi, n, dtype=np.float32))) ** 1.65
    pan = np.linspace(0.75, 1.0, n, dtype=np.float32)
    buf[s0:s0 + n, 0] += w * env * gain * pan
    buf[s0:s0 + n, 1] += w * env * gain * (1.75 - pan)


def add_thock(buf: np.ndarray, time_s: float, freq: float = 135.0, gain: float = 0.11):
    dur = 0.13
    n = int(dur * SR)
    s0 = int(time_s * SR)
    if s0 < 0 or s0 >= N_SAMPLES:
        return
    n = min(n, N_SAMPLES - s0)
    tt = np.arange(n, dtype=np.float32) / SR
    f_sweep = freq * np.exp(-10.0 * tt) + 52.0
    phase = 2 * np.pi * np.cumsum(f_sweep) / SR
    env = np.exp(-26.0 * tt)
    sig = np.sin(phase) * env * gain
    buf[s0:s0 + n, 0] += sig
    buf[s0:s0 + n, 1] += sig


def add_chime(buf: np.ndarray, time_s: float, freq: float = 659.25, gain: float = 0.045):
    dur = 0.36
    n = int(dur * SR)
    s0 = int(time_s * SR)
    if s0 < 0 or s0 >= N_SAMPLES:
        return
    n = min(n, N_SAMPLES - s0)
    tt = np.arange(n, dtype=np.float32) / SR
    sig = (np.sin(2 * np.pi * freq * tt) + 0.3 * np.sin(2 * np.pi * freq * 1.5 * tt)) * np.exp(-9.0 * tt) * gain
    buf[s0:s0 + n, 0] += sig * 0.92
    buf[s0:s0 + n, 1] += sig * 1.08


def add_sfx_track() -> np.ndarray:
    sfx = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    # Transition whooshes inside real Whisper breath pauses (frame / 60.0)
    transitions = [
        (198 / 60.0 - 0.10, 0.22, 0.072),   # S1 -> S2
        (465 / 60.0 - 0.10, 0.24, 0.080),   # S2 -> S3
        (832 / 60.0 - 0.10, 0.22, 0.074),   # S3 -> S4
        (1032 / 60.0 - 0.10, 0.22, 0.076),  # S4 -> S5
        (1320 / 60.0 - 0.10, 0.22, 0.072),  # S5 -> S6
        (1660 / 60.0 - 0.10, 0.24, 0.082),  # S6 -> S7
        (1986 / 60.0 - 0.10, 0.22, 0.074),  # S7 -> S8
        (2276 / 60.0 - 0.10, 0.22, 0.072),  # S8 -> S9
        (2552 / 60.0 - 0.10, 0.24, 0.072),  # S9 -> S10
    ]
    for ts, dur, g in transitions:
        add_whoosh(sfx, ts, dur, g)

    # Subtle tactile thocks on key peak slams
    slams = [
        (155 / 60.0, 128.0, 0.10),   # "40 years"
        (371 / 60.0, 152.0, 0.11),   # "buck fifty"
        (790 / 60.0, 140.0, 0.11),   # "$4.50"
        (930 / 60.0, 118.0, 0.11),   # "frozen"
        (1262 / 60.0, 132.0, 0.12),  # "door magnet"
        (1550 / 60.0, 148.0, 0.10),  # "$65"
        (1775 / 60.0, 122.0, 0.12),  # "over half"
        (2116 / 60.0, 135.0, 0.10),  # "packed"
        (2477 / 60.0, 146.0, 0.09),  # "smile / look up"
        (2766 / 60.0, 126.0, 0.10),  # "real profit"
    ]
    for ts, freq, g in slams:
        add_thock(sfx, ts, freq, g)

    # Light editorial chimes on reveals
    add_chime(sfx, 1550 / 60.0, 587.33, 0.036)  # $65 card
    add_chime(sfx, 1775 / 60.0, 698.46, 0.040)  # over half
    add_chime(sfx, 2816 / 60.0, 523.25, 0.036)  # memberships & carts
    return sfx


def compute_duck_envelope(vo: np.ndarray) -> np.ndarray:
    """Compute smooth sidechain ducking envelope from VO RMS."""
    mono = np.mean(np.abs(vo), axis=1)
    win = int(0.08 * SR)
    kernel = np.ones(win, dtype=np.float32) / win
    env = np.convolve(mono, kernel, mode="same")
    active = np.clip((env - 0.010) / 0.045, 0.0, 1.0)
    # Smooth release so pad breathes gracefully in pauses
    smooth_win = int(0.28 * SR)
    sk = np.ones(smooth_win, dtype=np.float32) / smooth_win
    active_smooth = np.convolve(active, sk, mode="same")
    # Ducked gain ~0.12 (~ -18 dB relative), pause gain ~0.34
    return (0.34 - 0.22 * np.clip(active_smooth * 1.4, 0.0, 1.0)).astype(np.float32)


def measure_ebur128(wav_path: Path) -> tuple[float, float]:
    res = subprocess.run(
        [
            "ffmpeg", "-i", str(wav_path),
            "-af", "ebur128=peak=true",
            "-f", "null", "-",
        ],
        capture_output=True,
        text=True,
    )
    txt = res.stderr
    m_i = re.findall(r"I:\s+(-?\d+\.\d+)\s+LUFS", txt)
    m_tp = re.findall(r"Peak:\s+(-?\d+\.\d+)\s+dBFS", txt)
    lufs = float(m_i[-1]) if m_i else -24.0
    tp = float(m_tp[-1]) if m_tp else 0.0
    return lufs, tp


def main():
    vo = load_vo()
    pad = synth_warm_pad()
    sfx = add_sfx_track()

    duck = compute_duck_envelope(vo)
    vo_rms = float(np.sqrt(np.mean(vo ** 2)) + 1e-9)
    pad_ducked = pad * duck[:, None]
    # Normalize pad so voice-to-music ratio is comfortably >= +16 dB during speech
    pad_rms = float(np.sqrt(np.mean(pad_ducked ** 2)) + 1e-9)
    target_pad_rms = vo_rms * (10 ** (-17.5 / 20.0))
    pad_ducked *= min(1.8, target_pad_rms / pad_rms)

    mix = vo + pad_ducked + sfx * 0.72
    raw_wav = OUT_VID / "_raw_mix.wav"
    sf.write(str(raw_wav), mix, SR, subtype="FLOAT")

    # Pass 1: measure current integrated LUFS
    in_lufs, in_tp = measure_ebur128(raw_wav)
    # Apply linear gain + transparent soft limiter toward -13.5 LUFS, TP <= -1.0 dBFS
    target_lufs = -13.5
    gain_db = target_lufs - in_lufs
    master_wav = OUT_VID / "master_audio.wav"
    master_mp3_vid = OUT_VID / "master_audio.mp3"
    master_mp3_pub = OUT_PUB / "master_audio.mp3"

    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(raw_wav),
            "-af", f"volume={gain_db:.2f}dB,alimiter=limit=-1.6dB:level=false:attack=5:release=50",
            "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s24le",
            str(master_wav),
        ],
        check=True,
        capture_output=True,
    )
    out_lufs, out_tp = measure_ebur128(master_wav)
    # Fine-tune if off by > 0.25 LUFS
    if abs(out_lufs - target_lufs) > 0.25:
        corr = target_lufs - out_lufs
        tmp = OUT_VID / "_master_corr.wav"
        subprocess.run(
            [
                "ffmpeg", "-y", "-i", str(master_wav),
                "-af", f"volume={corr:.2f}dB,alimiter=limit=-1.6dB:level=false:attack=5:release=50",
                "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s24le",
                str(tmp),
            ],
            check=True,
            capture_output=True,
        )
        tmp.replace(master_wav)
        out_lufs, out_tp = measure_ebur128(master_wav)

    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(master_wav),
            "-c:a", "libmp3lame", "-b:a", "192k", "-ar", str(SR),
            str(master_mp3_vid),
        ],
        check=True,
        capture_output=True,
    )
    subprocess.run(
        ["cp", str(master_mp3_vid), str(master_mp3_pub)],
        check=True,
    )
    raw_wav.unlink(missing_ok=True)

    # Voice-to-Music ratio check (dB)
    speech_mask = np.mean(np.abs(vo), axis=1) > 0.02
    v_rms = float(np.sqrt(np.mean(vo[speech_mask] ** 2)) + 1e-9)
    m_rms = float(np.sqrt(np.mean(pad_ducked[speech_mask] ** 2)) + 1e-9)
    vtm_db = float(20.0 * np.log10(v_rms / m_rms))

    report = {
        "duration_s": TARGET_DURATION,
        "input_lufs": round(in_lufs, 2),
        "input_tp_dbfs": round(in_tp, 2),
        "master_lufs": round(out_lufs, 2),
        "master_tp_dbfs": round(out_tp, 2),
        "voice_to_music_db": round(vtm_db, 2),
        "pass": bool((-14.0 <= out_lufs <= -13.0) and (out_tp <= -0.5) and (vtm_db >= 14.0)),
    }
    print(json.dumps(report, indent=2))
    assert report["pass"], f"Audio QA failed: {report}"


if __name__ == "__main__":
    main()
