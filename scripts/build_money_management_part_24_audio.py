#!/usr/bin/env python3
"""
Synthesize and master audio for Money Management Part 24:
"The Two-Account Trick That Stops Overspending"
- Warm emerald lo-fi Rhodes chord bed + soft muffled kick pulse.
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
VO_PATH = ROOT / "videos/money-management-part-24/audio/voiceover_gemini_original.mp3"
OUT_PUBLIC = ROOT / "public/audio/money-management-part-24/master_audio.mp3"
OUT_VIDEO = ROOT / "videos/money-management-part-24/audio/master_audio.mp3"
TMP_RAW = ROOT / "videos/money-management-part-24/audio/_raw_mix.wav"
TMP_VO = ROOT / "videos/money-management-part-24/audio/_vo_48k.wav"

SR = 48000
DURATION_SEC = 51.60  # 3096 frames @ 60 FPS (VO 51.12s + 0.48s breathing tail)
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


def synth_lofi_rhodes_bed() -> np.ndarray:
    """Warm, friendly Rhodes-style chord progression for Green Matter."""
    bed = np.zeros((N_SAMPLES, 2), dtype=np.float32)

    cycle = [
        [146.83, 220.00, 261.63, 329.63],  # Dm9-ish
        [116.54, 174.61, 220.00, 293.66],  # Bbmaj7
        [174.61, 220.00, 261.63, 329.63],  # Fmaj7
        [130.81, 196.00, 246.94, 329.63],  # Cmaj7
    ]
    bar_len = 4.30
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
        rel = np.clip((dur - lt) / 0.45, 0.0, 1.0)
        env = att * rel * (0.45 + 0.55 * np.exp(-lt * 0.55))

        l_ch = np.zeros_like(lt)
        r_ch = np.zeros_like(lt)
        for i, f in enumerate(freqs):
            det = 1.0 + (0.0025 if i % 2 == 0 else -0.0025)
            wl = (
                np.sin(2 * np.pi * f * lt)
                + 0.22 * np.sin(2 * np.pi * 2 * f * lt) * np.exp(-lt * 1.6)
                + 0.06 * np.sin(2 * np.pi * 3 * f * lt) * np.exp(-lt * 2.8)
            )
            wr = (
                np.sin(2 * np.pi * f * det * lt)
                + 0.22 * np.sin(2 * np.pi * 2 * f * det * lt) * np.exp(-lt * 1.6)
                + 0.06 * np.sin(2 * np.pi * 3 * f * det * lt) * np.exp(-lt * 2.8)
            )
            l_ch += wl * (0.24 / len(freqs))
            r_ch += wr * (0.24 / len(freqs))
        bed[s0:s1, 0] += l_ch * env
        bed[s0:s1, 1] += r_ch * env
        t += bar_len
        idx += 1

    # Soft muffled kick pulse every 1.075s
    for beat_t in np.arange(0.45, DURATION_SEC - 0.8, 1.075):
        s0 = int(beat_t * SR)
        blen = int(0.18 * SR)
        if s0 + blen >= N_SAMPLES:
            break
        lt = np.arange(blen, dtype=np.float32) / SR
        freq = 92.0 * np.exp(-lt * 18.0) + 46.0
        kick = np.sin(2 * np.pi * np.cumsum(freq) / SR) * np.exp(-lt * 14.0) * 0.22
        bed[s0 : s0 + blen, 0] += kick
        bed[s0 : s0 + blen, 1] += kick

    # Warm low-pass polish so voice owns mid/presence band
    sos = signal.butter(3, 1800, btype="lowpass", fs=SR, output="sos")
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


def sfx_whoosh(dur: float = 0.26, f0: float = 280.0, f1: float = 1400.0) -> np.ndarray:
    rng = np.random.default_rng(24)
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    noise = rng.standard_normal(n).astype(np.float32)
    sos = signal.butter(2, [min(f0, f1), max(f0, f1)], btype="bandpass", fs=SR, output="sos")
    w = signal.sosfiltfilt(sos, noise).astype(np.float32)
    env = np.sin(np.pi * t / dur) ** 1.6
    return w * env * 0.28


def sfx_thud(dur: float = 0.28, f_start: float = 135.0, f_end: float = 42.0) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    freq = f_start * ((f_end / f_start) ** (t / dur))
    body = np.sin(2 * np.pi * np.cumsum(freq) / SR) * np.exp(-t * 14.0)
    return body.astype(np.float32) * 0.42


def sfx_chime(f0: float = 523.25, f1: float = 783.99, dur: float = 0.45) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    sig = (
        0.55 * np.sin(2 * np.pi * f0 * t)
        + 0.35 * np.sin(2 * np.pi * f1 * t)
        + 0.15 * np.sin(2 * np.pi * (f1 * 1.5) * t)
    )
    env = np.clip(t / 0.015, 0.0, 1.0) * np.exp(-t * 6.5)
    return (sig * env * 0.26).astype(np.float32)


def sfx_click(f: float = 1200.0, dur: float = 0.065) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    sig = np.sin(2 * np.pi * f * t) * np.exp(-t * 58.0)
    return (sig * 0.28).astype(np.float32)


def sfx_lock(dur: float = 0.18) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    c1 = np.sin(2 * np.pi * 640.0 * t) * np.exp(-t * 45.0)
    c2 = np.zeros(n, dtype=np.float32)
    off = int(0.055 * SR)
    if off < n:
        lt = np.arange(n - off, dtype=np.float32) / SR
        c2[off:] = np.sin(2 * np.pi * 980.0 * lt) * np.exp(-lt * 38.0) * 1.25
    return ((c1 + c2) * 0.24).astype(np.float32)


def sfx_card_tap(dur: float = 0.09) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    sig = (
        np.sin(2 * np.pi * 1480.0 * t) * np.exp(-t * 42.0)
        + 0.4 * np.sin(2 * np.pi * 2220.0 * t) * np.exp(-t * 55.0)
    )
    return (sig * 0.20).astype(np.float32)


def add_scene_sfx(mix: np.ndarray) -> None:
    """Whisper-locked tactile SFX cue sheet (60 FPS -> seconds)."""
    def f(frame: int) -> float:
        return frame / 60.0

    # S1: "three days" punch + transition to S2
    add_sfx(mix, f(124), sfx_click(1120.0), gain=0.75, pan=-0.15)
    add_sfx(mix, f(290), sfx_whoosh(0.24, 300, 1200), gain=0.80, pan=0.0)

    # S2: "one messy pot"
    add_sfx(mix, f(395), sfx_thud(0.22, 110, 50), gain=0.55, pan=0.1)
    add_sfx(mix, f(456), sfx_whoosh(0.22, 420, 1500), gain=0.72, pan=-0.2)

    # S3: $1,600 paycheck + rent/gas/phone + dinner/coffee taps + BOUNCE SHORT!
    add_sfx(mix, f(656), sfx_chime(440.0, 659.25, 0.35), gain=0.55, pan=0.0)
    add_sfx(mix, f(774), sfx_click(880.0), gain=0.55, pan=-0.25)
    add_sfx(mix, f(811), sfx_click(940.0), gain=0.55, pan=0.0)
    add_sfx(mix, f(842), sfx_click(1020.0), gain=0.55, pan=0.25)
    add_sfx(mix, f(1006), sfx_card_tap(), gain=0.70, pan=-0.2)
    add_sfx(mix, f(1052), sfx_card_tap(), gain=0.70, pan=0.2)
    add_sfx(mix, f(1105), sfx_card_tap(), gain=0.65, pan=0.0)
    add_sfx(mix, f(1279), sfx_thud(0.32, 145, 38), gain=0.95, pan=0.0)
    add_sfx(mix, f(1333), sfx_thud(0.36, 120, 34), gain=1.05, pan=0.0)

    # Epiphany pivot into S4 (two-account trick)
    add_sfx(mix, f(1376), sfx_chime(523.25, 783.99, 0.55), gain=0.85, pan=0.0)
    add_sfx(mix, f(1648), sfx_whoosh(0.24, 320, 1450), gain=0.75, pan=0.15)

    # S5: Locked Bill Box padlock snap + transition
    add_sfx(mix, f(1716), sfx_lock(), gain=0.95, pan=-0.1)
    add_sfx(mix, f(1968), sfx_click(720.0, 0.08), gain=0.65, pan=0.15)
    add_sfx(mix, f(2038), sfx_whoosh(0.24, 380, 1300), gain=0.72, pan=-0.15)

    # S6: Snack Wallet + $200 weekly auto-pilot chime + Guilt-free
    add_sfx(mix, f(2134), sfx_card_tap(), gain=0.75, pan=0.1)
    add_sfx(mix, f(2250), sfx_chime(587.33, 880.0, 0.42), gain=0.78, pan=0.0)
    add_sfx(mix, f(2447), sfx_click(1320.0, 0.08), gain=0.72, pan=0.0)

    # S7: Coffee / takeout / treats stamps
    add_sfx(mix, f(2490), sfx_card_tap(), gain=0.68, pan=-0.2)
    add_sfx(mix, f(2520), sfx_card_tap(), gain=0.68, pan=0.0)
    add_sfx(mix, f(2544), sfx_card_tap(), gain=0.68, pan=0.2)

    # S8: Hard STOP at zero!
    add_sfx(mix, f(2624), sfx_whoosh(0.22, 300, 1100), gain=0.68, pan=0.0)
    add_sfx(mix, f(2773), sfx_thud(0.26, 150, 48), gain=0.95, pan=0.0)

    # S9: Calm emerald shield lock + resolution chord
    add_sfx(mix, f(2884), sfx_whoosh(0.24, 260, 1050), gain=0.70, pan=0.0)
    add_sfx(mix, f(2923), sfx_lock(), gain=0.80, pan=0.0)
    add_sfx(mix, f(3004), sfx_chime(392.0, 587.33, 0.85), gain=0.72, pan=0.0)


def loudnorm_two_pass(in_wav: Path, out_mp3: Path) -> dict:
    p1 = subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(in_wav),
            "-af", "loudnorm=I=-13.5:TP=-1.0:LRA=9:print_format=json",
            "-f", "null", "-",
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", p1.stderr, re.S)
    if not m:
        raise RuntimeError(f"Could not parse loudnorm pass1 JSON:\n{p1.stderr[-1200:]}")
    stats = json.loads(m.group(0))
    filt = (
        f"loudnorm=I=-13.5:TP=-1.0:LRA=9:"
        f"measured_I={stats['input_i']}:measured_TP={stats['input_tp']}:"
        f"measured_LRA={stats['input_lra']}:measured_thresh={stats['input_thresh']}:"
        f"offset={stats['target_offset']}:linear=true"
    )
    out_mp3.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(in_wav),
            "-af", filt,
            "-ar", str(SR), "-ac", "2", "-c:a", "libmp3lame", "-b:a", "192k",
            str(out_mp3),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    return stats


def main() -> None:
    vo = load_vo()
    act = env_speech(vo)
    bed = synth_lofi_rhodes_bed()

    # Sidechain duck music heavily under speech for >= +14 dB V-M separation
    bed_duck = bed * (0.14 - 0.085 * act)[:, None]
    mix_sfx = np.zeros_like(vo)
    add_scene_sfx(mix_sfx)

    # Measure V-M separation on active speech frames
    mask = act > 0.35
    vo_rms = float(np.sqrt(np.mean(vo[mask] ** 2) + 1e-12))
    bed_rms = float(np.sqrt(np.mean(bed_duck[mask] ** 2) + 1e-12))
    vm_sep_db = 20.0 * np.log10(vo_rms / max(bed_rms, 1e-12))

    raw_mix = vo + bed_duck + mix_sfx * 0.62
    # Gentle tail fade over final 0.32s
    fade_n = int(0.32 * SR)
    raw_mix[-fade_n:] *= np.linspace(1.0, 0.0, fade_n, dtype=np.float32)[:, None]

    # Soft peak safety before loudnorm
    peak = float(np.max(np.abs(raw_mix)))
    if peak > 0.96:
        raw_mix *= 0.96 / peak

    TMP_RAW.parent.mkdir(parents=True, exist_ok=True)
    sf.write(str(TMP_RAW), raw_mix, SR, subtype="FLOAT")

    stats = loudnorm_two_pass(TMP_RAW, OUT_VIDEO)
    OUT_PUBLIC.parent.mkdir(parents=True, exist_ok=True)
    OUT_PUBLIC.write_bytes(OUT_VIDEO.read_bytes())

    # Cleanup temp wavs
    TMP_RAW.unlink(missing_ok=True)
    TMP_VO.unlink(missing_ok=True)

    print(f"Master audio written -> {OUT_VIDEO} & {OUT_PUBLIC}")
    print(f"Voice-to-Music separation (active speech): +{vm_sep_db:.2f} dB")
    print(f"Pre-norm input_i={stats['input_i']} LUFS, input_tp={stats['input_tp']} dBTP")


if __name__ == "__main__":
    main()
