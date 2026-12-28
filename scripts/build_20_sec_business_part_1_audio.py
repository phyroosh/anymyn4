#!/usr/bin/env python3
"""
Synthesize and master audio for 20-Sec Business Part 1 (Why Printers Are Cheap and Ink Costs Gold).
- Synthesizes warm subtle Burgundy-editorial lo-fi electric piano pad + tactile SFX via numpy/scipy.
- Locks SFX to real Whisper frame boundaries (60 FPS -> seconds).
- Sidechain ducks music under speech (>= +14 dB voice-to-music).
- Loudness normalizes to -13.5 LUFS ± 0.5, True Peak <= -0.5 dBFS using 2-pass ffmpeg loudnorm.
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
VO_PATH = ROOT / "videos/20-sec-business-part-1/audio/voiceover_gemini_original.mp3"
OUT_PUBLIC = ROOT / "public/audio/20-sec-business-part-1/master_audio.mp3"
OUT_VIDEO = ROOT / "videos/20-sec-business-part-1/audio/master_audio.mp3"
TMP_WAV = ROOT / "videos/20-sec-business-part-1/audio/_raw_mix.wav"
TMP_VO_WAV = ROOT / "videos/20-sec-business-part-1/audio/_vo_48k.wav"

SR = 48000
DURATION_SEC = 27.60  # 1656 frames @ 60 fps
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
    sos_hp = signal.butter(2, 85, btype="highpass", fs=SR, output="sos")
    out = signal.sosfiltfilt(sos_hp, out, axis=0).astype(np.float32)
    return out


def env_speech(vo: np.ndarray) -> np.ndarray:
    mono = np.mean(np.abs(vo), axis=1)
    win = int(0.06 * SR)
    kernel = np.ones(win, dtype=np.float32) / win
    rms = np.sqrt(np.convolve(mono * mono, kernel, mode="same") + 1e-12)
    active = np.clip((rms - 0.008) / 0.04, 0.0, 1.0)
    sos = signal.butter(1, 3.5, btype="lowpass", fs=SR, output="sos")
    return np.clip(signal.sosfiltfilt(sos, active), 0.0, 1.0).astype(np.float32)


def synth_lofi_bed() -> np.ndarray:
    """Warm, sharp Burgundy-editorial lo-fi Rhodes pad + minimal pulse."""
    bed = np.zeros((N_SAMPLES, 2), dtype=np.float32)

    # Minor-noir business groove: Am9 -> Fmaj7 -> Dm9 -> E7sus4
    chords = [
        (0.0, 4.0, [220.00, 261.63, 329.63, 392.00]),
        (4.0, 8.0, [174.61, 220.00, 261.63, 329.63]),
        (8.0, 12.0, [146.83, 174.61, 220.00, 261.63]),
        (12.0, 16.0, [164.81, 220.00, 246.94, 329.63]),
        (16.0, 20.0, [220.00, 261.63, 329.63, 392.00]),
        (20.0, 24.0, [174.61, 220.00, 261.63, 329.63]),
        (24.0, 27.6, [220.00, 261.63, 329.63, 392.00]),
    ]
    for start, end, freqs in chords:
        s0 = int(start * SR)
        s1 = min(int(end * SR), N_SAMPLES)
        lt = np.arange(s1 - s0, dtype=np.float32) / SR
        dur = end - start
        att = np.clip(lt / 0.30, 0.0, 1.0)
        rel = np.clip((dur - lt) / 0.50, 0.0, 1.0)
        env = (att * rel) ** 1.25
        l_sig = np.zeros_like(lt)
        r_sig = np.zeros_like(lt)
        for i, f in enumerate(freqs):
            detune = 1.0 + (0.0022 if i % 2 == 0 else -0.0022)
            l_sig += (np.sin(2 * np.pi * f * lt) + 0.18 * np.sin(4 * np.pi * f * lt) * np.exp(-lt * 0.8)) * (0.24 / len(freqs))
            r_sig += (np.sin(2 * np.pi * f * detune * lt) + 0.18 * np.sin(4 * np.pi * f * detune * lt) * np.exp(-lt * 0.8)) * (0.24 / len(freqs))
        bed[s0:s1, 0] += l_sig * env
        bed[s0:s1, 1] += r_sig * env

    # Subtle gentle pulse every 1.0s
    for beat_t in np.arange(0.5, 26.8, 1.0):
        s0 = int(beat_t * SR)
        blen = int(0.16 * SR)
        if s0 + blen >= N_SAMPLES:
            break
        lt = np.arange(blen, dtype=np.float32) / SR
        freq = 105.0 * np.exp(-lt * 20.0) + 46.0
        phase = 2 * np.pi * np.cumsum(freq) / SR
        kick = np.sin(phase) * np.exp(-lt * 17.0) * 0.12
        bed[s0:s0 + blen, 0] += kick
        bed[s0:s0 + blen, 1] += kick

    # Warm LPF + vocal pocket notch around 2.2 kHz
    sos_lp = signal.butter(2, 1800, btype="lowpass", fs=SR, output="sos")
    bed = signal.sosfiltfilt(sos_lp, bed, axis=0)
    b_notch, a_notch = signal.iirnotch(2200, Q=1.4, fs=SR)
    bed = signal.filtfilt(b_notch, a_notch, bed, axis=0).astype(np.float32)

    # Fade out cleanly over last 0.8s
    fade_len = int(0.8 * SR)
    bed[-fade_len:] *= np.linspace(1.0, 0.0, fade_len, dtype=np.float32)[:, None]
    return bed


def add_sfx(buf: np.ndarray, t_sec: float, wave: np.ndarray, gain: float = 1.0, pan: float = 0.0) -> None:
    s0 = int(round(t_sec * SR))
    if s0 < 0 or s0 >= N_SAMPLES:
        return
    n = min(len(wave), N_SAMPLES - s0)
    gl = gain * np.cos((pan + 1.0) * np.pi / 4.0)
    gr = gain * np.sin((pan + 1.0) * np.pi / 4.0)
    buf[s0:s0 + n, 0] += wave[:n] * gl
    buf[s0:s0 + n, 1] += wave[:n] * gr


def make_thud(dur: float = 0.18, f0: float = 120.0, f1: float = 42.0) -> np.ndarray:
    t = np.arange(int(dur * SR), dtype=np.float32) / SR
    freq = f0 * np.exp(-t * 16.0) + f1
    return np.sin(2 * np.pi * np.cumsum(freq) / SR) * np.exp(-t * 18.0)


def make_click(dur: float = 0.04, freq: float = 1800.0) -> np.ndarray:
    t = np.arange(int(dur * SR), dtype=np.float32) / SR
    return (np.sin(2 * np.pi * freq * t) + 0.35 * np.sin(2 * np.pi * freq * 2.3 * t)) * np.exp(-t * 95.0)


def make_whoosh(dur: float = 0.24, f_start: float = 350.0, f_end: float = 2400.0) -> np.ndarray:
    rng = np.random.default_rng(7)
    n = int(dur * SR)
    noise = rng.standard_normal(n).astype(np.float32)
    t = np.arange(n, dtype=np.float32) / SR
    env = np.sin(np.pi * np.clip(t / dur, 0.0, 1.0)) ** 1.6
    sos_bp = signal.butter(2, [min(f_start, f_end), max(f_start, f_end)], btype="bandpass", fs=SR, output="sos")
    return signal.sosfiltfilt(sos_bp, noise).astype(np.float32) * env * 0.45


def make_coin() -> np.ndarray:
    dur = 0.36
    t = np.arange(int(dur * SR), dtype=np.float32) / SR
    return (0.65 * np.sin(2 * np.pi * 1568 * t) + 0.35 * np.sin(2 * np.pi * 2637 * t)) * np.exp(-t * 10.0)


def make_chord_swell(dur: float = 1.2) -> np.ndarray:
    t = np.arange(int(dur * SR), dtype=np.float32) / SR
    env = np.sin(np.pi * np.clip(t / dur, 0.0, 1.0)) ** 1.4
    return (
        np.sin(2 * np.pi * 220.0 * t)
        + np.sin(2 * np.pi * 329.63 * t)
        + 0.7 * np.sin(2 * np.pi * 440.0 * t)
    ) * 0.18 * env


def synth_sfx() -> np.ndarray:
    sfx = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    f2s = lambda f: f / 60.0

    # Scene 1: price_shock
    add_sfx(sfx, f2s(2), make_thud(0.20, 115, 42), gain=0.22)
    add_sfx(sfx, f2s(72), make_click(0.05, 1600), gain=0.14, pan=-0.2)
    add_sfx(sfx, f2s(220), make_thud(0.22, 140, 48), gain=0.24, pan=0.2)
    add_sfx(sfx, f2s(248), make_whoosh(0.22, 380, 2200), gain=0.26)

    # Scene 2: how_math
    add_sfx(sfx, f2s(260), make_click(0.04, 2100), gain=0.13)
    add_sfx(sfx, f2s(332), make_click(0.06, 1300), gain=0.16)
    add_sfx(sfx, f2s(360), make_whoosh(0.22, 500, 2600), gain=0.24)

    # Scene 3: ticket_booth
    add_sfx(sfx, f2s(473), make_click(0.05, 1900), gain=0.12)
    add_sfx(sfx, f2s(600), make_coin(), gain=0.16, pan=0.15)
    add_sfx(sfx, f2s(658), make_whoosh(0.24, 900, 280), gain=0.26)

    # Scene 4: locked_tank
    add_sfx(sfx, f2s(806), make_click(0.04, 1500), gain=0.15)
    add_sfx(sfx, f2s(820), make_thud(0.14, 180, 70), gain=0.18)
    add_sfx(sfx, f2s(876), make_whoosh(0.20, 900, 3200), gain=0.24)

    # Scene 5: gallon_shock
    add_sfx(sfx, f2s(940), make_click(0.04, 2000), gain=0.13)
    for k in range(5):
        add_sfx(sfx, f2s(1048 + k * 7), make_click(0.025, 1100 + k * 220), gain=0.11)
    add_sfx(sfx, f2s(1082), make_thud(0.28, 130, 38), gain=0.28)
    add_sfx(sfx, f2s(1160), make_whoosh(0.22, 420, 2400), gain=0.25)

    # Scene 6: razor_blade
    add_sfx(sfx, f2s(1214), make_click(0.04, 2400), gain=0.14)
    for idx, fr in enumerate([1352, 1368, 1384, 1400]):
        add_sfx(sfx, f2s(fr), make_click(0.045, 950 + idx * 180), gain=0.13, pan=-0.2 + idx * 0.13)
    add_sfx(sfx, f2s(1436), make_whoosh(0.22, 1200, 300), gain=0.25)

    # Scene 7: price_refill_seal
    add_sfx(sfx, f2s(1502), make_thud(0.22, 125, 44), gain=0.22)
    add_sfx(sfx, f2s(1575), make_chord_swell(1.45), gain=0.24)
    return sfx


def measure_rms_db(x: np.ndarray) -> float:
    rms = float(np.sqrt(np.mean(x * x) + 1e-12))
    return 20.0 * np.log10(max(rms, 1e-9))


def main() -> None:
    OUT_PUBLIC.parent.mkdir(parents=True, exist_ok=True)
    OUT_VIDEO.parent.mkdir(parents=True, exist_ok=True)

    vo = load_vo()
    speech_env = env_speech(vo)
    bed = synth_lofi_bed()
    sfx = synth_sfx()

    # Sidechain duck music under speech: voice-to-music >= +14 dB
    # Ducked gain 0.045 (~-27 dB rel), open pause gain 0.18
    duck_gain = (0.18 - 0.135 * speech_env)[:, None]
    bed_ducked = bed * duck_gain

    # Print RMS telemetry
    active_mask = speech_env > 0.3
    vo_db = measure_rms_db(vo[active_mask])
    bed_db = measure_rms_db(bed_ducked[active_mask])
    sfx_db = measure_rms_db(sfx[np.abs(sfx).mean(axis=1) > 1e-4])
    print(f"Pre-norm active VO RMS: {vo_db:.2f} dBFS | Ducked BGM: {bed_db:.2f} dBFS | Diff: {vo_db - bed_db:+.2f} dB")
    print(f"Pre-norm SFX active RMS: {sfx_db:.2f} dBFS | Diff vs VO: {vo_db - sfx_db:+.2f} dB")

    mix = vo + bed_ducked + sfx * 0.72
    peak = float(np.max(np.abs(mix)))
    if peak > 0.95:
        mix = mix * (0.95 / peak)

    sf.write(str(TMP_WAV), mix, SR, subtype="FLOAT")

    # 2-pass ffmpeg loudnorm to -13.5 LUFS, TP -1.0 dBTP
    pass1 = subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(TMP_WAV),
            "-af", "loudnorm=I=-13.5:TP=-1.0:LRA=7:print_format=json",
            "-f", "null", "-",
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", pass1.stderr, re.S)
    assert m, f"loudnorm pass1 JSON not found:\n{pass1.stderr[-500:]}"
    stats = json.loads(m.group(0))
    af_pass2 = (
        f"loudnorm=I=-13.5:TP=-1.0:LRA=7:"
        f"measured_I={stats['input_i']}:measured_TP={stats['input_tp']}:"
        f"measured_LRA={stats['input_lra']}:measured_thresh={stats['input_thresh']}:"
        f"offset={stats['target_offset']}:linear=true"
    )
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(TMP_WAV),
            "-af", af_pass2,
            "-ar", "48000", "-ac", "2", "-c:a", "libmp3lame", "-b:a", "192k",
            str(OUT_PUBLIC),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    OUT_VIDEO.write_bytes(OUT_PUBLIC.read_bytes())

    # Verify final LUFS / TP with ebur128
    eb = subprocess.run(
        ["ffmpeg", "-i", str(OUT_PUBLIC), "-af", "ebur128=peak=true", "-f", "null", "-"],
        capture_output=True,
        text=True,
        check=True,
    )
    for line in eb.stderr.splitlines():
        if any(k in line for k in ("I:", "TP:", "LRA:", "Peak:")):
            print("  ebur128:", line.strip())

    # Cleanup temps
    for p in (TMP_WAV, TMP_VO_WAV):
        if p.exists():
            p.unlink()
    print(f"Mastered -> {OUT_PUBLIC}")


if __name__ == "__main__":
    main()
