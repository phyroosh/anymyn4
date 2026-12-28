#!/usr/bin/env python3
"""
Synthesize and master audio for Life Things Part 13:
"Why Being Almost First Hurts Most"
- Warm sapphire lo-fi Rhodes chord bed + soft muted heartbeat/kick pulse.
- Tactile synthesized SFX locked precisely to real Whisper frame timestamps (60 FPS).
- Sidechain ducks music cleanly under voice (>= +14 dB voice-to-music separation).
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
VO_PATH = ROOT / "videos/lifethings-part-13/audio/voiceover_gemini_original.mp3"
OUT_PUBLIC = ROOT / "public/audio/lifethings-part-13/master_audio.mp3"
OUT_VIDEO = ROOT / "videos/lifethings-part-13/audio/master_audio.mp3"
TMP_RAW = ROOT / "videos/lifethings-part-13/audio/_raw_mix.wav"
TMP_VO = ROOT / "videos/lifethings-part-13/audio/_vo_48k.wav"

SR = 48000
DURATION_SEC = 55.40  # 3324 frames @ 60 FPS (VO 54.87s + 0.53s tail)
N_SAMPLES = int(round(DURATION_SEC * SR))


def load_vo() -> np.ndarray:
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(VO_PATH),
            "-ar", str(SR), "-ac", "2", "-c:a", "pcm_f32le",
            str(TMP_VO),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    data, sr = sf.read(TMP_VO, dtype="float32")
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
    active = np.clip((rms - 0.008) / 0.036, 0.0, 1.0)
    sos = signal.butter(1, 3.5, btype="lowpass", fs=SR, output="sos")
    return np.clip(signal.sosfiltfilt(sos, active), 0.0, 1.0).astype(np.float32)


def synth_sapphire_rhodes_bed() -> np.ndarray:
    """Warm, reflective Sapphire lo-fi Rhodes chord bed for Life Things."""
    bed = np.zeros((N_SAMPLES, 2), dtype=np.float32)

    # Warm Cmaj9 -> Am9 -> Fmaj7 -> G6 progression
    cycle = [
        [130.81, 196.00, 246.94, 293.66],  # Cmaj9
        [110.00, 164.81, 220.00, 246.94],  # Am9
        [174.61, 220.00, 261.63, 329.63],  # Fmaj7
        [196.00, 246.94, 293.66, 329.63],  # G6
    ]
    bar_len = 4.40
    t = 0.0
    idx = 0
    while t < DURATION_SEC:
        end = min(t + bar_len, DURATION_SEC)
        freqs = cycle[idx % len(cycle)]
        s0 = int(t * SR)
        s1 = min(int(end * SR), N_SAMPLES)
        lt = np.arange(s1 - s0, dtype=np.float32) / SR
        dur = end - t
        att = np.clip(lt / 0.16, 0.0, 1.0)
        rel = np.clip((dur - lt) / 0.50, 0.0, 1.0)
        env = att * rel * (0.48 + 0.52 * np.exp(-lt * 0.52))

        l_ch = np.zeros_like(lt)
        r_ch = np.zeros_like(lt)
        for i, f in enumerate(freqs):
            det = 1.0 + (0.0022 if i % 2 == 0 else -0.0022)
            wl = (
                np.sin(2 * np.pi * f * lt)
                + 0.20 * np.sin(2 * np.pi * 2 * f * lt) * np.exp(-lt * 1.7)
                + 0.05 * np.sin(2 * np.pi * 3 * f * lt) * np.exp(-lt * 3.0)
            )
            wr = (
                np.sin(2 * np.pi * f * det * lt)
                + 0.20 * np.sin(2 * np.pi * 2 * f * det * lt) * np.exp(-lt * 1.7)
                + 0.05 * np.sin(2 * np.pi * 3 * f * det * lt) * np.exp(-lt * 3.0)
            )
            l_ch += wl * (0.24 / len(freqs))
            r_ch += wr * (0.24 / len(freqs))
        bed[s0:s1, 0] += l_ch * env
        bed[s0:s1, 1] += r_ch * env
        t += bar_len
        idx += 1

    # Gentle warm pulse every 1.10s
    for beat_t in np.arange(0.55, DURATION_SEC - 1.0, 1.10):
        s0 = int(beat_t * SR)
        blen = int(0.18 * SR)
        if s0 + blen >= N_SAMPLES:
            break
        lt = np.arange(blen, dtype=np.float32) / SR
        freq = 86.0 * np.exp(-lt * 18.0) + 44.0
        kick = np.sin(2 * np.pi * np.cumsum(freq) / SR) * np.exp(-lt * 15.0) * 0.18
        bed[s0 : s0 + blen, 0] += kick
        bed[s0 : s0 + blen, 1] += kick

    # Warm low-pass so voice owns presence frequencies cleanly
    sos = signal.butter(3, 1750, btype="lowpass", fs=SR, output="sos")
    bed = signal.sosfiltfilt(sos, bed, axis=0).astype(np.float32)
    return bed


def add_sfx(mix: np.ndarray, t_sec: float, sig: np.ndarray, gain: float = 1.0, pan: float = 0.0) -> None:
    s0 = int(round(t_sec * SR))
    if s0 >= N_SAMPLES or s0 < 0:
        return
    n = min(len(sig), N_SAMPLES - s0)
    gl = gain * np.cos((pan + 1.0) * np.pi / 4.0)
    gr = gain * np.sin((pan + 1.0) * np.pi / 4.0)
    mix[s0 : s0 + n, 0] += sig[:n] * gl
    mix[s0 : s0 + n, 1] += sig[:n] * gr


def sfx_whoosh(dur: float = 0.24, f0: float = 280.0, f1: float = 1350.0) -> np.ndarray:
    rng = np.random.default_rng(13)
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    noise = rng.standard_normal(n).astype(np.float32)
    sos = signal.butter(2, [min(f0, f1), max(f0, f1)], btype="bandpass", fs=SR, output="sos")
    w = signal.sosfiltfilt(sos, noise).astype(np.float32)
    env = np.sin(np.pi * t / dur) ** 1.6
    return w * env * 0.26


def sfx_thock(freq: float = 160.0, dur: float = 0.14) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    f = freq * np.exp(-t * 22.0) + 52.0
    sig = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 28.0)
    return sig.astype(np.float32) * 0.34


def sfx_chime(freqs: list[float], dur: float = 0.90) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    out = np.zeros(n, dtype=np.float32)
    for i, f in enumerate(freqs):
        out += np.sin(2 * np.pi * f * t) * np.exp(-t * (2.6 + i * 0.4)) * (0.20 / len(freqs))
    return out * np.clip(t / 0.012, 0.0, 1.0)


def sfx_pop(freq: float = 420.0, dur: float = 0.09) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    f = freq * np.exp(t * 9.0)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 42.0) * 0.22).astype(np.float32)


def sfx_click_shutter(dur: float = 0.08) -> np.ndarray:
    rng = np.random.default_rng(99)
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    noise = rng.standard_normal(n).astype(np.float32)
    sos = signal.butter(2, [1800, 5200], btype="bandpass", fs=SR, output="sos")
    c = signal.sosfiltfilt(sos, noise).astype(np.float32)
    env = np.exp(-t * 65.0)
    return c * env * 0.24


def build_sfx_track() -> np.ndarray:
    sfx = np.zeros((N_SAMPLES, 2), dtype=np.float32)

    # Scene transitions inside real Whisper [▮▮] breath pauses
    transition_whooshes = [
        (5.20, 0.28, -0.25),   # S1 -> S2
        (10.75, 0.26, 0.25),   # S2 -> S3
        (15.25, 0.30, 0.0),    # S3 -> S4
        (17.50, 0.24, -0.20),  # S4 -> S5
        (25.15, 0.28, 0.25),   # S5 -> S6
        (34.00, 0.26, -0.15),  # S6 -> S7
        (36.35, 0.24, 0.20),   # S7 -> S8
        (43.25, 0.32, 0.0),    # S8 -> S9
        (48.20, 0.28, 0.0),    # S9 -> S10
    ]
    for t_sec, gain, pan in transition_whooshes:
        add_sfx(sfx, t_sec, sfx_whoosh(0.24, 300, 1400), gain=gain, pan=pan)

    # Whisper-locked kinetic accents
    add_sfx(sfx, 0.54, sfx_pop(380), gain=0.45, pan=-0.15)        # bronze
    add_sfx(sfx, 2.96, sfx_thock(145), gain=0.55, pan=0.15)       # silver
    add_sfx(sfx, 6.42, sfx_pop(440), gain=0.42, pan=0.0)          # podium
    add_sfx(sfx, 12.44, sfx_thock(120), gain=0.58, pan=-0.15)     # heavy
    add_sfx(sfx, 14.30, sfx_chime([523.25, 659.25, 783.99], 0.65), gain=0.48, pan=0.15)  # pure joy
    add_sfx(sfx, 16.94, sfx_thock(190), gain=0.55, pan=0.0)       # trick
    add_sfx(sfx, 18.72, sfx_pop(460), gain=0.45, pan=0.0)         # UP
    add_sfx(sfx, 24.52, sfx_thock(115), gain=0.55, pan=-0.10)     # almost lost
    add_sfx(sfx, 26.60, sfx_pop(360), gain=0.45, pan=0.10)        # DOWN
    add_sfx(sfx, 30.94, sfx_chime([523.25, 659.25], 0.55), gain=0.42, pan=0.10)  # grins
    add_sfx(sfx, 38.26, sfx_thock(150), gain=0.48, pan=-0.15)     # One point shy
    add_sfx(sfx, 42.52, sfx_thock(110), gain=0.50, pan=0.0)       # Awful
    add_sfx(sfx, 47.58, sfx_click_shutter(), gain=0.80, pan=0.0)  # camera shutter
    add_sfx(sfx, 50.86, sfx_pop(480), gain=0.42, pan=0.10)        # Look down flip
    # Final resolving shine chime
    add_sfx(sfx, 54.18, sfx_chime([523.25, 659.25, 783.99, 1046.5], 1.15), gain=0.72, pan=0.0)

    return sfx


def measure_db(sig: np.ndarray) -> float:
    rms = float(np.sqrt(np.mean(sig * sig) + 1e-12))
    return 20.0 * np.log10(rms + 1e-12)


def main() -> None:
    vo = load_vo()
    act = env_speech(vo)
    bed = synth_sapphire_rhodes_bed()
    sfx = build_sfx_track()

    # Sidechain duck music heavily during speech so V-M >= +14 dB
    vo_rms = float(np.sqrt(np.mean(vo[act > 0.35] ** 2) + 1e-12))
    bed_rms = float(np.sqrt(np.mean(bed ** 2) + 1e-12))
    target_bed_pause = vo_rms * (10 ** (-12.5 / 20.0))
    target_bed_speech = vo_rms * (10 ** (-19.5 / 20.0))
    base_scale = target_bed_pause / max(bed_rms, 1e-6)
    speech_ratio = target_bed_speech / max(target_bed_pause, 1e-6)
    duck_gain = base_scale * (1.0 - act * (1.0 - speech_ratio))

    # Gentle fade-in and fade-out on bed
    t = np.arange(N_SAMPLES, dtype=np.float32) / SR
    fade = np.clip(t / 0.25, 0.0, 1.0) * np.clip((DURATION_SEC - t) / 0.85, 0.0, 1.0)
    ducked_bed = bed * (duck_gain * fade)[:, None]

    # Measure V-M separation during active speech
    vm_sep = measure_db(vo[act > 0.35]) - measure_db(ducked_bed[act > 0.35])
    print(f"Voice-to-Music separation (active speech): {vm_sep:+.2f} dB")

    raw_mix = vo + ducked_bed + sfx
    peak = float(np.max(np.abs(raw_mix)))
    if peak > 0.95:
        raw_mix *= 0.92 / peak

    TMP_RAW.parent.mkdir(parents=True, exist_ok=True)
    sf.write(TMP_RAW, raw_mix, SR, subtype="FLOAT")

    # 2-pass ffmpeg loudnorm to -13.5 LUFS, TP -1.0 dBTP
    pass1 = subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(TMP_RAW),
            "-af", "loudnorm=I=-13.5:TP=-1.0:LRA=9:print_format=json",
            "-f", "null", "-",
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", pass1.stderr, re.S)
    assert m, f"loudnorm JSON not found in:\n{pass1.stderr[-800:]}"
    stats = json.loads(m.group(0))
    af = (
        f"loudnorm=I=-13.5:TP=-1.0:LRA=9:"
        f"measured_I={stats['input_i']}:measured_TP={stats['input_tp']}:"
        f"measured_LRA={stats['input_lra']}:measured_thresh={stats['input_thresh']}:"
        f"offset={stats['target_offset']}:linear=true"
    )

    OUT_PUBLIC.parent.mkdir(parents=True, exist_ok=True)
    OUT_VIDEO.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(TMP_RAW),
            "-af", af,
            "-ar", str(SR), "-ac", "2", "-c:a", "libmp3lame", "-b:a", "192k",
            str(OUT_VIDEO),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    OUT_PUBLIC.write_bytes(OUT_VIDEO.read_bytes())

    # Cleanup temp wavs
    TMP_RAW.unlink(missing_ok=True)
    TMP_VO.unlink(missing_ok=True)

    # Verify with ebur128
    ebur = subprocess.run(
        [
            "ffmpeg", "-i", str(OUT_VIDEO),
            "-filter_complex", "ebur128=peak=true",
            "-f", "null", "-",
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    for line in ebur.stderr.splitlines()[-14:]:
        if line.strip():
            print(line)
    print(f"Saved master audio -> {OUT_VIDEO}")
    print(f"Saved public audio -> {OUT_PUBLIC}")


if __name__ == "__main__":
    main()
