#!/usr/bin/env python3
"""
Master audio builder for secret-business-models-part-2 ("McDonald's Isn't a Burger Shop—It's a Landlord").
Stereo 48 kHz mix: Gemini TTS VO + warm editorial Burgundy Rhodes pad (sidechain ducked >= +14 dB)
+ crisp tactile SFX locked to Whisper frames + 2-pass loudnorm to -13.5 LUFS ± 0.5, TP <= -0.5 dBFS.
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
SLUG = "secret-business-models-part-2"
VO_MP3 = ROOT / "videos" / SLUG / "audio" / "voiceover_gemini_original.mp3"
OUT_PUB = ROOT / "public" / "audio" / SLUG
OUT_VID = ROOT / "videos" / SLUG / "audio"
OUT_PUB.mkdir(parents=True, exist_ok=True)
OUT_VID.mkdir(parents=True, exist_ok=True)

SR = 48000
TARGET_DURATION = 49.80  # 2988 frames @ 60 FPS (VO 49.47s + 0.33s tail)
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
    """Warm editorial Burgundy Rhodes pad in F minor / Ab major (distinct from P1 D minor)."""
    t = np.arange(N_SAMPLES, dtype=np.float64) / SR
    chords = [
        [174.61, 207.65, 261.63, 311.13],  # Fm7
        [207.65, 261.63, 311.13, 392.00],  # Abmaj7
        [138.59, 207.65, 261.63, 329.63],  # Dbmaj7
        [155.56, 233.08, 293.66, 349.23],  # Eb9
    ]
    bar = 3.8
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
            det = 0.0017 * (j - 1.5)
            wave_l = 0.56 * np.sin(2 * np.pi * f * (1 - det) * tt) + 0.12 * np.sin(4 * np.pi * f * tt)
            wave_r = 0.56 * np.sin(2 * np.pi * f * (1 + det) * tt) + 0.12 * np.sin(4 * np.pi * f * tt)
            seg_l += wave_l * (0.27 / len(freqs))
            seg_r += wave_r * (0.27 / len(freqs))
        pad_l[s0:s1] += seg_l * env
        pad_r[s0:s1] += seg_r * env

    pulse = 0.89 + 0.11 * np.sin(2 * np.pi * 2.1 * t)
    pad = np.stack([pad_l * pulse, pad_r * pulse], axis=1).astype(np.float32)
    pad = lowpass(pad, 1250.0)

    fi = int(0.45 * SR)
    fo = int(1.6 * SR)
    pad[:fi] *= np.linspace(0, 1, fi, dtype=np.float32)[:, None]
    pad[-fo:] *= np.linspace(1, 0, fo, dtype=np.float32)[:, None]
    return pad


def add_whoosh(buf: np.ndarray, time_s: float, dur_s: float = 0.22, gain: float = 0.068):
    rng = np.random.default_rng(int(time_s * 1000) + 7)
    n = int(dur_s * SR)
    s0 = int(time_s * SR)
    if s0 < 0 or s0 >= N_SAMPLES:
        return
    n = min(n, N_SAMPLES - s0)
    noise = rng.standard_normal(n).astype(np.float32)
    w = bandpass(noise, 340.0, 2300.0)
    env = np.maximum(0.0, np.sin(np.linspace(0, np.pi, n, dtype=np.float32))) ** 1.65
    pan = np.linspace(0.72, 1.0, n, dtype=np.float32)
    buf[s0:s0 + n, 0] += w * env * gain * pan
    buf[s0:s0 + n, 1] += w * env * gain * (1.72 - pan)


def add_pop(buf: np.ndarray, time_s: float, freq: float = 158.0, gain: float = 0.09):
    dur = 0.12
    n = int(dur * SR)
    s0 = int(time_s * SR)
    if s0 < 0 or s0 >= N_SAMPLES:
        return
    n = min(n, N_SAMPLES - s0)
    t = np.arange(n, dtype=np.float32) / SR
    pitch = freq * np.exp(-16.0 * t)
    sig = np.sin(2 * np.pi * np.cumsum(pitch) / SR) * np.exp(-24.0 * t) * gain
    buf[s0:s0 + n, 0] += sig
    buf[s0:s0 + n, 1] += sig


def add_stamp_thud(buf: np.ndarray, time_s: float, gain: float = 0.14):
    """Crisp rubber-stamp lease thud for LANDLORD reveal."""
    dur = 0.18
    n = int(dur * SR)
    s0 = int(time_s * SR)
    if s0 < 0 or s0 >= N_SAMPLES:
        return
    n = min(n, N_SAMPLES - s0)
    t = np.arange(n, dtype=np.float32) / SR
    sub = np.sin(2 * np.pi * np.cumsum(110.0 * np.exp(-14.0 * t)) / SR) * np.exp(-18.0 * t)
    rng = np.random.default_rng(404)
    snap = bandpass(rng.standard_normal(n).astype(np.float32), 600.0, 2800.0) * np.exp(-42.0 * t) * 0.35
    sig = (sub + snap) * gain
    buf[s0:s0 + n, 0] += sig
    buf[s0:s0 + n, 1] += sig


def add_chime(buf: np.ndarray, time_s: float, freq: float = 587.33, gain: float = 0.048):
    dur = 0.52
    n = int(dur * SR)
    s0 = int(time_s * SR)
    if s0 < 0 or s0 >= N_SAMPLES:
        return
    n = min(n, N_SAMPLES - s0)
    t = np.arange(n, dtype=np.float32) / SR
    sig = (np.sin(2 * np.pi * freq * t) + 0.28 * np.sin(2 * np.pi * freq * 1.5 * t)) * np.exp(-6.8 * t) * gain
    buf[s0:s0 + n, 0] += sig
    buf[s0:s0 + n, 1] += sig


def build_sfx() -> np.ndarray:
    sfx = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    # Transition whooshes inside measured Whisper breath pauses
    transitions_f = [294, 981, 1255, 1406, 1776, 2164, 2510]
    for f in transitions_f:
        add_whoosh(sfx, (f - 6) / 60.0, dur_s=0.22, gain=0.066)

    # Tactile pops on peak kinetic slams
    hits_f = [200, 428, 625, 1127, 1560, 1726, 1882, 2008, 2255, 2422, 2873]
    for f in hits_f:
        add_pop(sfx, f / 60.0, freq=152.0, gain=0.082)

    # Signature rubber stamp thud on "landlord." (f1350)
    add_stamp_thud(sfx, 1350 / 60.0, gain=0.135)

    # Editorial chimes on key financial reveals ($26B, $10B, 84¢, closing seal)
    for f, hz in [(1127, 523.25), (1882, 622.25), (2422, 698.46), (2873, 523.25)]:
        add_chime(sfx, f / 60.0, freq=hz, gain=0.046)

    return sfx


def sidechain_duck(vo: np.ndarray, bed: np.ndarray, duck_db: float = -16.5) -> np.ndarray:
    mono = np.max(np.abs(vo), axis=1)
    win = int(0.08 * SR)
    kernel = np.ones(win, dtype=np.float32) / win
    env = np.convolve(mono, kernel, mode="same")
    active = np.clip((env - 0.016) / 0.048, 0.0, 1.0)
    b, a = butter(1, 3.2 / (SR / 2), btype="low")
    active = np.clip(filtfilt(b, a, active), 0.0, 1.0).astype(np.float32)
    duck_lin = 10 ** (duck_db / 20.0)
    gain = 1.0 - active * (1.0 - duck_lin)
    return bed * gain[:, None]


def parse_loudnorm_json(stderr: str) -> dict:
    m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", stderr, re.DOTALL)
    if not m:
        raise RuntimeError(f"Could not parse loudnorm JSON from ffmpeg:\n{stderr[-600:]}")
    return json.loads(m.group(0))


def measure_ebur128(path: Path) -> dict:
    proc = subprocess.run(
        ["ffmpeg", "-i", str(path), "-af", "ebur128=peak=true", "-f", "null", "-"],
        capture_output=True,
        text=True,
    )
    lufs, tp = None, None
    for line in proc.stderr.splitlines():
        if "I:" in line and "LUFS" in line:
            parts = line.split()
            for idx, p in enumerate(parts):
                if p == "I:" and idx + 1 < len(parts):
                    try:
                        lufs = float(parts[idx + 1])
                    except ValueError:
                        pass
        if "Peak:" in line and "dBFS" in line:
            parts = line.split()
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

    # True 2-pass loudnorm targeting -13.5 LUFS, TP -1.0 dBTP
    pass1 = subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(raw_wav),
            "-af", "loudnorm=I=-13.5:TP=-1.0:LRA=7.0:print_format=json",
            "-f", "null", "-",
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    m = parse_loudnorm_json(pass1.stderr)

    out_pub_mp3 = OUT_PUB / "master_audio.mp3"
    out_vid_mp3 = OUT_VID / "master_audio.mp3"
    af_pass2 = (
        f"loudnorm=I=-13.5:TP=-1.0:LRA=7.0:"
        f"measured_I={m['input_i']}:measured_TP={m['input_tp']}:"
        f"measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:"
        f"offset={m['target_offset']}:linear=true"
    )
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(raw_wav),
            "-af", af_pass2,
            "-ar", "48000", "-ac", "2", "-b:a", "192k",
            str(out_pub_mp3),
        ],
        check=True,
        capture_output=True,
    )
    out_vid_mp3.write_bytes(out_pub_mp3.read_bytes())
    raw_wav.unlink(missing_ok=True)

    stats = measure_ebur128(out_pub_mp3)
    stats["voice_to_music_db"] = round(v_to_m_db, 2)
    stats["duration_sec"] = TARGET_DURATION
    print(json.dumps(stats, indent=2))


if __name__ == "__main__":
    main()
