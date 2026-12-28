#!/usr/bin/env python3
"""
Synthesize and master audio for How AI Actually Works — Part 2
("How Your Feed Knows You Before You Click").
- Stereo 48 kHz mix with warm minimal Indigo lo-fi electric piano bed.
- Sidechain ducks music cleanly under speech (>= +14 dB voice-to-music).
- Subtle crisp tactile SFX locked to exact Whisper frame boundaries (60 FPS -> seconds).
- 2-pass ffmpeg loudnorm to -13.5 LUFS ± 0.5, True Peak <= -0.5 dBFS.
- Writes BOTH public/audio/how-ai-actually-works-part-2/master_audio.mp3
  and videos/how-ai-actually-works-part-2/audio/master_audio.mp3.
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
SLUG = "how-ai-actually-works-part-2"
VO_PATH = ROOT / f"videos/{SLUG}/audio/voiceover_gemini_original.mp3"
OUT_PUBLIC = ROOT / f"public/audio/{SLUG}/master_audio.mp3"
OUT_VIDEO = ROOT / f"videos/{SLUG}/audio/master_audio.mp3"
TMP_RAW = ROOT / f"videos/{SLUG}/audio/_raw_mix.wav"
TMP_VO = ROOT / f"videos/{SLUG}/audio/_vo_48k.wav"

SR = 48000
FPS = 60.0
DURATION_SEC = 54.50  # 3270 frames @ 60 FPS (speech ends 53.14s + 1.36s tail)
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
    # Gentle vocal HPF at 80 Hz for clean clarity
    sos_hp = signal.butter(2, 80, btype="highpass", fs=SR, output="sos")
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
    """Warm, sleek Indigo-tech electric piano pad (subtle and spacious)."""
    bed = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    # Minimal cycling progression: Am9 -> Fmaj7 -> Dm9 -> Em7
    base_chords = [
        [220.00, 261.63, 329.63, 392.00],  # Am7
        [174.61, 220.00, 261.63, 329.63],  # Fmaj7
        [146.83, 174.61, 220.00, 261.63],  # Dm7
        [164.81, 196.00, 246.94, 293.66],  # Em7
    ]
    bar = 4.0
    t_pos = 0.0
    idx = 0
    while t_pos < DURATION_SEC:
        freqs = base_chords[idx % len(base_chords)]
        end = min(t_pos + bar, DURATION_SEC)
        s0 = int(t_pos * SR)
        s1 = int(end * SR)
        lt = np.arange(s1 - s0, dtype=np.float32) / SR
        dur = end - t_pos
        att = np.clip(lt / 0.45, 0.0, 1.0)
        rel = np.clip((dur - lt) / 0.65, 0.0, 1.0)
        env = (att * rel) ** 1.35
        cl = np.zeros_like(lt)
        cr = np.zeros_like(lt)
        for i, f in enumerate(freqs):
            det = 1.0 + (0.0022 if i % 2 == 0 else -0.0022)
            wl = np.sin(2 * np.pi * f * lt) + 0.18 * np.sin(2 * np.pi * 2 * f * lt) * np.exp(-lt * 0.8)
            wr = np.sin(2 * np.pi * f * det * lt) + 0.18 * np.sin(2 * np.pi * 2 * f * det * lt) * np.exp(-lt * 0.8)
            cl += wl * (0.22 / len(freqs))
            cr += wr * (0.22 / len(freqs))
        bed[s0:s1, 0] += cl * env
        bed[s0:s1, 1] += cr * env
        t_pos += bar
        idx += 1

    # Soft muted pulse every 1.0s
    for bt in np.arange(0.8, DURATION_SEC - 1.5, 1.0):
        s0 = int(bt * SR)
        blen = int(0.16 * SR)
        if s0 + blen >= N_SAMPLES:
            break
        lt = np.arange(blen, dtype=np.float32) / SR
        freq = 98.0 * np.exp(-lt * 18.0) + 46.0
        phase = 2 * np.pi * np.cumsum(freq) / SR
        kick = np.sin(phase) * np.exp(-lt * 18.0) * 0.10
        bed[s0:s0 + blen, 0] += kick
        bed[s0:s0 + blen, 1] += kick

    # Warm low-pass at 1.8 kHz + vocal pocket notch around 2.2 kHz
    sos_lp = signal.butter(3, 1800, btype="lowpass", fs=SR, output="sos")
    bed = signal.sosfiltfilt(sos_lp, bed, axis=0)
    b, a = signal.iirpeak(2200, Q=1.4, fs=SR)
    # Invert tiny peak for gentle dip
    bed = bed - 0.25 * signal.filtfilt(b, a, bed, axis=0)

    # Smooth end fade out
    fade_len = int(1.6 * SR)
    fade = np.linspace(1.0, 0.0, fade_len, dtype=np.float32) ** 1.6
    bed[-fade_len:, 0] *= fade
    bed[-fade_len:, 1] *= fade
    return bed.astype(np.float32)


def add_stereo(mix: np.ndarray, sig: np.ndarray, start_s: float, gain: float = 1.0, pan: float = 0.0):
    s0 = int(round(start_s * SR))
    if s0 >= N_SAMPLES or s0 < 0:
        return
    n = min(len(sig), N_SAMPLES - s0)
    gl = gain * np.cos((pan + 1.0) * np.pi / 4.0)
    gr = gain * np.sin((pan + 1.0) * np.pi / 4.0)
    mix[s0:s0 + n, 0] += sig[:n] * gl
    mix[s0:s0 + n, 1] += sig[:n] * gr


def sfx_thock(pitch: float = 150.0, dur: float = 0.09) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    f = pitch * np.exp(-t * 28.0) + 52.0
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 36.0)
    click = np.random.default_rng(7).normal(0, 1, n).astype(np.float32) * np.exp(-t * 140.0) * 0.22
    return (body * 0.8 + click).astype(np.float32)


def sfx_whoosh(dur: float = 0.24, bright: float = 2400.0) -> np.ndarray:
    n = int(dur * SR)
    noise = np.random.default_rng(13).normal(0, 1, n).astype(np.float32)
    t = np.linspace(0, 1, n, dtype=np.float32)
    env = np.clip(np.sin(np.pi * t), 0.0, 1.0) ** 1.8
    sos = signal.butter(3, [260, bright], btype="bandpass", fs=SR, output="sos")
    return (signal.sosfiltfilt(sos, noise) * env * 0.85).astype(np.float32)


def sfx_tick(freq: float = 1680.0, dur: float = 0.045) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    return (np.sin(2 * np.pi * freq * t) * np.exp(-t * 95.0) * 0.55).astype(np.float32)


def sfx_chime(f0: float = 523.25, f1: float = 783.99, dur: float = 0.42) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    w = (np.sin(2 * np.pi * f0 * t) * 0.55 + np.sin(2 * np.pi * f1 * t) * 0.45) * np.exp(-t * 7.5)
    att = np.clip(t / 0.008, 0.0, 1.0)
    return (w * att * 0.6).astype(np.float32)


def build_sfx() -> np.ndarray:
    sfx = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    f = lambda frame: frame / FPS

    # Scene transitions inside breath pauses
    for fr, pan in [
        (311, -0.35),   # S1->S2 whip_pan_left
        (633, 0.25),    # S2->S3 diagonal_slice
        (879, 0.0),     # S3->S4 black_hole_iris
        (1341, 0.35),   # S4->S5 whip_pan_right
        (1768, 0.0),    # S5->S6 floor_dive
        (2195, 0.0),    # S6->S7 epiphany_flash
        (2462, -0.25),  # S7->S8 z_tumble
        (2773, 0.25),   # S8->S9 diagonal_slice
    ]:
        add_stereo(sfx, sfx_whoosh(0.24, 2200), f(fr - 5), gain=0.22, pan=pan)

    # Whisper-locked kinetic emphasis accents
    hits = [
        (13, 135.0, 0.24),    # "pause"
        (215, 165.0, 0.18),   # "whole feed"
        (372, 120.0, 0.22),   # "heart"
        (815, 145.0, 0.26),   # "stopwatch"
        (1178, 155.0, 0.22),  # "thumb"
        (1274, 175.0, 0.20),  # "timer"
        (1463, 160.0, 0.20),  # "loop"
        (1625, 140.0, 0.24),  # "eyes"
        (1944, 130.0, 0.26),  # "scoreboard"
        (2149, 170.0, 0.20),  # "points"
        (2245, 150.0, 0.22),  # "refills"
        (2659, 135.0, 0.24),  # "three seconds"
        (3055, 140.0, 0.24),  # "silent pause"
    ]
    for fr, pitch, gain in hits:
        add_stereo(sfx, sfx_thock(pitch), f(fr), gain=gain, pan=0.0)

    # Subtle stopwatch ticks during S3 ("silent stopwatch") and S8 ("three seconds")
    for fr in [740, 768, 796, 824]:
        add_stereo(sfx, sfx_tick(1720.0), f(fr), gain=0.14, pan=0.18)
    for fr in [2660, 2685, 2710]:
        add_stereo(sfx, sfx_tick(1880.0), f(fr), gain=0.14, pan=-0.15)

    # Clean epiphany chimes on reveal & closing takeaway
    add_stereo(sfx, sfx_chime(523.25, 659.25), f(2195), gain=0.16, pan=0.0)
    add_stereo(sfx, sfx_chime(440.00, 659.25, 0.65), f(3182), gain=0.18, pan=0.0)
    return sfx


def measure_rms_db(x: np.ndarray) -> float:
    return float(20.0 * np.log10(np.sqrt(np.mean(x * x) + 1e-12)))


def main():
    OUT_PUBLIC.parent.mkdir(parents=True, exist_ok=True)
    OUT_VIDEO.parent.mkdir(parents=True, exist_ok=True)

    vo = load_vo()
    speech = env_speech(vo)
    bed = synth_lofi_bed()
    sfx = build_sfx()

    # Sidechain ducking: music sits ~18 dB below speech while talking, swells gently in pauses
    duck = 1.0 - 0.72 * speech
    bed_ducked = bed * duck[:, None] * 0.14

    # Scale bed so V-M during active speech >= +16 dB
    active_mask = speech > 0.35
    vo_db = measure_rms_db(vo[active_mask])
    bed_db = measure_rms_db(bed_ducked[active_mask])
    vm_margin = vo_db - bed_db
    if vm_margin < 16.0:
        bed_ducked *= 10 ** ((vm_margin - 17.5) / 20.0)
        bed_db = measure_rms_db(bed_ducked[active_mask])
        vm_margin = vo_db - bed_db

    raw = np.nan_to_num(vo + bed_ducked + sfx, nan=0.0, posinf=0.0, neginf=0.0)
    raw = np.clip(raw, -0.99, 0.99).astype(np.float32)
    sf.write(TMP_RAW, raw, SR, subtype="FLOAT")

    # 2-pass loudnorm to -13.5 LUFS, TP <= -1.0 dBFS
    p1 = subprocess.run(
        [
            "ffmpeg", "-i", str(TMP_RAW),
            "-af", "loudnorm=I=-13.5:TP=-1.0:LRA=9:print_format=json",
            "-f", "null", "-",
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    m = re.search(r"\{[\s\S]*\}", p1.stderr)
    assert m, "loudnorm pass 1 JSON missing"
    stats = json.loads(m.group(0))
    af2 = (
        f"loudnorm=I=-13.5:TP=-1.0:LRA=9:"
        f"measured_I={stats['input_i']}:"
        f"measured_TP={stats['input_tp']}:"
        f"measured_LRA={stats['input_lra']}:"
        f"measured_thresh={stats['input_thresh']}:"
        f"offset={stats['target_offset']}:linear=true"
    )
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(TMP_RAW),
            "-af", af2,
            "-ar", str(SR), "-ac", "2", "-c:a", "libmp3lame", "-b:a", "192k",
            str(OUT_PUBLIC),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    OUT_VIDEO.write_bytes(OUT_PUBLIC.read_bytes())

    # Cleanup temp WAVs
    TMP_RAW.unlink(missing_ok=True)
    TMP_VO.unlink(missing_ok=True)

    # Verify loudness with ebur128
    eb = subprocess.run(
        ["ffmpeg", "-i", str(OUT_PUBLIC), "-af", "ebur128=peak=true", "-f", "null", "-"],
        capture_output=True,
        text=True,
        check=True,
    )
    tail = "\n".join(eb.stderr.splitlines()[-18:])
    print(f"VO active RMS: {vo_db:.2f} dBFS | Bed RMS: {bed_db:.2f} dBFS | V-M: +{vm_margin:.2f} dB")
    print(f"Wrote {OUT_PUBLIC} & {OUT_VIDEO}")
    print(tail)


if __name__ == "__main__":
    main()
