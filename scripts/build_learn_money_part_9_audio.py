#!/usr/bin/env python3
"""
Synthesize and master audio for Learn Money Part 9:
"Why $1 Buys More Tickets in Some Countries"
- Playful warm Rhodes + plucked marimba-like shimmer bed.
- Whisper-locked tactile SFX (60 FPS).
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
VO_PATH = ROOT / "videos/learn-money-part-9/audio/voiceover_gemini_original.mp3"
OUT_PUBLIC = ROOT / "public/audio/learn-money-part-9/master_audio.mp3"
OUT_VIDEO = ROOT / "videos/learn-money-part-9/audio/master_audio.mp3"
TMP_RAW = ROOT / "videos/learn-money-part-9/audio/_raw_mix.wav"
TMP_VO = ROOT / "videos/learn-money-part-9/audio/_vo_48k.wav"

SR = 48000
DURATION_SEC = 46.10  # 2766 frames @ 60 FPS (VO 45.50s + 0.60s tail)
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
    sos_hp = signal.butter(2, 80, btype="highpass", fs=SR, output="sos")
    return signal.sosfiltfilt(sos_hp, out, axis=0).astype(np.float32)


def env_speech(vo: np.ndarray) -> np.ndarray:
    mono = np.mean(np.abs(vo), axis=1)
    win = int(0.06 * SR)
    rms = np.sqrt(np.convolve(mono * mono, np.ones(win, dtype=np.float32) / win, mode="same") + 1e-12)
    active = np.clip((rms - 0.008) / 0.038, 0.0, 1.0)
    sos = signal.butter(1, 3.5, btype="lowpass", fs=SR, output="sos")
    return np.clip(signal.sosfiltfilt(sos, active), 0.0, 1.0).astype(np.float32)


def synth_warm_bed() -> np.ndarray:
    bed = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    # Bright curious Cmaj9 -> Am7 -> Fmaj9 -> G6 progression
    chords = [
        (0.0, 5.6, [130.81, 196.00, 246.94, 329.63]),
        (5.6, 10.4, [110.00, 164.81, 196.00, 261.63]),
        (10.4, 17.0, [174.61, 220.00, 261.63, 329.63]),
        (17.0, 19.6, [196.00, 246.94, 293.66, 329.63]),
        (19.6, 26.0, [130.81, 196.00, 246.94, 329.63]),
        (26.0, 30.6, [110.00, 164.81, 196.00, 261.63]),
        (30.6, 39.8, [174.61, 220.00, 261.63, 329.63]),
        (39.8, 46.1, [130.81, 196.00, 261.63, 329.63]),
    ]
    for start, end, freqs in chords:
        s0, s1 = int(start * SR), min(int(end * SR), N_SAMPLES)
        lt = np.arange(s1 - s0, dtype=np.float32) / SR
        env = (np.clip(lt / 0.16, 0.0, 1.0) * np.clip((end - start - lt) / 0.50, 0.0, 1.0)) ** 1.15
        l_ch, r_ch = np.zeros_like(lt), np.zeros_like(lt)
        for i, f in enumerate(freqs):
            det = 1.0 + (0.002 if i % 2 == 0 else -0.002)
            tine = 0.20 * np.sin(2 * np.pi * 2 * f * lt) * np.exp(-lt * 2.0)
            l_ch += (np.sin(2 * np.pi * f * lt) * np.exp(-lt * 0.24) + tine) * (0.25 / len(freqs))
            r_ch += (np.sin(2 * np.pi * f * det * lt) * np.exp(-lt * 0.24) + tine) * (0.25 / len(freqs))
        bed[s0:s1, 0] += l_ch * env
        bed[s0:s1, 1] += r_ch * env

    for beat_t in np.arange(0.5, 45.0, 0.92):
        s0, blen = int(beat_t * SR), int(0.18 * SR)
        if s0 + blen >= N_SAMPLES:
            break
        lt = np.arange(blen, dtype=np.float32) / SR
        kick = np.sin(2 * np.pi * np.cumsum(88.0 * np.exp(-lt * 18.0) + 46.0) / SR) * np.exp(-lt * 16.0) * 0.085
        bed[s0:s0 + blen, 0] += kick
        bed[s0:s0 + blen, 1] += kick

    sos_lp = signal.butter(2, 1600, btype="lowpass", fs=SR, output="sos")
    bed = signal.sosfiltfilt(sos_lp, bed, axis=0).astype(np.float32)
    fade_n = int(0.75 * SR)
    bed[-fade_n:] *= np.linspace(1.0, 0.0, fade_n, dtype=np.float32)[:, None]
    return bed


def add_stereo(buf: np.ndarray, t_sec: float, w: np.ndarray, gain: float = 1.0, pan: float = 0.0) -> None:
    s0 = int(round(t_sec * SR))
    if s0 >= N_SAMPLES or s0 < 0:
        return
    n = min(len(w), N_SAMPLES - s0)
    buf[s0:s0 + n, 0] += w[:n] * gain * np.sqrt(0.5 * (1.0 - pan))
    buf[s0:s0 + n, 1] += w[:n] * gain * np.sqrt(0.5 * (1.0 + pan))


def sfx_pop(freq: float = 520.0, dur: float = 0.14) -> np.ndarray:
    lt = np.arange(int(dur * SR), dtype=np.float32) / SR
    return np.sin(2 * np.pi * np.cumsum(freq * np.exp(-lt * 14.0) + 180.0) / SR) * np.exp(-lt * 26.0)


def sfx_coin(freq: float = 1318.5, dur: float = 0.36) -> np.ndarray:
    lt = np.arange(int(dur * SR), dtype=np.float32) / SR
    return (np.sin(2 * np.pi * freq * lt) * 0.6 + np.sin(2 * np.pi * freq * 1.5 * lt) * 0.3) * np.exp(-lt * 8.5)


def sfx_whoosh(dur: float = 0.24, high: bool = False) -> np.ndarray:
    rng = np.random.default_rng(31 if not high else 37)
    n = int(dur * SR)
    f_lo, f_hi = (600, 2800) if high else (240, 1450)
    sos = signal.butter(3, [f_lo, f_hi], btype="bandpass", fs=SR, output="sos")
    return signal.sosfiltfilt(sos, rng.standard_normal(n).astype(np.float32)) * (np.clip(np.sin(np.linspace(0, np.pi, n, dtype=np.float32)), 0.0, 1.0) ** 1.7)


def sfx_sub_hit(dur: float = 0.34) -> np.ndarray:
    lt = np.arange(int(dur * SR), dtype=np.float32) / SR
    return np.sin(2 * np.pi * np.cumsum(135.0 * np.exp(-lt * 14.0) + 44.0) / SR) * np.exp(-lt * 9.0)


def synth_sfx_stem() -> np.ndarray:
    sfx = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    f = lambda fr: fr / 60.0
    add_stereo(sfx, f(62), sfx_coin(1174.7, 0.34), gain=0.18, pan=-0.2)
    add_stereo(sfx, f(166), sfx_pop(460.0), gain=0.18, pan=0.2)
    add_stereo(sfx, f(324), sfx_whoosh(0.24, high=True), gain=0.22)
    add_stereo(sfx, f(448), sfx_coin(1046.5, 0.40), gain=0.16)
    add_stereo(sfx, f(614), sfx_whoosh(0.24, high=False), gain=0.22)
    add_stereo(sfx, f(725), sfx_pop(580.0), gain=0.18, pan=-0.25)
    add_stereo(sfx, f(962), sfx_coin(1318.5, 0.36), gain=0.20, pan=0.25)
    add_stereo(sfx, f(1010), sfx_whoosh(0.22, high=True), gain=0.22)
    add_stereo(sfx, f(1136), sfx_sub_hit(0.34), gain=0.28)  # "Nope."
    add_stereo(sfx, f(1164), sfx_whoosh(0.22, high=False), gain=0.22)
    add_stereo(sfx, f(1288), sfx_pop(560.0), gain=0.18, pan=-0.2)
    add_stereo(sfx, f(1512), sfx_coin(1174.7, 0.36), gain=0.18, pan=0.2)
    add_stereo(sfx, f(1548), sfx_whoosh(0.24, high=True), gain=0.22)
    add_stereo(sfx, f(1754), sfx_pop(480.0), gain=0.18)
    add_stereo(sfx, f(1824), sfx_whoosh(0.24, high=False), gain=0.22)
    add_stereo(sfx, f(2172), sfx_coin(1396.9, 0.36), gain=0.20)  # "jump"
    add_stereo(sfx, f(2328), sfx_sub_hit(0.32), gain=0.22)       # "drops"
    add_stereo(sfx, f(2378), sfx_whoosh(0.24, high=True), gain=0.22)
    add_stereo(sfx, f(2630), sfx_coin(1046.5, 0.65), gain=0.20)  # "pizza"
    return sfx


def measure_rms_db(x: np.ndarray) -> float:
    return 20.0 * np.log10(max(float(np.sqrt(np.mean(x * x) + 1e-12)), 1e-9))


def main() -> None:
    OUT_PUBLIC.parent.mkdir(parents=True, exist_ok=True)
    OUT_VIDEO.parent.mkdir(parents=True, exist_ok=True)
    vo = load_vo()
    speech_env = env_speech(vo)
    bed_ducked = synth_warm_bed() * (0.17 - 0.105 * speech_env[:, None])
    vo_scaled = vo * 1.05
    sfx_scaled = synth_sfx_stem() * 0.52
    mask = speech_env > 0.35
    v_db = measure_rms_db(vo_scaled[mask])
    m_db = measure_rms_db(bed_ducked[mask])
    print(f"Mix pre-master | Voice: {v_db:.1f} dB | Music: {m_db:.1f} dB (V-M = {v_db - m_db:+.1f} dB)")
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
        f"measured_LRA={stats['input_lra']}:measured_thresh={stats['input_thresh']}:"
        f"offset={stats['target_offset']}"
    )
    subprocess.run(
        ["ffmpeg", "-y", "-i", str(TMP_RAW), "-af", ln, "-ar", str(SR), "-ac", "2", "-b:a", "192k", str(OUT_PUBLIC)],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    subprocess.run(["cp", str(OUT_PUBLIC), str(OUT_VIDEO)], check=True)
    eb = subprocess.run(
        ["ffmpeg", "-i", str(OUT_PUBLIC), "-af", "ebur128=peak=true", "-f", "null", "-"],
        capture_output=True, text=True, check=True,
    )
    print("\n".join(eb.stderr.splitlines()[-18:]))


if __name__ == "__main__":
    main()
