#!/usr/bin/env python3
"""
Master audio builder for 20-sec-business-part-2 ("Why Ikea Makes You Walk One Giant Maze").
Stereo 48 kHz mix: Gemini TTS VO + crisp ducked Burgundy Rhodes pad (>= +14 dB V-M)
+ Whisper-locked SFX + true 2-pass loudnorm to -13.5 LUFS ± 0.5, TP <= -0.5 dBFS.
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
SLUG = "20-sec-business-part-2"
VO_MP3 = ROOT / "videos" / SLUG / "audio" / "voiceover_gemini_original.mp3"
OUT_PUB = ROOT / "public" / "audio" / SLUG
OUT_VID = ROOT / "videos" / SLUG / "audio"
OUT_PUB.mkdir(parents=True, exist_ok=True)
OUT_VID.mkdir(parents=True, exist_ok=True)

SR = 48000
TARGET_DURATION = 26.80  # 1608 frames @ 60 FPS (VO 26.43s + 0.37s tail)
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
    """Warm playful editorial Burgundy Rhodes pad in G minor / Bb major."""
    t = np.arange(N_SAMPLES, dtype=np.float64) / SR
    chords = [
        [196.00, 233.08, 293.66, 349.23],  # Gm7
        [233.08, 293.66, 349.23, 440.00],  # Bbmaj7
        [155.56, 233.08, 293.66, 392.00],  # Ebmaj7
        [174.61, 220.00, 261.63, 349.23],  # F
    ]
    bar = 3.2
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
            det = 0.0016 * (j - 1.5)
            seg_l += (0.55 * np.sin(2 * np.pi * f * (1 - det) * tt) + 0.12 * np.sin(4 * np.pi * f * tt)) * (0.26 / len(freqs))
            seg_r += (0.55 * np.sin(2 * np.pi * f * (1 + det) * tt) + 0.12 * np.sin(4 * np.pi * f * tt)) * (0.26 / len(freqs))
        pad_l[s0:s1] += seg_l * env
        pad_r[s0:s1] += seg_r * env

    pulse = 0.90 + 0.10 * np.sin(2 * np.pi * 2.2 * t)
    pad = lowpass(np.stack([pad_l * pulse, pad_r * pulse], axis=1).astype(np.float32), 1300.0)
    fi, fo = int(0.35 * SR), int(1.4 * SR)
    pad[:fi] *= np.linspace(0, 1, fi, dtype=np.float32)[:, None]
    pad[-fo:] *= np.linspace(1, 0, fo, dtype=np.float32)[:, None]
    return pad


def add_whoosh(buf: np.ndarray, time_s: float, dur_s: float = 0.21, gain: float = 0.068):
    rng = np.random.default_rng(int(time_s * 1000) + 19)
    n = int(dur_s * SR)
    s0 = int(time_s * SR)
    if s0 < 0 or s0 >= N_SAMPLES:
        return
    n = min(n, N_SAMPLES - s0)
    w = bandpass(rng.standard_normal(n).astype(np.float32), 360.0, 2400.0)
    env = np.maximum(0.0, np.sin(np.linspace(0, np.pi, n, dtype=np.float32))) ** 1.65
    pan = np.linspace(0.72, 1.0, n, dtype=np.float32)
    buf[s0:s0 + n, 0] += w * env * gain * pan
    buf[s0:s0 + n, 1] += w * env * gain * (1.72 - pan)


def add_pop(buf: np.ndarray, time_s: float, freq: float = 162.0, gain: float = 0.088):
    n = int(0.12 * SR)
    s0 = int(time_s * SR)
    if s0 < 0 or s0 >= N_SAMPLES:
        return
    n = min(n, N_SAMPLES - s0)
    t = np.arange(n, dtype=np.float32) / SR
    sig = np.sin(2 * np.pi * np.cumsum(freq * np.exp(-16.0 * t)) / SR) * np.exp(-24.0 * t) * gain
    buf[s0:s0 + n, 0] += sig
    buf[s0:s0 + n, 1] += sig


def add_chime(buf: np.ndarray, time_s: float, freq: float = 587.33, gain: float = 0.046):
    n = int(0.48 * SR)
    s0 = int(time_s * SR)
    if s0 < 0 or s0 >= N_SAMPLES:
        return
    n = min(n, N_SAMPLES - s0)
    t = np.arange(n, dtype=np.float32) / SR
    sig = (np.sin(2 * np.pi * freq * t) + 0.25 * np.sin(2 * np.pi * freq * 1.5 * t)) * np.exp(-7.0 * t) * gain
    buf[s0:s0 + n, 0] += sig
    buf[s0:s0 + n, 1] += sig


def build_sfx() -> np.ndarray:
    sfx = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    for f in [311, 422, 604, 975, 1252]:
        add_whoosh(sfx, (f - 6) / 60.0)
    for f in [270, 389, 536, 701, 1177, 1432, 1524]:
        add_pop(sfx, f / 60.0, freq=156.0, gain=0.082)
    for f, hz in [(536, 587.33), (1177, 698.46), (1432, 523.25)]:
        add_chime(sfx, f / 60.0, freq=hz)
    return sfx


def sidechain_duck(vo: np.ndarray, bed: np.ndarray, duck_db: float = -16.5) -> np.ndarray:
    mono = np.max(np.abs(vo), axis=1)
    win = int(0.08 * SR)
    env = np.convolve(mono, np.ones(win, dtype=np.float32) / win, mode="same")
    active = np.clip((env - 0.016) / 0.048, 0.0, 1.0)
    b, a = butter(1, 3.2 / (SR / 2), btype="low")
    active = np.clip(filtfilt(b, a, active), 0.0, 1.0).astype(np.float32)
    duck_lin = 10 ** (duck_db / 20.0)
    return bed * (1.0 - active * (1.0 - duck_lin))[:, None]


def parse_loudnorm_json(stderr: str) -> dict:
    m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", stderr, re.DOTALL)
    if not m:
        raise RuntimeError(f"Could not parse loudnorm JSON:\n{stderr[-500:]}")
    return json.loads(m.group(0))


def measure_ebur128(path: Path) -> dict:
    proc = subprocess.run(
        ["ffmpeg", "-i", str(path), "-af", "ebur128=peak=true", "-f", "null", "-"],
        capture_output=True, text=True,
    )
    lufs, tp = None, None
    for line in proc.stderr.splitlines():
        parts = line.split()
        if "I:" in line and "LUFS" in line:
            for idx, p in enumerate(parts):
                if p == "I:" and idx + 1 < len(parts):
                    try:
                        lufs = float(parts[idx + 1])
                    except ValueError:
                        pass
        if "Peak:" in line and "dBFS" in line:
            for idx, p in enumerate(parts):
                if p == "Peak:" and idx + 1 < len(parts):
                    try:
                        tp = float(parts[idx + 1])
                    except ValueError:
                        pass
    return {"lufs": lufs, "true_peak_dbfs": tp}


def main():
    vo = load_vo()
    pad = synth_warm_pad() * 0.25
    sfx = build_sfx()
    pad_ducked = sidechain_duck(vo, pad, duck_db=-16.5)

    vo_rms = float(np.sqrt(np.mean(vo ** 2)) + 1e-12)
    pad_rms = float(np.sqrt(np.mean(pad_ducked ** 2)) + 1e-12)
    v_to_m_db = 20.0 * np.log10(vo_rms / pad_rms)

    mix = vo + pad_ducked + sfx
    peak = float(np.max(np.abs(mix)))
    if peak > 0.92:
        mix *= 0.92 / peak

    raw_wav = OUT_VID / "_mix_raw.wav"
    sf.write(str(raw_wav), mix, SR, subtype="PCM_24")

    pass1 = subprocess.run(
        ["ffmpeg", "-y", "-i", str(raw_wav), "-af", "loudnorm=I=-13.5:TP=-1.0:LRA=7.0:print_format=json", "-f", "null", "-"],
        capture_output=True, text=True, check=True,
    )
    m = parse_loudnorm_json(pass1.stderr)
    af_pass2 = (
        f"loudnorm=I=-13.5:TP=-1.0:LRA=7.0:"
        f"measured_I={m['input_i']}:measured_TP={m['input_tp']}:"
        f"measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:"
        f"offset={m['target_offset']}:linear=true"
    )
    out_pub_mp3 = OUT_PUB / "master_audio.mp3"
    out_vid_mp3 = OUT_VID / "master_audio.mp3"
    subprocess.run(
        ["ffmpeg", "-y", "-i", str(raw_wav), "-af", af_pass2, "-ar", "48000", "-ac", "2", "-b:a", "192k", str(out_pub_mp3)],
        check=True, capture_output=True,
    )
    out_vid_mp3.write_bytes(out_pub_mp3.read_bytes())
    raw_wav.unlink(missing_ok=True)

    stats = measure_ebur128(out_pub_mp3)
    stats["voice_to_music_db"] = round(v_to_m_db, 2)
    stats["duration_sec"] = TARGET_DURATION
    print(json.dumps(stats, indent=2))


if __name__ == "__main__":
    main()
