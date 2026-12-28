#!/usr/bin/env python3
"""
Synthesize and master audio for Mind-Blowing Scale Part 1:
"Fold Paper 42 Times and You Reach the Moon" (Space Things / spacethingsxd).
- Zero external SFX folder required: synthesizes warm subtle cosmic lo-fi pad + tactile SFX via numpy/scipy.
- Locks SFX to real Whisper frame boundaries (60 FPS -> seconds).
- Sidechain ducks music under speech (>= +14 dB voice-to-music).
- Loudness normalizes to -13.5 LUFS ± 0.5, True Peak <= -0.5 dBFS using ffmpeg loudnorm (2-pass).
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
VO_PATH = ROOT / "videos/mind-blowing-scale-part-1/audio/voiceover_paced.mp3"
OUT_PUBLIC = ROOT / "public/audio/mind-blowing-scale-part-1/master_audio.mp3"
OUT_VIDEO = ROOT / "videos/mind-blowing-scale-part-1/audio/master_audio.mp3"
TMP_WAV = ROOT / "videos/mind-blowing-scale-part-1/audio/_raw_mix.wav"
TMP_VO_WAV = ROOT / "videos/mind-blowing-scale-part-1/audio/_vo_48k.wav"

SR = 48000
DURATION_SEC = 54.00  # 3240 frames @ 60 fps
N_SAMPLES = int(round(DURATION_SEC * SR))


def load_vo() -> np.ndarray:
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(VO_PATH),
            "-ar", str(SR), "-ac", "2", "-c:a", "pcm_f32le",
            str(TMP_VO_WAV),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    data, sr = sf.read(TMP_VO_WAV, dtype="float32")
    assert sr == SR
    if data.ndim == 1:
        data = np.stack([data, data], axis=1)
    out = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    n = min(len(data), N_SAMPLES)
    out[:n] = data[:n]
    # Gentle vocal HPF (80 Hz) to remove rumble
    sos_hp = signal.butter(2, 80, btype="highpass", fs=SR, output="sos")
    out = signal.sosfiltfilt(sos_hp, out, axis=0).astype(np.float32)
    # Soft vocal leveling compression
    mono = np.max(np.abs(out), axis=1)
    win = int(0.04 * SR)
    env = np.sqrt(np.convolve(mono * mono, np.ones(win) / win, mode="same") + 1e-12)
    thresh = 0.14
    ratio = 2.6
    gain = np.where(env > thresh, (thresh * (env / thresh) ** (1.0 / ratio)) / env, 1.0)
    out *= gain[:, None].astype(np.float32)
    return out


def env_speech(vo: np.ndarray) -> np.ndarray:
    mono = np.mean(np.abs(vo), axis=1)
    win = int(0.06 * SR)
    kernel = np.ones(win, dtype=np.float32) / win
    rms = np.sqrt(np.convolve(mono * mono, kernel, mode="same") + 1e-12)
    active = np.clip((rms - 0.008) / 0.04, 0.0, 1.0)
    sos = signal.butter(1, 3.0, btype="lowpass", fs=SR, output="sos")
    smooth = np.clip(signal.sosfiltfilt(sos, active), 0.0, 1.0).astype(np.float32)
    return smooth


def synth_cosmic_bed() -> np.ndarray:
    """Warm, dreamy Deep-Violet cosmic lo-fi pad + subtle orbital pulse."""
    t = np.arange(N_SAMPLES, dtype=np.float32) / SR
    bed = np.zeros((N_SAMPLES, 2), dtype=np.float32)

    # Spacey minor-9 / major-7 chord cycle (Am9 -> Fmaj7 -> Cmaj7 -> G6)
    chords_base = [
        [110.00, 164.81, 196.00, 246.94],  # Am9-ish
        [87.31, 130.81, 174.61, 220.00],   # Fmaj7
        [130.81, 164.81, 196.00, 246.94],  # Cmaj7
        [98.00, 146.83, 196.00, 246.94],   # G6
    ]
    bar = 4.5
    cur = 0.0
    idx = 0
    while cur < DURATION_SEC:
        end = min(cur + bar, DURATION_SEC)
        freqs = chords_base[idx % len(chords_base)]
        s0 = int(cur * SR)
        s1 = int(end * SR)
        lt = np.arange(s1 - s0, dtype=np.float32) / SR
        dur = end - cur
        att = np.clip(lt / 0.65, 0.0, 1.0)
        rel = np.clip((dur - lt) / 0.85, 0.0, 1.0)
        env = (att * rel) ** 1.35
        cl = np.zeros_like(lt)
        cr = np.zeros_like(lt)
        for i, f in enumerate(freqs):
            det = 1.0 + (0.0032 if i % 2 == 0 else -0.0032)
            shimmer = 1.0 + 0.0018 * np.sin(2 * np.pi * (0.18 + 0.07 * i) * lt)
            wl = np.sin(2 * np.pi * f * shimmer * lt) + 0.18 * np.sin(2 * np.pi * 2 * f * lt) * np.exp(-lt * 0.45)
            wr = np.sin(2 * np.pi * f * det * lt) + 0.18 * np.sin(2 * np.pi * 2 * f * det * lt) * np.exp(-lt * 0.45)
            cl += wl * (0.28 / len(freqs))
            cr += wr * (0.28 / len(freqs))
        bed[s0:s1, 0] += cl * env
        bed[s0:s1, 1] += cr * env
        cur += bar
        idx += 1

    # Soft heart-like cosmic sub pulse every 1.5s
    for bt in np.arange(0.5, DURATION_SEC - 1.5, 1.5):
        s0 = int(bt * SR)
        blen = int(0.24 * SR)
        if s0 + blen >= N_SAMPLES:
            break
        lt = np.arange(blen, dtype=np.float32) / SR
        freq = 86.0 * np.exp(-lt * 14.0) + 42.0
        phase = 2 * np.pi * np.cumsum(freq) / SR
        kick = np.sin(phase) * np.exp(-lt * 12.0) * 0.13
        bed[s0:s0 + blen, 0] += kick
        bed[s0:s0 + blen, 1] += kick

    # Warm low-pass + vocal pocket carve around 2.2 kHz
    sos_lp = signal.butter(2, 950, btype="lowpass", fs=SR, output="sos")
    bed = signal.sosfiltfilt(sos_lp, bed, axis=0).astype(np.float32)
    b_n, a_n = signal.iirpeak(2200.0, Q=1.4, fs=SR)
    bed -= 0.5 * signal.filtfilt(b_n, a_n, bed, axis=0).astype(np.float32)

    # Gentle cosmic air floor
    rng = np.random.default_rng(42)
    bed += rng.normal(0, 0.00018, bed.shape).astype(np.float32)

    fade_in = np.clip(t / 0.5, 0.0, 1.0)
    fade_out = np.clip((DURATION_SEC - t) / 1.6, 0.0, 1.0)
    bed *= (fade_in * fade_out)[:, None]
    return bed


def add_stereo(buf: np.ndarray, sig: np.ndarray, time_sec: float, gain: float = 1.0, pan: float = 0.0):
    s0 = int(round(time_sec * SR))
    if s0 < 0 or s0 >= N_SAMPLES:
        return
    n = min(len(sig), N_SAMPLES - s0)
    gl = gain * np.sqrt(0.5 * (1.0 - pan))
    gr = gain * np.sqrt(0.5 * (1.0 + pan))
    buf[s0:s0 + n, 0] += sig[:n] * gl
    buf[s0:s0 + n, 1] += sig[:n] * gr


def sfx_whoosh(dur: float = 0.24, f0: float = 350, f1: float = 2100) -> np.ndarray:
    rng = np.random.default_rng(7)
    n = int(dur * SR)
    t = np.linspace(0, 1, n, dtype=np.float32)
    noise = rng.normal(0, 1, n).astype(np.float32)
    sos = signal.butter(2, [f0, f1], btype="bandpass", fs=SR, output="sos")
    filt = signal.sosfiltfilt(sos, noise).astype(np.float32)
    env = np.maximum(0.0, np.sin(np.pi * t)) ** 1.6
    return filt * env * 0.42


def sfx_sub_hit(dur: float = 0.42, f_start: float = 135.0, f_end: float = 38.0) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    freqs = f_end + (f_start - f_end) * np.exp(-t * 14.0)
    phase = 2 * np.pi * np.cumsum(freqs) / SR
    body = np.sin(phase) * np.exp(-t * 7.5)
    click = np.sin(2 * np.pi * 1600.0 * t) * np.exp(-t * 80.0) * 0.12
    return (body + click).astype(np.float32) * 0.52


def sfx_pop(freq: float = 520.0, dur: float = 0.085) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    f = freq * (1.0 + 0.5 * np.exp(-t * 45.0))
    phase = 2 * np.pi * np.cumsum(f) / SR
    return (np.sin(phase) * np.exp(-t * 38.0) * 0.30).astype(np.float32)


def sfx_chime(freq: float = 880.0, dur: float = 0.55) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    s = (
        np.sin(2 * np.pi * freq * t) * np.exp(-t * 4.5)
        + 0.35 * np.sin(2 * np.pi * freq * 1.5 * t) * np.exp(-t * 6.5)
        + 0.18 * np.sin(2 * np.pi * freq * 2.0 * t) * np.exp(-t * 8.5)
    )
    return (s * 0.22).astype(np.float32)


def build_sfx() -> np.ndarray:
    sfx = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    # Scene transition whooshes (locked to exact 60 FPS scene boundaries in constants.ts)
    transitions = [
        (296 / 60.0, 0.24, 380, 2200, 0.24, 0.15),   # S1 -> S2
        (570 / 60.0, 0.22, 420, 2400, 0.26, -0.20),  # S2 -> S3
        (972 / 60.0, 0.26, 320, 1800, 0.24, 0.10),   # S3 -> S4
        (1136 / 60.0, 0.24, 360, 2100, 0.23, -0.15), # S4 -> S5
        (1498 / 60.0, 0.22, 420, 2400, 0.25, 0.20),  # S5 -> S6
        (1802 / 60.0, 0.24, 350, 2000, 0.25, -0.10), # S6 -> S7
        (2020 / 60.0, 0.24, 420, 2600, 0.27, 0.15),  # S7 -> S8
        (2265 / 60.0, 0.22, 480, 2900, 0.28, -0.15), # S8 -> S9
        (2584 / 60.0, 0.22, 420, 2600, 0.28, 0.20),  # S9 -> S10
        (2884 / 60.0, 0.28, 300, 1700, 0.24, 0.0),   # S10 -> S11
    ]
    for ts, dur, f0, f1, g, pan in transitions:
        add_stereo(sfx, sfx_whoosh(dur, f0, f1), ts - 0.12, gain=g, pan=pan)

    # Peak impact sub-hits & tactile pops synced to spoken hits
    add_stereo(sfx, sfx_sub_hit(0.38, 120, 40), 4.36, gain=0.22)    # "moon?"
    add_stereo(sfx, sfx_sub_hit(0.42, 140, 38), 8.62, gain=0.34)    # "42."
    add_stereo(sfx, sfx_pop(440), 12.94, gain=0.20, pan=-0.2)       # "once"
    add_stereo(sfx, sfx_pop(554), 13.78, gain=0.22, pan=0.0)        # "doubles"
    add_stereo(sfx, sfx_pop(660), 14.70, gain=0.22, pan=0.2)        # "again"
    add_stereo(sfx, sfx_pop(784), 15.50, gain=0.24, pan=0.0)        # "doubles"
    add_stereo(sfx, sfx_sub_hit(0.32, 115, 42), 21.86, gain=0.20)   # "seven folds"
    add_stereo(sfx, sfx_pop(587), 26.30, gain=0.24, pan=-0.1)       # "10 folds"
    add_stereo(sfx, sfx_chime(587, 0.40), 29.26, gain=0.16)         # "coffee mug"
    add_stereo(sfx, sfx_pop(698), 30.24, gain=0.26, pan=0.1)        # "20 folds"
    add_stereo(sfx, sfx_sub_hit(0.36, 130, 42), 32.64, gain=0.24)   # "skyscraper"
    add_stereo(sfx, sfx_pop(880), 33.98, gain=0.26, pan=-0.1)       # "30 folds"
    add_stereo(sfx, sfx_chime(880, 0.48), 37.14, gain=0.20)         # "space"
    add_stereo(sfx, sfx_sub_hit(0.38, 135, 40), 39.50, gain=0.28)   # "41 folds"
    add_stereo(sfx, sfx_chime(740, 0.50), 41.80, gain=0.18)         # "halfway"
    add_stereo(sfx, sfx_sub_hit(0.50, 155, 34), 44.86, gain=0.40)   # "42!"
    add_stereo(sfx, sfx_chime(1046.5, 0.65), 46.12, gain=0.24)      # "blast clean past"
    add_stereo(sfx, sfx_chime(523.25, 0.90), 52.56, gain=0.24)      # final "42 steps"
    return sfx


def db_rms(x: np.ndarray) -> float:
    r = float(np.sqrt(np.mean(x * x) + 1e-12))
    return 20.0 * np.log10(max(r, 1e-9))


def main():
    vo = load_vo()
    act = env_speech(vo)
    bed = synth_cosmic_bed()
    sfx = build_sfx()

    # Sidechain ducking: keep music well below speech (>= +15 dB voice-to-music)
    vo_rms_db = db_rms(vo[act > 0.3])
    target_bed_active_db = vo_rms_db - 18.0
    bed_rms_db = db_rms(bed)
    base_gain = 10.0 ** ((target_bed_active_db - bed_rms_db) / 20.0)
    # Rise +5 dB during pauses, sit cleanly under voice during speech
    duck_mult = (1.0 - 0.52 * act)[:, None]
    bed_ducked = bed * base_gain * duck_mult

    raw = vo + bed_ducked + sfx * 0.72
    OUT_PUBLIC.parent.mkdir(parents=True, exist_ok=True)
    OUT_VIDEO.parent.mkdir(parents=True, exist_ok=True)
    sf.write(TMP_WAV, raw, SR, subtype="FLOAT")

    print(f"VO active RMS: {vo_rms_db:.2f} dBFS | Bed active RMS: {db_rms(bed_ducked[act > 0.3]):.2f} dBFS | Ratio: +{vo_rms_db - db_rms(bed_ducked[act > 0.3]):.2f} dB")
    print(f"SFX peak RMS (all): {db_rms(sfx[np.max(np.abs(sfx), axis=1) > 0.01]):.2f} dBFS")

    # 2-pass ffmpeg loudnorm to -13.5 LUFS, TP <= -0.8 dBFS
    p1 = subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(TMP_WAV),
            "-af", "loudnorm=I=-13.5:TP=-0.8:LRA=9:print_format=json",
            "-f", "null", "-",
        ],
        capture_output=True, text=True, check=True,
    )
    m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", p1.stderr, re.S)
    assert m, f"loudnorm pass 1 JSON not found:\n{p1.stderr[-600:]}"
    stats = json.loads(m.group(0))
    filt = (
        f"loudnorm=I=-13.5:TP=-0.8:LRA=9"
        f":measured_I={stats['input_i']}"
        f":measured_TP={stats['input_tp']}"
        f":measured_LRA={stats['input_lra']}"
        f":measured_thresh={stats['input_thresh']}"
        f":offset={stats['target_offset']}"
        f":linear=true"
    )
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(TMP_WAV),
            "-af", filt,
            "-ar", "48000", "-ac", "2",
            "-c:a", "libmp3lame", "-b:a", "192k",
            str(OUT_PUBLIC),
        ],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    OUT_VIDEO.write_bytes(OUT_PUBLIC.read_bytes())

    # Verify with ebur128
    eb = subprocess.run(
        [
            "ffmpeg", "-i", str(OUT_PUBLIC),
            "-af", "ebur128=peak=true", "-f", "null", "-",
        ],
        capture_output=True, text=True, check=True,
    )
    tail = "\n".join(eb.stderr.splitlines()[-14:])
    print(f"\nMaster written -> {OUT_PUBLIC}\nCopy -> {OUT_VIDEO}\n\n{tail}")
    TMP_WAV.unlink(missing_ok=True)
    TMP_VO_WAV.unlink(missing_ok=True)


if __name__ == "__main__":
    main()
