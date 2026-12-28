#!/usr/bin/env python3
"""
Synthesize and master audio for 20-Sec Life Part 5:
"Why First Numbers Secretly Control Deals"
- Warm Sapphire lo-fi Rhodes pad suited to everyday psychology.
- Subtle Whisper-locked tactile SFX (60 FPS).
- Sidechain ducked under voice (V-M >= +14 dB).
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
VO_PATH = ROOT / "videos/20-sec-life-part-5/audio/voiceover_gemini_original.mp3"
OUT_PUBLIC = ROOT / "public/audio/20-sec-life-part-5/master_audio.mp3"
OUT_VIDEO = ROOT / "videos/20-sec-life-part-5/audio/master_audio.mp3"
TMP_RAW = ROOT / "videos/20-sec-life-part-5/audio/_raw_mix.wav"
TMP_VO = ROOT / "videos/20-sec-life-part-5/audio/_vo_48k.wav"

SR = 48000
DURATION_SEC = 30.20  # 1812 frames @ 60 FPS (VO 29.65s + 0.55s tail)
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
    cycle = [
        [174.61, 220.00, 261.63, 329.63],  # Fmaj7
        [146.83, 220.00, 261.63, 329.63],  # Dm9
        [116.54, 174.61, 220.00, 293.66],  # Bbmaj7
        [130.81, 196.00, 220.00, 261.63],  # C6
    ]
    bar_len = 3.80
    t = 0.0
    idx = 0
    while t < DURATION_SEC:
        end = min(t + bar_len, DURATION_SEC)
        freqs = cycle[idx % len(cycle)]
        s0, s1 = int(t * SR), min(int(end * SR), N_SAMPLES)
        lt = np.arange(s1 - s0, dtype=np.float32) / SR
        dur = end - t
        env = np.clip(lt / 0.22, 0.0, 1.0) * np.clip((dur - lt) / 0.45, 0.0, 1.0) * (0.55 + 0.45 * np.exp(-lt * 0.5))
        l_ch, r_ch = np.zeros_like(lt), np.zeros_like(lt)
        for i, f in enumerate(freqs):
            det = 1.0 + (0.0018 if i % 2 == 0 else -0.0018)
            l_ch += (np.sin(2 * np.pi * f * lt) + 0.14 * np.sin(2 * np.pi * 2 * f * lt) * np.exp(-lt * 1.8)) * (0.23 / len(freqs))
            r_ch += (np.sin(2 * np.pi * f * det * lt) + 0.14 * np.sin(2 * np.pi * 2 * f * det * lt) * np.exp(-lt * 1.8)) * (0.23 / len(freqs))
        bed[s0:s1, 0] += l_ch * env
        bed[s0:s1, 1] += r_ch * env
        t += bar_len
        idx += 1

    for beat_t in np.arange(0.5, DURATION_SEC - 0.8, 0.95):
        s0, blen = int(beat_t * SR), int(0.16 * SR)
        if s0 + blen >= N_SAMPLES:
            break
        lt = np.arange(blen, dtype=np.float32) / SR
        kick = np.sin(2 * np.pi * np.cumsum(86.0 * np.exp(-lt * 18.0) + 44.0) / SR) * np.exp(-lt * 16.0) * 0.12
        bed[s0:s0 + blen, 0] += kick
        bed[s0:s0 + blen, 1] += kick

    sos_lp = signal.butter(3, 1650, btype="lowpass", fs=SR, output="sos")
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


def sfx_sub(dur: float = 0.24, f0: float = 135.0, f1: float = 42.0) -> np.ndarray:
    t = np.arange(int(dur * SR), dtype=np.float32) / SR
    return np.sin(2 * np.pi * np.cumsum(f0 * np.exp(-t * np.log(f0 / f1) / dur)) / SR) * np.exp(-t * 13.0) * 0.65


def sfx_whoosh(dur: float = 0.20, f_lo: float = 350.0, f_hi: float = 2400.0) -> np.ndarray:
    rng = np.random.default_rng(105)
    n = int(dur * SR)
    sos = signal.butter(2, [f_lo, f_hi], btype="bandpass", fs=SR, output="sos")
    filt = signal.sosfiltfilt(sos, rng.standard_normal(n).astype(np.float32))
    env = np.maximum(0.0, np.sin(np.linspace(0.0, np.pi, n, dtype=np.float32))) ** 1.6
    return (filt * env * 0.45).astype(np.float32)


def sfx_pop(f: float = 520.0, dur: float = 0.09) -> np.ndarray:
    t = np.arange(int(dur * SR), dtype=np.float32) / SR
    return np.sin(2 * np.pi * np.cumsum(f * np.exp(-t * 11.0) + 180.0) / SR) * np.exp(-t * 36.0) * 0.45


def sfx_tick(f: float = 1150.0, dur: float = 0.045) -> np.ndarray:
    t = np.arange(int(dur * SR), dtype=np.float32) / SR
    return np.sin(2 * np.pi * f * t) * np.exp(-t * 82.0) * 0.36


def sfx_chime(freqs: list[float], dur: float = 0.65) -> np.ndarray:
    t = np.arange(int(dur * SR), dtype=np.float32) / SR
    out = np.zeros_like(t)
    for i, f in enumerate(freqs):
        out += np.sin(2 * np.pi * f * t) * np.exp(-t * (4.2 + i * 0.8)) * (0.28 / len(freqs))
    return out.astype(np.float32)


def main() -> None:
    vo = load_vo()
    speech_env = env_speech(vo)
    duck = 0.065 + (1.0 - speech_env) * 0.135
    bed_ducked = synth_warm_bed() * duck[:, None]

    mask = speech_env > 0.5
    vm_db = 20.0 * np.log10(float(np.sqrt(np.mean(vo[mask] ** 2) + 1e-12)) / float(np.sqrt(np.mean(bed_ducked[mask] ** 2) + 1e-12)))
    print(f"Pre-master Voice-to-Music separation: {vm_db:.2f} dB (target >= +14 dB)")

    sfx = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    f = lambda fr: fr / 60.0

    # S1: hook_magnet (f0000–f0253)
    add_stereo(sfx, sfx_sub(0.24, 140, 44), f(2), gain=0.26)
    add_stereo(sfx, sfx_pop(580), f(53), gain=0.20, pan=-0.15)
    add_stereo(sfx, sfx_whoosh(0.20, 380, 2600), f(242), gain=0.26)

    # S2: wheel_low (f0253–f0424)
    for k, fr in enumerate([292, 300, 308]):
        add_stereo(sfx, sfx_tick(880 + k * 110), f(fr), gain=0.14)
    add_stereo(sfx, sfx_pop(460), f(317), gain=0.22)
    add_stereo(sfx, sfx_whoosh(0.18, 450, 2800), f(414), gain=0.26)

    # S3: wheel_high (f0424–f0723)
    add_stereo(sfx, sfx_chime([523.25, 659.25], 0.45), f(463), gain=0.20)
    add_stereo(sfx, sfx_sub(0.22, 160, 48), f(546), gain=0.28)
    add_stereo(sfx, sfx_pop(640), f(612), gain=0.20, pan=0.2)
    add_stereo(sfx, sfx_whoosh(0.20, 300, 1800), f(712), gain=0.26)

    # S4: anchor_drop (f0723–f0967)
    add_stereo(sfx, sfx_sub(0.32, 125, 38), f(781), gain=0.34)
    add_stereo(sfx, sfx_pop(500), f(902), gain=0.20, pan=-0.2)
    add_stereo(sfx, sfx_whoosh(0.18, 500, 3000), f(956), gain=0.26)

    # S5: jacket_tag (f0967–f1221)
    add_stereo(sfx, sfx_tick(1180), f(1007), gain=0.22)
    add_stereo(sfx, sfx_pop(620), f(1175), gain=0.24, pan=0.15)
    add_stereo(sfx, sfx_whoosh(0.18, 420, 2400), f(1210), gain=0.26)

    # S6: worth_eighty (f1221–f1424)
    add_stereo(sfx, sfx_chime([440.0, 554.37], 0.40), f(1268), gain=0.18)
    add_stereo(sfx, sfx_sub(0.22, 130, 44), f(1384), gain=0.28)
    add_stereo(sfx, sfx_whoosh(0.20, 360, 2200), f(1414), gain=0.24)

    # S7: toss_anchor (f1424–f1812)
    add_stereo(sfx, sfx_pop(540), f(1496), gain=0.20)
    add_stereo(sfx, sfx_whoosh(0.18, 600, 3200), f(1538), gain=0.22, pan=0.25)
    add_stereo(sfx, sfx_chime([523.25, 659.25, 783.99, 1046.50], 1.10), f(1650), gain=0.26)

    fade_n = int(0.55 * SR)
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
    print("\n".join(eb.stderr.splitlines()[-18:]))


if __name__ == "__main__":
    main()
