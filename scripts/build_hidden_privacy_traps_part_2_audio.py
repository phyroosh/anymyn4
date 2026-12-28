#!/usr/bin/env python3
"""
Master audio builder for Hidden Privacy Traps Part 2:
"Incognito Mode Doesn't Hide You at All"
Stereo 48 kHz mix, sleek subtle ducked bed (>= +14 dB V-M), crisp SFX locked
to exact Whisper frames, 2-pass loudnorm to -13.5 LUFS ± 0.5, TP <= -0.5 dBFS.
"""
from __future__ import annotations

import json
import subprocess
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy.signal import butter, filtfilt

ROOT = Path(__file__).resolve().parent.parent
SLUG = "hidden-privacy-traps-part-2"
VO_MP3 = ROOT / "videos" / SLUG / "audio" / "voiceover_gemini_original.mp3"
OUT_PUB = ROOT / "public" / "audio" / SLUG
OUT_VID = ROOT / "videos" / SLUG / "audio"
OUT_PUB.mkdir(parents=True, exist_ok=True)
OUT_VID.mkdir(parents=True, exist_ok=True)

SR = 48000
TARGET_DURATION = 47.50  # 2850 frames @ 60 FPS (VO ends at 46.38s + 1.12s resolve tail)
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


def synth_tech_pad() -> np.ndarray:
    """Sleek subtle Indigo-mood Rhodes/synth pad in F# minor / D major (clean low end, pocketed)."""
    t = np.arange(N_SAMPLES, dtype=np.float64) / SR
    chords = [
        [185.00, 220.00, 277.18, 329.63],  # F#m7
        [146.83, 220.00, 277.18, 329.63],  # Dmaj7
        [164.81, 207.65, 246.94, 329.63],  # Emaj7/E
        [138.59, 164.81, 207.65, 246.94],  # C#m7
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
            det = 0.0016 * (j - 1.5)
            wave_l = 0.52 * np.sin(2 * np.pi * f * (1 - det) * tt) + 0.12 * np.sin(4 * np.pi * f * tt)
            wave_r = 0.52 * np.sin(2 * np.pi * f * (1 + det) * tt) + 0.12 * np.sin(4 * np.pi * f * tt)
            seg_l += wave_l * (0.26 / len(freqs))
            seg_r += wave_r * (0.26 / len(freqs))
        pad_l[s0:s1] += seg_l * env
        pad_r[s0:s1] += seg_r * env

    pulse = 0.90 + 0.10 * np.sin(2 * np.pi * 2.1 * t)
    pad = np.stack([pad_l * pulse, pad_r * pulse], axis=1).astype(np.float32)
    pad = lowpass(pad, 1280.0)

    fi = int(0.55 * SR)
    fo = int(1.6 * SR)
    pad[:fi] *= np.linspace(0, 1, fi, dtype=np.float32)[:, None]
    pad[-fo:] *= np.linspace(1, 0, fo, dtype=np.float32)[:, None]
    return pad


def add_whoosh(buf: np.ndarray, time_s: float, dur_s: float = 0.24, gain: float = 0.072):
    rng = np.random.default_rng(int(time_s * 1000) + 7)
    n = int(dur_s * SR)
    s0 = int(time_s * SR)
    if s0 < 0 or s0 >= N_SAMPLES:
        return
    n = min(n, N_SAMPLES - s0)
    noise = rng.standard_normal(n).astype(np.float32)
    w = bandpass(noise, 340.0, 2350.0)
    env = np.maximum(0.0, np.sin(np.linspace(0, np.pi, n, dtype=np.float32))) ** 1.55
    pan = np.linspace(0.72, 1.0, n, dtype=np.float32)
    buf[s0:s0 + n, 0] += w * env * gain * pan
    buf[s0:s0 + n, 1] += w * env * gain * (1.72 - pan)


def add_pop(buf: np.ndarray, time_s: float, freq: float = 165.0, gain: float = 0.105):
    dur = 0.12
    n = int(dur * SR)
    s0 = int(time_s * SR)
    if s0 < 0 or s0 >= N_SAMPLES:
        return
    n = min(n, N_SAMPLES - s0)
    tt = np.arange(n, dtype=np.float32) / SR
    pitch = freq * np.exp(-tt * 23.0) + 46.0
    phase = 2 * np.pi * np.cumsum(pitch) / SR
    env = np.exp(-tt * 28.0)
    sig = np.sin(phase) * env * gain
    buf[s0:s0 + n, 0] += sig
    buf[s0:s0 + n, 1] += sig


def add_chime(buf: np.ndarray, time_s: float, freqs=(554.37, 659.25, 830.61), gain: float = 0.052):
    dur = 0.62
    n = int(dur * SR)
    s0 = int(time_s * SR)
    if s0 < 0 or s0 >= N_SAMPLES:
        return
    n = min(n, N_SAMPLES - s0)
    tt = np.arange(n, dtype=np.float32) / SR
    sig = np.zeros(n, dtype=np.float32)
    for idx, f in enumerate(freqs):
        delay = idx * 0.042
        mask = (tt >= delay).astype(np.float32)
        env = np.exp(-np.maximum(0, tt - delay) * 5.4) * mask
        sig += np.sin(2 * np.pi * f * (tt - delay)) * env * (gain / len(freqs)) * 2.0
    buf[s0:s0 + n, 0] += sig * 0.94
    buf[s0:s0 + n, 1] += sig * 1.06


def build_sfx() -> np.ndarray:
    sfx = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    # Scene transition whooshes locked to exact Whisper pause midpoints
    transition_frames = [364, 732, 851, 1280, 1618, 1846, 2098, 2310, 2534]
    for fr in transition_frames:
        add_whoosh(sfx, max(0.0, fr / 60.0 - 0.12), dur_s=0.25, gain=0.068)

    # Tactile kinetic pops locked to exact Whisper peak words
    pop_cues = [
        (323 / 60.0, 150.0, 0.105),  # S1: YOU.
        (648 / 60.0, 185.0, 0.085),  # S2: WIDE OPEN
        (782 / 60.0, 165.0, 0.100),  # S3: INCOGNITO
        (979 / 60.0, 175.0, 0.090),  # S4: DROPS IT
        (1470 / 60.0, 145.0, 0.108), # S5: THREE WATCHERS
        (1658 / 60.0, 195.0, 0.088), # S6: WEBSITES
        (1956 / 60.0, 165.0, 0.095), # S7: WI-FI
        (2188 / 60.0, 155.0, 0.100), # S8: PROVIDER
        (2485 / 60.0, 175.0, 0.090), # S9: DEVICE
        (2740 / 60.0, 180.0, 0.100), # S10: GLASS
    ]
    for ts, f, g in pop_cues:
        add_pop(sfx, ts, freq=f, gain=g)

    # Subtle glass/resolve chimes on local cleanup & closing seal
    add_chime(sfx, 1153 / 60.0, freqs=(554.37, 659.25, 830.61), gain=0.048)
    add_chime(sfx, 2766 / 60.0, freqs=(440.00, 554.37, 659.25), gain=0.052)
    return sfx


def compute_duck_envelope(vo: np.ndarray) -> np.ndarray:
    mono = np.max(np.abs(vo), axis=1)
    win = int(0.06 * SR)
    kernel = np.ones(win, dtype=np.float32) / win
    rms = np.sqrt(np.convolve(mono ** 2, kernel, mode="same") + 1e-12)
    speaking = (rms > 0.014).astype(np.float32)
    s_win = int(0.18 * SR)
    s_kern = np.ones(s_win, dtype=np.float32) / s_win
    smooth = np.convolve(speaking, s_kern, mode="same")
    smooth = np.clip(smooth * 1.4, 0.0, 1.0)
    return 1.0 - 0.82 * smooth  # ~ -15 dB ducking under speech


def rms_db(x: np.ndarray) -> float:
    val = float(np.sqrt(np.mean(x ** 2) + 1e-12))
    return 20.0 * np.log10(max(val, 1e-9))


def main():
    vo = load_vo()
    pad = synth_tech_pad()
    sfx = build_sfx()

    duck = compute_duck_envelope(vo)
    pad_base = pad * 0.62
    pad_ducked = pad_base * duck[:, None]

    active = np.max(np.abs(vo), axis=1) > 0.02
    v_db = rms_db(vo[active])
    m_db = rms_db(pad_ducked[active])
    print(f"Pre-master Voice RMS (active): {v_db:.2f} dBFS | Ducked Pad RMS: {m_db:.2f} dBFS | V-M Margin: {v_db - m_db:.2f} dB")

    mix = vo + pad_ducked + sfx
    pk = float(np.max(np.abs(mix)))
    if pk > 0.98:
        mix *= 0.95 / pk

    raw_wav = OUT_VID / "_raw_mix.wav"
    sf.write(str(raw_wav), mix, SR, subtype="PCM_24")

    pass1 = subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(raw_wav),
            "-af", "loudnorm=I=-13.5:TP=-1.0:LRA=11:print_format=json",
            "-f", "null", "-",
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    stderr = pass1.stderr
    j_start = stderr.rfind("{")
    j_end = stderr.rfind("}") + 1
    stats = json.loads(stderr[j_start:j_end])

    af = (
        f"loudnorm=I=-13.5:TP=-1.0:LRA=11:"
        f"measured_I={stats['input_i']}:measured_TP={stats['input_tp']}:"
        f"measured_LRA={stats['input_lra']}:measured_thresh={stats['input_thresh']}:"
        f"offset={stats['target_offset']}:linear=true:print_format=summary"
    )
    out_wav_vid = OUT_VID / "master_audio.wav"
    out_mp3_vid = OUT_VID / "master_audio.mp3"
    out_mp3_pub = OUT_PUB / "master_audio.mp3"

    subprocess.run(
        ["ffmpeg", "-y", "-i", str(raw_wav), "-af", af, "-ar", str(SR), "-c:a", "pcm_s24le", str(out_wav_vid)],
        check=True,
        capture_output=True,
    )
    subprocess.run(
        ["ffmpeg", "-y", "-i", str(out_wav_vid), "-c:a", "libmp3lame", "-b:a", "192k", str(out_mp3_vid)],
        check=True,
        capture_output=True,
    )
    subprocess.run(["cp", str(out_mp3_vid), str(out_mp3_pub)], check=True)
    raw_wav.unlink(missing_ok=True)

    chk = subprocess.run(
        ["ffmpeg", "-i", str(out_mp3_pub), "-af", "ebur128=peak=true", "-f", "null", "-"],
        capture_output=True,
        text=True,
        check=True,
    )
    tail = "\n".join(chk.stderr.strip().splitlines()[-12:])
    print("\n--- EBUR128 VERIFICATION ---")
    print(tail)


if __name__ == "__main__":
    main()
