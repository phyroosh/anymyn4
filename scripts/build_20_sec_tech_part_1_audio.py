#!/usr/bin/env python3
"""
Synthesize and master audio for 20-Sec Tech Part 1 (Why Airplane Mode Charges Your Phone Faster).
- Zero external SFX folder required: synthesizes warm subtle lo-fi pad + tactile SFX via numpy/scipy.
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
VO_PATH = ROOT / "videos/20-sec-tech-part-1/audio/voiceover_gemini_original.mp3"
OUT_PUBLIC = ROOT / "public/audio/20-sec-tech-part-1/master_audio.mp3"
OUT_VIDEO = ROOT / "videos/20-sec-tech-part-1/audio/master_audio.mp3"
TMP_WAV = ROOT / "videos/20-sec-tech-part-1/audio/_raw_mix.wav"
TMP_VO_WAV = ROOT / "videos/20-sec-tech-part-1/audio/_vo_48k.wav"

SR = 48000
DURATION_SEC = 31.00  # 1860 frames @ 60 fps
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
    # Pad or trim to exact duration
    out = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    n = min(len(data), N_SAMPLES)
    out[:n] = data[:n]
    # Gentle vocal HPF (80 Hz) + presence shelf
    sos_hp = signal.butter(2, 80, btype="highpass", fs=SR, output="sos")
    out = signal.sosfiltfilt(sos_hp, out, axis=0).astype(np.float32)
    return out


def env_speech(vo: np.ndarray) -> np.ndarray:
    mono = np.mean(np.abs(vo), axis=1)
    win = int(0.06 * SR)
    kernel = np.ones(win, dtype=np.float32) / win
    rms = np.sqrt(np.convolve(mono * mono, kernel, mode="same") + 1e-12)
    active = np.clip((rms - 0.008) / 0.04, 0.0, 1.0)
    # Smooth release so ducking breathes cleanly
    sos = signal.butter(1, 3.5, btype="lowpass", fs=SR, output="sos")
    smooth = np.clip(signal.sosfiltfilt(sos, active), 0.0, 1.0).astype(np.float32)
    return smooth


def synth_lofi_bed() -> np.ndarray:
    """Warm, minimal Indigo-tech lo-fi electric piano pad + soft pulse."""
    t = np.arange(N_SAMPLES, dtype=np.float32) / SR
    bed = np.zeros((N_SAMPLES, 2), dtype=np.float32)

    # Chord progression: Fmaj7 -> Dm7 -> Bbmaj7 -> C6 (looped softly every 8s)
    chords = [
        (0.0, 4.0, [174.61, 220.00, 261.63, 329.63]),
        (4.0, 8.0, [146.83, 174.61, 220.00, 261.63]),
        (8.0, 12.0, [233.08, 293.66, 349.23, 440.00]),
        (12.0, 16.0, [196.00, 246.94, 293.66, 329.63]),
        (16.0, 20.0, [174.61, 220.00, 261.63, 329.63]),
        (20.0, 24.0, [146.83, 220.00, 261.63, 349.23]),
        (24.0, 28.0, [233.08, 293.66, 349.23, 440.00]),
        (28.0, 31.0, [174.61, 220.00, 261.63, 329.63]),
    ]

    for start, end, freqs in chords:
        s0 = int(start * SR)
        s1 = min(int(end * SR), N_SAMPLES)
        local_t = np.arange(s1 - s0, dtype=np.float32) / SR
        dur = end - start
        # Soft attack / warm release envelope
        att = np.clip(local_t / 0.35, 0.0, 1.0)
        rel = np.clip((dur - local_t) / 0.55, 0.0, 1.0)
        env = (att * rel) ** 1.3
        chord_l = np.zeros_like(local_t)
        chord_r = np.zeros_like(local_t)
        for i, f in enumerate(freqs):
            detune = 1.0 + (0.0025 if i % 2 == 0 else -0.0025)
            w_l = np.sin(2 * np.pi * f * local_t) + 0.22 * np.sin(2 * np.pi * 2 * f * local_t) * np.exp(-local_t * 0.7)
            w_r = np.sin(2 * np.pi * f * detune * local_t) + 0.22 * np.sin(2 * np.pi * 2 * f * detune * local_t) * np.exp(-local_t * 0.7)
            chord_l += w_l * (0.24 / len(freqs))
            chord_r += w_r * (0.24 / len(freqs))
        bed[s0:s1, 0] += chord_l * env
        bed[s0:s1, 1] += chord_r * env

    # Subtle gentle sub-pulse every 0.5s (120 BPM)
    rng = np.random.default_rng(42)
    for beat_t in np.arange(0.5, 30.0, 1.0):
        s0 = int(beat_t * SR)
        blen = int(0.18 * SR)
        if s0 + blen >= N_SAMPLES:
            break
        lt = np.arange(blen, dtype=np.float32) / SR
        freq = 110.0 * np.exp(-lt * 18.0) + 48.0
        phase = 2 * np.pi * np.cumsum(freq) / SR
        kick = np.sin(phase) * np.exp(-lt * 16.0) * 0.14
        bed[s0:s0 + blen, 0] += kick
        bed[s0:s0 + blen, 1] += kick

    # Warm low-pass filter + vocal pocket notch around 2.2 kHz
    sos_lp = signal.butter(2, 1100, btype="lowpass", fs=SR, output="sos")
    bed = signal.sosfiltfilt(sos_lp, bed, axis=0).astype(np.float32)
    b_notch, a_notch = signal.iirpeak(2200.0, Q=1.5, fs=SR)
    # Subtract a bit of 2.2kHz band
    bed -= 0.45 * signal.filtfilt(b_notch, a_notch, bed, axis=0).astype(np.float32)

    # Gentle warm vinyl/air whisper
    bed += rng.normal(0, 0.00025, bed.shape).astype(np.float32)

    # Fade in (0.35s) and resolving fade out (1.4s)
    fade_in = np.clip(t / 0.35, 0.0, 1.0)
    fade_out = np.clip((DURATION_SEC - t) / 1.4, 0.0, 1.0)
    bed *= (fade_in * fade_out)[:, None]
    return bed


def add_stereo(buf: np.ndarray, sig: np.ndarray, time_sec: float, gain: float = 1.0, pan: float = 0.0):
    s0 = int(round(time_sec * SR))
    if s0 < 0 or s0 >= N_SAMPLES:
        return
    n = min(len(sig), N_SAMPLES - s0)
    g_l = gain * np.sqrt(0.5 * (1.0 - pan))
    g_r = gain * np.sqrt(0.5 * (1.0 + pan))
    buf[s0:s0 + n, 0] += sig[:n] * g_l
    buf[s0:s0 + n, 1] += sig[:n] * g_r


def sfx_whoosh(dur: float = 0.24, f_start: float = 400, f_end: float = 2200) -> np.ndarray:
    rng = np.random.default_rng(7)
    n = int(dur * SR)
    t = np.linspace(0, 1, n, dtype=np.float32)
    noise = rng.normal(0, 1, n).astype(np.float32)
    sos = signal.butter(2, [f_start, f_end], btype="bandpass", fs=SR, output="sos")
    filt = signal.sosfiltfilt(sos, noise).astype(np.float32)
    env = np.maximum(0.0, np.sin(np.pi * t)) ** 1.7
    return filt * env * 0.45


def sfx_pop(freq: float = 520.0, dur: float = 0.09) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    f = freq * (1.0 + 0.45 * np.exp(-t * 60.0))
    phase = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(phase) * np.exp(-t * 36.0) * 0.42


def sfx_toggle_click() -> np.ndarray:
    """Crisp tactile Apple-style Airplane Mode toggle click."""
    n = int(0.11 * SR)
    t = np.arange(n, dtype=np.float32) / SR
    body = np.sin(2 * np.pi * 1150 * t) * np.exp(-t * 90.0) * 0.5
    click = np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 140.0) * 0.35
    tail = np.sin(2 * np.pi * 680 * t) * np.exp(-t * 35.0) * 0.25
    return (body + click + tail).astype(np.float32)


def sfx_chime(freqs=(523.25, 659.25, 783.99), dur: float = 0.65) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    out = np.zeros(n, dtype=np.float32)
    for i, f in enumerate(freqs):
        delay = int(i * 0.055 * SR)
        if delay >= n:
            continue
        lt = t[:n - delay]
        out[delay:] += np.sin(2 * np.pi * f * lt) * np.exp(-lt * 5.2) * (0.28 / len(freqs))
    return out


def sfx_radar_ping(freq: float = 1280.0) -> np.ndarray:
    n = int(0.28 * SR)
    t = np.arange(n, dtype=np.float32) / SR
    return (np.sin(2 * np.pi * freq * t) * np.exp(-t * 14.0) * 0.25).astype(np.float32)


def build_sfx() -> np.ndarray:
    sfx = np.zeros((N_SAMPLES, 2), dtype=np.float32)

    # Transition whooshes inside breath pauses (exact frame/60.0)
    transitions = [
        (326 / 60.0 - 0.10, 0.22, -0.25),   # S1 -> S2
        (496 / 60.0 - 0.10, 0.22, 0.20),    # S2 -> S3
        (728 / 60.0 - 0.10, 0.24, -0.20),   # S3 -> S4
        (948 / 60.0 - 0.10, 0.22, 0.25),    # S4 -> S5
        (1118 / 60.0 - 0.10, 0.24, 0.0),    # S5 -> S6 (Pivot)
        (1301 / 60.0 - 0.10, 0.22, 0.15),   # S6 -> S7
        (1462 / 60.0 - 0.10, 0.24, -0.15),  # S7 -> S8
        (1654 / 60.0 - 0.10, 0.24, 0.0),    # S8 -> S9
    ]
    for ts, dur, pan in transitions:
        add_stereo(sfx, sfx_whoosh(dur), ts, gain=0.22, pan=pan)

    # Key visual action cues synced to Whisper timestamps
    add_stereo(sfx, sfx_pop(320, 0.09), 0.22, gain=0.24, pan=0.0)          # "20%"
    add_stereo(sfx, sfx_pop(580, 0.08), 3.78, gain=0.22, pan=0.1)          # "switch"
    add_stereo(sfx, sfx_pop(440, 0.08), 6.32, gain=0.20, pan=-0.1)         # "lock"
    add_stereo(sfx, sfx_radar_ping(1180), 9.45, gain=0.18, pan=-0.25)      # "Wi-Fi"
    add_stereo(sfx, sfx_radar_ping(1420), 10.22, gain=0.18, pan=0.25)      # "Bluetooth"
    add_stereo(sfx, sfx_radar_ping(960), 11.45, gain=0.20, pan=0.0)        # "towers"
    add_stereo(sfx, sfx_pop(260, 0.12), 13.68, gain=0.24, pan=0.0)         # "yells"
    add_stereo(sfx, sfx_pop(220, 0.12), 16.30, gain=0.22, pan=-0.15)       # "wastes"

    # Hero Airplane Mode toggle click + epiphany chime
    add_stereo(sfx, sfx_toggle_click(), 19.35, gain=0.52, pan=0.0)         # "airplane mode"
    add_stereo(sfx, sfx_chime((523.25, 659.25, 1046.5), 0.72), 20.95, gain=0.32, pan=0.0)  # "go quiet"

    # Green fill boost + calm closing resolve chime
    add_stereo(sfx, sfx_chime((587.33, 739.99, 880.0), 0.55), 23.38, gain=0.26, pan=0.0)   # "fills"
    add_stereo(sfx, sfx_pop(490, 0.08), 25.55, gain=0.18, pan=0.0)         # "few minutes"
    add_stereo(sfx, sfx_toggle_click(), 29.08, gain=0.40, pan=0.0)         # "flip"
    add_stereo(sfx, sfx_chime((523.25, 659.25, 783.99, 1046.5), 1.05), 29.96, gain=0.32, pan=0.0)  # "plane"

    return sfx


def measure_loudness(path: Path) -> tuple[float, float]:
    res = subprocess.run(
        ["ffmpeg", "-i", str(path), "-af", "ebur128=peak=true", "-f", "null", "-"],
        capture_output=True,
        text=True,
    )
    txt = res.stderr
    m_i = re.findall(r"I:\s+(-?\d+\.\d+)\s+LUFS", txt)
    m_tp = re.findall(r"Peak:\s+(-?\d+\.\d+)\s+dBFS", txt)
    i_val = float(m_i[-1]) if m_i else -99.0
    tp_val = float(m_tp[-1]) if m_tp else 0.0
    return i_val, tp_val


def main() -> None:
    OUT_PUBLIC.parent.mkdir(parents=True, exist_ok=True)
    OUT_VIDEO.parent.mkdir(parents=True, exist_ok=True)

    vo = load_vo()
    speech = env_speech(vo)
    bed = synth_lofi_bed()
    sfx = build_sfx()

    # Sidechain duck music under speech: full 0.22 in pauses, ducked 0.065 under voice (~14-18 dB below VO)
    duck_gain = (0.20 * (1.0 - speech) + 0.065 * speech)[:, None]
    mix = vo * 1.0 + bed * duck_gain + sfx * 0.72

    # Soft peak safety before loudnorm
    peak = float(np.max(np.abs(mix)))
    if peak > 0.95:
        mix *= 0.92 / peak

    # Report voice-to-music ratio during active speech
    active = speech > 0.5
    vo_rms = 20 * np.log10(np.sqrt(np.mean(vo[active] ** 2)) + 1e-12)
    bed_rms = 20 * np.log10(np.sqrt(np.mean((bed * duck_gain)[active] ** 2)) + 1e-12)
    print(f"Speech VO RMS: {vo_rms:.2f} dBFS | Ducked Bed RMS: {bed_rms:.2f} dBFS | Diff: +{vo_rms - bed_rms:.2f} dB")

    sf.write(TMP_WAV, mix, SR, subtype="PCM_24")

    # Two-pass ffmpeg loudnorm targeting -13.5 LUFS, TP -1.0 dBTP
    p1 = subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(TMP_WAV),
            "-af", "loudnorm=I=-13.5:TP=-1.0:LRA=9:print_format=json",
            "-f", "null", "-",
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    j_start = p1.stderr.rfind("{")
    j_end = p1.stderr.rfind("}") + 1
    stats = json.loads(p1.stderr[j_start:j_end])

    af = (
        f"loudnorm=I=-13.5:TP=-1.0:LRA=9:"
        f"measured_I={stats['input_i']}:measured_TP={stats['input_tp']}:"
        f"measured_LRA={stats['input_lra']}:measured_thresh={stats['input_thresh']}:"
        f"offset={stats['target_offset']}:linear=true"
    )
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(TMP_WAV),
            "-af", af,
            "-ar", str(SR), "-ac", "2", "-b:a", "192k",
            str(OUT_PUBLIC),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )

    OUT_VIDEO.write_bytes(OUT_PUBLIC.read_bytes())

    # Cleanup temp wavs
    TMP_WAV.unlink(missing_ok=True)
    TMP_VO_WAV.unlink(missing_ok=True)

    lufs, tp = measure_loudness(OUT_PUBLIC)
    print(f"Mastered: {OUT_PUBLIC}")
    print(f"Measured Loudness: {lufs:.2f} LUFS | True Peak: {tp:.2f} dBFS")


if __name__ == "__main__":
    main()
