#!/usr/bin/env python3
"""
Synthesize and master audio for 20-Sec Life Part 4:
"Why Mirroring People Works in 10 Seconds"
- Warm Sapphire lo-fi Rhodes chord bed + light brushed pulse.
- Crisp tactile SFX locked precisely to real Whisper frame timestamps (60 FPS).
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
VO_PATH = ROOT / "videos/20-sec-life-part-4/audio/voiceover_gemini_original.mp3"
OUT_PUBLIC = ROOT / "public/audio/20-sec-life-part-4/master_audio.mp3"
OUT_VIDEO = ROOT / "videos/20-sec-life-part-4/audio/master_audio.mp3"
TMP_RAW = ROOT / "videos/20-sec-life-part-4/audio/_raw_mix.wav"
TMP_VO = ROOT / "videos/20-sec-life-part-4/audio/_vo_48k.wav"

SR = 48000
DURATION_SEC = 33.40  # 2004 frames @ 60 FPS (VO ends at 32.46s = f1948)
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
    """Warm, upbeat Sapphire lo-fi Rhodes chord bed for 20-Sec Life."""
    bed = np.zeros((N_SAMPLES, 2), dtype=np.float32)

    # Fmaj9 -> Dm9 -> Bbmaj7 -> C6 (bright, friendly, trusting)
    cycle = [
        [174.61, 220.00, 261.63, 329.63],  # Fmaj7
        [146.83, 220.00, 261.63, 329.63],  # Dm9
        [116.54, 174.61, 220.00, 293.66],  # Bbmaj7
        [130.81, 196.00, 220.00, 261.63],  # C6
    ]
    bar_len = 3.60
    t = 0.0
    idx = 0
    while t < DURATION_SEC:
        end = min(t + bar_len, DURATION_SEC)
        freqs = cycle[idx % len(cycle)]
        s0 = int(t * SR)
        s1 = min(int(end * SR), N_SAMPLES)
        lt = np.arange(s1 - s0, dtype=np.float32) / SR
        dur = end - t
        att = np.clip(lt / 0.14, 0.0, 1.0)
        rel = np.clip((dur - lt) / 0.42, 0.0, 1.0)
        env = att * rel * (0.50 + 0.50 * np.exp(-lt * 0.55))

        l_ch = np.zeros_like(lt)
        r_ch = np.zeros_like(lt)
        for i, f in enumerate(freqs):
            det = 1.0 + (0.0018 if i % 2 == 0 else -0.0018)
            wl = (
                np.sin(2 * np.pi * f * lt)
                + 0.16 * np.sin(2 * np.pi * 2 * f * lt) * np.exp(-lt * 1.9)
                + 0.04 * np.sin(2 * np.pi * 3 * f * lt) * np.exp(-lt * 3.2)
            )
            wr = (
                np.sin(2 * np.pi * f * det * lt)
                + 0.16 * np.sin(2 * np.pi * 2 * f * det * lt) * np.exp(-lt * 1.9)
                + 0.04 * np.sin(2 * np.pi * 3 * f * det * lt) * np.exp(-lt * 3.2)
            )
            l_ch += wl * (0.24 / len(freqs))
            r_ch += wr * (0.24 / len(freqs))
        bed[s0:s1, 0] += l_ch * env
        bed[s0:s1, 1] += r_ch * env
        t += bar_len
        idx += 1

    # Soft muted pulse every 0.90s
    for beat_t in np.arange(0.45, DURATION_SEC - 0.9, 0.90):
        s0 = int(beat_t * SR)
        blen = int(0.16 * SR)
        if s0 + blen >= N_SAMPLES:
            break
        lt = np.arange(blen, dtype=np.float32) / SR
        freq = 88.0 * np.exp(-lt * 18.0) + 44.0
        kick = np.sin(2 * np.pi * np.cumsum(freq) / SR) * np.exp(-lt * 16.0) * 0.14
        bed[s0:s0 + blen, 0] += kick
        bed[s0:s0 + blen, 1] += kick

    # Vocal pocket dip @ 2.2 kHz
    b_eq, a_eq = signal.iirpeak(2200.0 / (SR / 2.0), Q=1.4)
    bed_lp = signal.sosfiltfilt(signal.butter(3, 1750, btype="lowpass", fs=SR, output="sos"), bed, axis=0)
    bed = (0.85 * bed_lp + 0.15 * (bed - signal.filtfilt(b_eq, a_eq, bed, axis=0))).astype(np.float32)
    return bed


def add_stereo(buf: np.ndarray, sig: np.ndarray, t_sec: float, gain: float = 1.0, pan: float = 0.0) -> None:
    s0 = int(round(t_sec * SR))
    if s0 < 0 or s0 >= N_SAMPLES:
        return
    n = min(len(sig), N_SAMPLES - s0)
    lg = gain * np.cos((pan + 1.0) * np.pi / 4.0)
    rg = gain * np.sin((pan + 1.0) * np.pi / 4.0)
    buf[s0:s0 + n, 0] += sig[:n] * lg
    buf[s0:s0 + n, 1] += sig[:n] * rg


def sfx_sub_thump(dur: float = 0.22, f0: float = 130.0, f1: float = 42.0) -> np.ndarray:
    t = np.arange(int(dur * SR), dtype=np.float32) / SR
    freq = f0 * np.exp(-t * np.log(f0 / f1) / dur)
    return np.sin(2 * np.pi * np.cumsum(freq) / SR) * np.exp(-t * 14.0) * 0.70


def sfx_whoosh(dur: float = 0.20, f_lo: float = 350.0, f_hi: float = 2400.0) -> np.ndarray:
    rng = np.random.default_rng(2026)
    n = int(dur * SR)
    noise = rng.standard_normal(n).astype(np.float32)
    sos = signal.butter(2, [f_lo, f_hi], btype="bandpass", fs=SR, output="sos")
    filt = signal.sosfiltfilt(sos, noise)
    t = np.linspace(0.0, 1.0, n, dtype=np.float32)
    env = np.maximum(0.0, np.sin(np.pi * t)) ** 1.6
    return (filt * env * 0.50).astype(np.float32)


def sfx_pop(f: float = 520.0, dur: float = 0.08) -> np.ndarray:
    t = np.arange(int(dur * SR), dtype=np.float32) / SR
    freq = f * np.exp(-t * 10.0) + 180.0
    return np.sin(2 * np.pi * np.cumsum(freq) / SR) * np.exp(-t * 40.0) * 0.45


def sfx_tick(f: float = 1150.0, dur: float = 0.045) -> np.ndarray:
    t = np.arange(int(dur * SR), dtype=np.float32) / SR
    return np.sin(2 * np.pi * f * t) * np.exp(-t * 85.0) * 0.40


def sfx_chime(freqs: list[float], dur: float = 0.65) -> np.ndarray:
    t = np.arange(int(dur * SR), dtype=np.float32) / SR
    out = np.zeros_like(t)
    for i, f in enumerate(freqs):
        out += np.sin(2 * np.pi * f * t) * np.exp(-t * (4.0 + i * 0.8)) * (0.30 / len(freqs))
    return out.astype(np.float32)


def sfx_buzz(dur: float = 0.22) -> np.ndarray:
    t = np.arange(int(dur * SR), dtype=np.float32) / SR
    sig = 0.55 * np.sin(2 * np.pi * 140.0 * t) + 0.35 * np.sin(2 * np.pi * 195.0 * t)
    env = np.clip(t / 0.015, 0.0, 1.0) * np.exp(-t * 11.0)
    return (sig * env * 0.35).astype(np.float32)


def main() -> None:
    vo = load_vo()
    speech_env = env_speech(vo)
    bed = synth_sapphire_rhodes_bed()

    # Sidechain duck music under speech for crisp >= +14 dB V-M separation
    duck = 0.065 + (1.0 - speech_env) * 0.135
    bed_ducked = bed * duck[:, None]

    # Measure pre-master V-M RMS separation
    speech_mask = speech_env > 0.5
    vo_rms = float(np.sqrt(np.mean(vo[speech_mask] ** 2) + 1e-12))
    mus_rms = float(np.sqrt(np.mean(bed_ducked[speech_mask] ** 2) + 1e-12))
    vm_db = 20.0 * np.log10(vo_rms / mus_rms)
    print(f"Pre-master Voice-to-Music separation: {vm_db:.2f} dB (target >= +14 dB)")

    sfx = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    f = lambda frame: frame / 60.0

    # S1: hook_twins (f0000–f0298)
    add_stereo(sfx, sfx_sub_thump(0.24, 140, 42), f(2), gain=0.28)
    add_stereo(sfx, sfx_pop(540), f(112), gain=0.22, pan=-0.2)
    add_stereo(sfx, sfx_sub_thump(0.22, 165, 48), f(190), gain=0.34)
    add_stereo(sfx, sfx_whoosh(0.20, 400, 2600), f(286), gain=0.28)

    # S2: mirror_brain (f0298–f0640)
    add_stereo(sfx, sfx_chime([523.25, 659.25, 783.99], 0.55), f(340), gain=0.24)
    add_stereo(sfx, sfx_tick(1100), f(504), gain=0.20, pan=-0.25)
    add_stereo(sfx, sfx_tick(1280), f(534), gain=0.20, pan=0.25)
    add_stereo(sfx, sfx_whoosh(0.18, 500, 3200), f(630), gain=0.30, pan=-0.15)

    # S3: thirty_dial (f0640–f0998)
    add_stereo(sfx, sfx_pop(620), f(724), gain=0.22)
    for k, fr in enumerate([794, 800, 806]):
        add_stereo(sfx, sfx_tick(900 + k * 140), f(fr), gain=0.14)
    add_stereo(sfx, sfx_chime([587.33, 880.00], 0.50), f(812), gain=0.30)
    add_stereo(sfx, sfx_sub_thump(0.18, 120, 45), f(812), gain=0.22)
    add_stereo(sfx, sfx_whoosh(0.22, 280, 1600), f(986), gain=0.26)

    # S4: two_moves (f0998–f1336)
    add_stereo(sfx, sfx_pop(440), f(1096), gain=0.20, pan=-0.2)
    add_stereo(sfx, sfx_tick(1040, 0.055), f(1255), gain=0.28)
    add_stereo(sfx, sfx_pop(580), f(1296), gain=0.22, pan=0.2)
    add_stereo(sfx, sfx_whoosh(0.18, 450, 3000), f(1326), gain=0.30, pan=0.15)

    # S5: robot_warning (f1336–f1491)
    add_stereo(sfx, sfx_buzz(0.22), f(1397), gain=0.30)
    add_stereo(sfx, sfx_sub_thump(0.20, 150, 48), f(1457), gain=0.30)
    add_stereo(sfx, sfx_whoosh(0.20, 700, 3800), f(1481), gain=0.26)

    # S6: safe_rhythm (f1491–f1872)
    add_stereo(sfx, sfx_chime([523.25, 659.25, 1046.50], 0.65), f(1651), gain=0.26)
    add_stereo(sfx, sfx_chime([349.23, 523.25, 659.25], 0.80), f(1842), gain=0.26)
    add_stereo(sfx, sfx_whoosh(0.20, 360, 2200), f(1860), gain=0.24)

    # S7: loop_seal (f1872–f2004)
    add_stereo(sfx, sfx_chime([523.25, 659.25, 783.99, 1046.50], 1.15), f(1928), gain=0.30)

    # Soft fade-out over final 0.55s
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

    # Pass 1: measure loudnorm stats
    p1 = subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(TMP_RAW),
            "-af", "loudnorm=I=-13.5:TP=-1.0:LRA=9:print_format=json",
            "-f", "null", "-",
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", p1.stderr, re.S)
    assert m, f"loudnorm pass1 JSON not found:\n{p1.stderr[-500:]}"
    stats = json.loads(m.group(0))

    # Pass 2: apply linear loudnorm -> 48kHz stereo MP3 @ 192 kbps
    ln_filter = (
        f"loudnorm=I=-13.5:TP=-1.0:LRA=9:linear=true:"
        f"measured_I={stats['input_i']}:measured_TP={stats['input_tp']}:"
        f"measured_LRA={stats['input_lra']}:measured_thresh={stats['input_thresh']}:"
        f"offset={stats['target_offset']}"
    )
    OUT_PUBLIC.parent.mkdir(parents=True, exist_ok=True)
    OUT_VIDEO.parent.mkdir(parents=True, exist_ok=True)

    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(TMP_RAW),
            "-af", ln_filter,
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

    print(f"Wrote {OUT_VIDEO} and {OUT_PUBLIC}")


if __name__ == "__main__":
    main()
