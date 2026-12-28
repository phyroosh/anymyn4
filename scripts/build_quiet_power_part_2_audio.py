#!/usr/bin/env python3
"""
Synthesize and master audio for Quiet Power Part 2:
"Stop Saying Sorry When It Isn't Your Fault"
- Warm sapphire lo-fi Rhodes chord bed + soft muted pulse.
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
VO_PATH = ROOT / "videos/quiet-power-part-2/audio/voiceover_gemini_original.mp3"
OUT_PUBLIC = ROOT / "public/audio/quiet-power-part-2/master_audio.mp3"
OUT_VIDEO = ROOT / "videos/quiet-power-part-2/audio/master_audio.mp3"
TMP_RAW = ROOT / "videos/quiet-power-part-2/audio/_raw_mix.wav"
TMP_VO = ROOT / "videos/quiet-power-part-2/audio/_vo_48k.wav"

SR = 48000
DURATION_SEC = 55.00  # 3300 frames @ 60 FPS (VO ends at 54.02s = f3241)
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
    """Warm, grounded Sapphire lo-fi Rhodes chord bed for Quiet Power."""
    bed = np.zeros((N_SAMPLES, 2), dtype=np.float32)

    # Calm Dmaj9 -> Bm9 -> Gmaj7 -> A6 progression
    cycle = [
        [146.83, 220.00, 277.18, 329.63],  # Dmaj9
        [123.47, 185.00, 220.00, 277.18],  # Bm9
        [196.00, 246.94, 293.66, 369.99],  # Gmaj7
        [110.00, 164.81, 220.00, 277.18],  # A6
    ]
    bar_len = 4.20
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
            det = 1.0 + (0.0020 if i % 2 == 0 else -0.0020)
            wl = (
                np.sin(2 * np.pi * f * lt)
                + 0.18 * np.sin(2 * np.pi * 2 * f * lt) * np.exp(-lt * 1.8)
                + 0.04 * np.sin(2 * np.pi * 3 * f * lt) * np.exp(-lt * 3.1)
            )
            wr = (
                np.sin(2 * np.pi * f * det * lt)
                + 0.18 * np.sin(2 * np.pi * 2 * f * det * lt) * np.exp(-lt * 1.8)
                + 0.04 * np.sin(2 * np.pi * 3 * f * det * lt) * np.exp(-lt * 3.1)
            )
            l_ch += wl * (0.24 / len(freqs))
            r_ch += wr * (0.24 / len(freqs))
        bed[s0:s1, 0] += l_ch * env
        bed[s0:s1, 1] += r_ch * env
        t += bar_len
        idx += 1

    # Soft muted pulse every 1.05s
    for beat_t in np.arange(0.50, DURATION_SEC - 1.0, 1.05):
        s0 = int(beat_t * SR)
        blen = int(0.18 * SR)
        if s0 + blen >= N_SAMPLES:
            break
        lt = np.arange(blen, dtype=np.float32) / SR
        freq = 84.0 * np.exp(-lt * 18.0) + 42.0
        kick = np.sin(2 * np.pi * np.cumsum(freq) / SR) * np.exp(-lt * 15.0) * 0.16
        bed[s0:s0 + blen, 0] += kick
        bed[s0:s0 + blen, 1] += kick

    sos_lp = signal.butter(3, 1800, btype="lowpass", fs=SR, output="sos")
    bed = signal.sosfiltfilt(sos_lp, bed, axis=0).astype(np.float32)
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


def sfx_sub_thump(dur: float = 0.24, f0: float = 135.0, f1: float = 42.0) -> np.ndarray:
    t = np.arange(int(dur * SR), dtype=np.float32) / SR
    freq = f0 * np.exp(-t * np.log(f0 / f1) / dur)
    return np.sin(2 * np.pi * np.cumsum(freq) / SR) * np.exp(-t * 14.0) * 0.72


def sfx_whoosh(dur: float = 0.22, f_lo: float = 350.0, f_hi: float = 2400.0) -> np.ndarray:
    rng = np.random.default_rng(2026)
    n = int(dur * SR)
    noise = rng.standard_normal(n).astype(np.float32)
    sos = signal.butter(2, [f_lo, f_hi], btype="bandpass", fs=SR, output="sos")
    w = signal.sosfiltfilt(sos, noise).astype(np.float32)
    t = np.arange(n, dtype=np.float32) / SR
    env = np.sin(np.pi * t / dur) ** 1.6
    return w * env * 0.55


def sfx_crisp_tick(freq: float = 1320.0, dur: float = 0.06) -> np.ndarray:
    t = np.arange(int(dur * SR), dtype=np.float32) / SR
    return (np.sin(2 * np.pi * freq * t) + 0.35 * np.sin(2 * np.pi * freq * 2.1 * t)) * np.exp(-t * 65.0) * 0.38


def sfx_warm_chime(base_freq: float = 587.33, dur: float = 0.65) -> np.ndarray:
    t = np.arange(int(dur * SR), dtype=np.float32) / SR
    sig = (
        0.55 * np.sin(2 * np.pi * base_freq * t)
        + 0.30 * np.sin(2 * np.pi * base_freq * 1.25 * t)
        + 0.20 * np.sin(2 * np.pi * base_freq * 1.50 * t)
    )
    att = np.clip(t / 0.015, 0.0, 1.0)
    return sig * att * np.exp(-t * 4.5) * 0.45


def sfx_flip_snap() -> np.ndarray:
    """Two-part swap-card snap."""
    t = np.arange(int(0.14 * SR), dtype=np.float32) / SR
    part1 = np.sin(2 * np.pi * 620.0 * t) * np.exp(-t * 50.0) * 0.35
    part2 = np.sin(2 * np.pi * 980.0 * np.maximum(t - 0.045, 0.0)) * np.exp(-np.maximum(t - 0.045, 0.0) * 42.0)
    part2 *= (t >= 0.045).astype(np.float32) * 0.42
    return (part1 + part2).astype(np.float32)


def synth_sfx_track() -> np.ndarray:
    sfx = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    f = lambda frame: frame / 60.0

    # Scene cut transitions (inside Whisper breath pauses)
    cut_frames = [292, 726, 1096, 1414, 1706, 1932, 2138, 2412, 2900]
    for i, cf in enumerate(cut_frames):
        pan = -0.25 if i % 2 == 0 else 0.25
        add_stereo(sfx, sfx_whoosh(0.20, 420, 2200), f(cf) - 0.08, gain=0.40, pan=pan)

    # S1: Hook "sorry" slam & "shouldn't" drop
    add_stereo(sfx, sfx_sub_thump(0.24, 130, 44), f(46), gain=0.44)
    add_stereo(sfx, sfx_crisp_tick(980, 0.06), f(233), gain=0.30, pan=-0.15)

    # S2: 3 reflex triggers (question, email, bumps)
    add_stereo(sfx, sfx_crisp_tick(1180, 0.06), f(480), gain=0.32, pan=-0.2)
    add_stereo(sfx, sfx_crisp_tick(1320, 0.06), f(544), gain=0.34, pan=0.0)
    add_stereo(sfx, sfx_sub_thump(0.22, 140, 48), f(641), gain=0.42, pan=0.2)

    # S3: "Here's the catch" + "warm" + "rude"
    add_stereo(sfx, sfx_warm_chime(587.33, 0.55), f(920), gain=0.32)
    add_stereo(sfx, sfx_crisp_tick(1040, 0.06), f(1061), gain=0.28)

    # S4: Spotlight on "flaw"
    add_stereo(sfx, sfx_sub_thump(0.28, 125, 40), f(1304), gain=0.46)

    # S5: Two-Word Swap reveal
    add_stereo(sfx, sfx_flip_snap(), f(1517), gain=0.45)
    add_stereo(sfx, sfx_warm_chime(659.25, 0.45), f(1607), gain=0.28)
    add_stereo(sfx, sfx_sub_thump(0.20, 118, 46), f(1682), gain=0.34)

    # S6: Swap 1 ("thanks for waiting")
    add_stereo(sfx, sfx_flip_snap(), f(1852), gain=0.46, pan=0.1)
    add_stereo(sfx, sfx_warm_chime(587.33, 0.48), f(1897), gain=0.32)

    # S7: Swap 2 ("thanks for your time")
    add_stereo(sfx, sfx_flip_snap(), f(2053), gain=0.46, pan=-0.1)
    add_stereo(sfx, sfx_warm_chime(659.25, 0.48), f(2099), gain=0.32)

    # S8: Swap 3 ("thanks for your patience")
    add_stereo(sfx, sfx_flip_snap(), f(2308), gain=0.48, pan=0.1)
    add_stereo(sfx, sfx_warm_chime(739.99, 0.55), f(2358), gain=0.35)

    # S9: "trial" vs "pedestal" -> "respected"
    add_stereo(sfx, sfx_sub_thump(0.26, 130, 42), f(2582), gain=0.46, pan=-0.25)
    add_stereo(sfx, sfx_warm_chime(783.99, 0.65), f(2716), gain=0.36, pan=0.25)
    add_stereo(sfx, sfx_crisp_tick(1480, 0.06), f(2791), gain=0.30)

    # S10: Closing seal ("gratitude")
    add_stereo(sfx, sfx_warm_chime(587.33, 0.90), f(3222), gain=0.40)

    return sfx


def db_rms(sig: np.ndarray) -> float:
    return float(20.0 * np.log10(np.sqrt(np.mean(sig * sig)) + 1e-12))


def main() -> None:
    vo = load_vo()
    speech_env = env_speech(vo)
    bed = synth_sapphire_rhodes_bed()
    sfx = synth_sfx_track()

    # Sidechain duck music cleanly under voice (>= +14 dB V-M)
    duck_gain = 0.065 * (1.0 - 0.55 * speech_env)
    music = bed * duck_gain[:, None]

    # Gentle tail fade over last 0.7s
    fade_len = int(0.70 * SR)
    fade = np.linspace(1.0, 0.0, fade_len, dtype=np.float32)
    music[-fade_len:] *= fade[:, None]

    mix = vo + music + sfx * 0.42
    peak = float(np.max(np.abs(mix)))
    if peak > 0.96:
        mix *= 0.96 / peak

    # Measure V-M separation during active speech
    mask = speech_env > 0.45
    vo_db = db_rms(vo[mask])
    mu_db = db_rms(music[mask])
    print(f"Active speech V-M separation: {vo_db - mu_db:+.2f} dB (VO={vo_db:.2f} dBFS, Music={mu_db:.2f} dBFS)")

    TMP_RAW.parent.mkdir(parents=True, exist_ok=True)
    OUT_PUBLIC.parent.mkdir(parents=True, exist_ok=True)
    OUT_VIDEO.parent.mkdir(parents=True, exist_ok=True)
    sf.write(TMP_RAW, mix, SR, subtype="FLOAT")

    # Pass 1: measure loudnorm stats
    p1 = subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(TMP_RAW),
            "-af", "loudnorm=I=-13.5:TP=-1.0:LRA=9.0:print_format=json",
            "-f", "null", "-",
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", p1.stderr, re.DOTALL)
    if not m:
        raise RuntimeError("Could not parse loudnorm pass 1 JSON")
    stats = json.loads(m.group(0))

    # Pass 2: apply exact 2-pass loudnorm
    ln_filter = (
        f"loudnorm=I=-13.5:TP=-1.0:LRA=9.0:"
        f"measured_I={stats['input_i']}:measured_TP={stats['input_tp']}:"
        f"measured_LRA={stats['input_lra']}:measured_thresh={stats['input_thresh']}:"
        f"offset={stats['target_offset']}:linear=true"
    )
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(TMP_RAW),
            "-af", ln_filter,
            "-ar", str(SR), "-ac", "2",
            "-c:a", "libmp3lame", "-b:a", "192k",
            str(OUT_PUBLIC),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    OUT_VIDEO.write_bytes(OUT_PUBLIC.read_bytes())

    # Cleanup temp wavs
    TMP_RAW.unlink(missing_ok=True)
    TMP_VO.unlink(missing_ok=True)
    print(f"Mastered -> {OUT_PUBLIC} & {OUT_VIDEO}")


if __name__ == "__main__":
    main()
