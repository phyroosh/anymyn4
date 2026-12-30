#!/usr/bin/env python3
"""
Synthesize and master audio for 20-Sec Tech Part 5:
"Why Deleting a File Doesn't Erase It"
- Punchy crisp indigo tech lo-fi pad + subtle rhythmic tick.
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
SLUG = "20-sec-tech-part-5"
VO_PATH = ROOT / f"videos/{SLUG}/audio/voiceover_gemini_original.mp3"
OUT_PUBLIC = ROOT / f"public/audio/{SLUG}/master_audio.mp3"
OUT_VIDEO = ROOT / f"videos/{SLUG}/audio/master_audio.mp3"
TMP_RAW = ROOT / f"videos/{SLUG}/audio/_raw_mix.wav"
TMP_VO = ROOT / f"videos/{SLUG}/audio/_vo_48k.wav"

SR = 48000
DURATION_SEC = 27.00  # 1620 frames @ 60 FPS (VO 26.54s + 0.46s tail)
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
    active = np.clip((rms - 0.008) / 0.038, 0.0, 1.0)
    sos = signal.butter(1, 3.5, btype="lowpass", fs=SR, output="sos")
    return np.clip(signal.sosfiltfilt(sos, active), 0.0, 1.0).astype(np.float32)


def synth_tech_bed() -> np.ndarray:
    bed = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    chords = [
        (0.0, 4.0, [110.00, 164.81, 220.00, 261.63]),
        (4.0, 8.0, [130.81, 196.00, 246.94, 329.63]),
        (8.0, 13.8, [146.83, 220.00, 261.63, 349.23]),
        (13.8, 18.0, [116.54, 174.61, 220.00, 293.66]),
        (18.0, 22.3, [130.81, 196.00, 246.94, 329.63]),
        (22.3, 27.0, [110.00, 164.81, 196.00, 261.63]),
    ]
    for start, end, freqs in chords:
        s0, s1 = int(start * SR), min(int(end * SR), N_SAMPLES)
        lt = np.arange(s1 - s0, dtype=np.float32) / SR
        env = (np.clip(lt / 0.30, 0.0, 1.0) * np.clip((end - start - lt) / 0.50, 0.0, 1.0)) ** 1.3
        l_ch, r_ch = np.zeros_like(lt), np.zeros_like(lt)
        for i, f in enumerate(freqs):
            det = 1.0 + (0.0025 if i % 2 == 0 else -0.0025)
            l_ch += (np.sin(2 * np.pi * f * lt) + 0.14 * np.sin(2 * np.pi * 2 * f * lt) * np.exp(-lt * 0.5)) * (0.24 / len(freqs))
            r_ch += (np.sin(2 * np.pi * f * det * lt) + 0.14 * np.sin(2 * np.pi * 2 * f * det * lt) * np.exp(-lt * 0.5)) * (0.24 / len(freqs))
        bed[s0:s1, 0] += l_ch * env
        bed[s0:s1, 1] += r_ch * env

    for beat_t in np.arange(0.5, 25.8, 0.5):
        s0, blen = int(beat_t * SR), int(0.18 * SR)
        if s0 + blen >= N_SAMPLES:
            break
        lt = np.arange(blen, dtype=np.float32) / SR
        if int(round(beat_t * 2)) % 2 == 0:
            kick = np.sin(2 * np.pi * np.cumsum(100.0 * np.exp(-lt * 18.0) + 46.0) / SR) * np.exp(-lt * 16.0) * 0.09
            bed[s0:s0 + blen, 0] += kick
            bed[s0:s0 + blen, 1] += kick
        else:
            tick = np.sin(2 * np.pi * 1760.0 * lt) * np.exp(-lt * 95.0) * 0.019
            bed[s0:s0 + blen, 0] += tick
            bed[s0:s0 + blen, 1] += tick

    sos_lp = signal.butter(2, 1520, btype="lowpass", fs=SR, output="sos")
    bed = signal.sosfiltfilt(sos_lp, bed, axis=0).astype(np.float32)
    fade_n = int(0.65 * SR)
    bed[-fade_n:] *= np.linspace(1.0, 0.0, fade_n, dtype=np.float32)[:, None]
    return bed


def add_stereo(buf: np.ndarray, t_sec: float, w: np.ndarray, gain: float = 1.0, pan: float = 0.0) -> None:
    s0 = int(round(t_sec * SR))
    if s0 >= N_SAMPLES or s0 < 0:
        return
    n = min(len(w), N_SAMPLES - s0)
    buf[s0:s0 + n, 0] += w[:n] * gain * np.sqrt(0.5 * (1.0 - pan))
    buf[s0:s0 + n, 1] += w[:n] * gain * np.sqrt(0.5 * (1.0 + pan))


def sfx_chime(freq: float = 880.0, dur: float = 0.48) -> np.ndarray:
    lt = np.arange(int(dur * SR), dtype=np.float32) / SR
    return (np.sin(2 * np.pi * freq * lt) * 0.65 + np.sin(2 * np.pi * freq * 1.5 * lt) * 0.25) * np.exp(-lt * 5.8)


def sfx_whoosh(dur: float = 0.22, high: bool = False) -> np.ndarray:
    rng = np.random.default_rng(401 if not high else 409)
    n = int(dur * SR)
    f_lo, f_hi = (620, 2900) if high else (240, 1500)
    sos = signal.butter(3, [f_lo, f_hi], btype="bandpass", fs=SR, output="sos")
    return signal.sosfiltfilt(sos, rng.standard_normal(n).astype(np.float32)) * (
        np.clip(np.sin(np.linspace(0, np.pi, n, dtype=np.float32)), 0.0, 1.0) ** 1.7
    )


def sfx_sub_hit(dur: float = 0.34) -> np.ndarray:
    lt = np.arange(int(dur * SR), dtype=np.float32) / SR
    return np.sin(2 * np.pi * np.cumsum(142.0 * np.exp(-lt * 15.0) + 44.0) / SR) * np.exp(-lt * 9.0)


def synth_sfx_stem() -> np.ndarray:
    sfx = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    f = lambda fr: fr / 60.0
    add_stereo(sfx, f(4), sfx_chime(659.25, 0.50), gain=0.14)
    add_stereo(sfx, f(60), sfx_sub_hit(0.32), gain=0.26)
    add_stereo(sfx, f(125), sfx_whoosh(0.22, high=True), gain=0.22)
    add_stereo(sfx, f(217), sfx_whoosh(0.22, high=False), gain=0.20)
    add_stereo(sfx, f(343), sfx_sub_hit(0.32), gain=0.24)
    add_stereo(sfx, f(462), sfx_whoosh(0.24, high=True), gain=0.22)
    add_stereo(sfx, f(620), sfx_whoosh(0.22, high=False), gain=0.20)
    add_stereo(sfx, f(748), sfx_chime(783.99, 0.40), gain=0.18)
    add_stereo(sfx, f(809), sfx_whoosh(0.24, high=True), gain=0.22)
    add_stereo(sfx, f(1059), sfx_whoosh(0.22, high=False), gain=0.20)
    add_stereo(sfx, f(1194), sfx_chime(1046.5, 0.42), gain=0.18)
    add_stereo(sfx, f(1326), sfx_whoosh(0.24, high=True), gain=0.22)
    add_stereo(sfx, f(1555), sfx_sub_hit(0.36), gain=0.28)
    add_stereo(sfx, f(1568), sfx_chime(880.0, 0.65), gain=0.20)
    return sfx


def main() -> None:
    OUT_PUBLIC.parent.mkdir(parents=True, exist_ok=True)
    OUT_VIDEO.parent.mkdir(parents=True, exist_ok=True)
    vo = load_vo()
    speech_env = env_speech(vo)
    bed_ducked = synth_tech_bed() * (0.17 - 0.105 * speech_env[:, None])
    raw_mix = vo * 1.05 + bed_ducked + synth_sfx_stem() * 0.50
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
