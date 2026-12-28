#!/usr/bin/env python3
"""
Synthesize and master audio for Learn Money Like a Baby Part 8:
"Why $1 Buys Half as Much Today"
- Warm emerald lo-fi Rhodes chord bed + gentle subtle pulse.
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
VO_PATH = ROOT / "videos/learn-money-part-8/audio/voiceover_gemini_original.mp3"
OUT_PUBLIC = ROOT / "public/audio/learn-money-part-8/master_audio.mp3"
OUT_VIDEO = ROOT / "videos/learn-money-part-8/audio/master_audio.mp3"
TMP_RAW = ROOT / "videos/learn-money-part-8/audio/_raw_mix.wav"
TMP_VO = ROOT / "videos/learn-money-part-8/audio/_vo_48k.wav"

SR = 48000
DURATION_SEC = 56.20  # 3372 frames @ 60 FPS (VO 55.73s + 0.47s breathing tail)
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

    # 4-bar chord cycle repeating smoothly across 56.2s
    cycle = [
        [146.83, 220.00, 261.63, 329.63],  # Dm9-ish
        [116.54, 174.61, 220.00, 293.66],  # Bbmaj7
        [174.61, 220.00, 261.63, 329.63],  # Fmaj7
        [130.81, 196.00, 246.94, 329.63],  # Cmaj7
    ]
    bar_len = 4.68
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
            # Soft electric piano bell + warm fundamental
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

    # Soft muffled kick pulse every 1.17s
    for beat_t in np.arange(0.45, DURATION_SEC - 0.8, 1.17):
        s0 = int(beat_t * SR)
        blen = int(0.18 * SR)
        if s0 + blen >= N_SAMPLES:
            break
        lt = np.arange(blen, dtype=np.float32) / SR
        freq = 92.0 * np.exp(-lt * 18.0) + 46.0
        phase = 2 * np.pi * np.cumsum(freq) / SR
        kick = np.sin(phase) * np.exp(-lt * 15.0) * 0.09
        bed[s0:s0 + blen, 0] += kick
        bed[s0:s0 + blen, 1] += kick

    sos_lp = signal.butter(2, 1380, btype="lowpass", fs=SR, output="sos")
    bed = signal.sosfiltfilt(sos_lp, bed, axis=0).astype(np.float32)

    fade_n = int(0.9 * SR)
    fade = np.linspace(1.0, 0.0, fade_n, dtype=np.float32)[:, None]
    bed[-fade_n:] *= fade
    return bed


def add_stereo(buf: np.ndarray, t_sec: float, mono_wave: np.ndarray, gain: float = 1.0, pan: float = 0.0) -> None:
    s0 = int(round(t_sec * SR))
    if s0 >= N_SAMPLES or s0 < 0:
        return
    n = min(len(mono_wave), N_SAMPLES - s0)
    gl = gain * np.sqrt(0.5 * (1.0 - pan))
    gr = gain * np.sqrt(0.5 * (1.0 + pan))
    buf[s0:s0 + n, 0] += mono_wave[:n] * gl
    buf[s0:s0 + n, 1] += mono_wave[:n] * gr


def sfx_pop(freq: float = 540.0, dur: float = 0.14) -> np.ndarray:
    lt = np.arange(int(dur * SR), dtype=np.float32) / SR
    f = freq * np.exp(-lt * 14.0) + 175.0
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-lt * 26.0)


def sfx_tick(freq: float = 1320.0, dur: float = 0.055) -> np.ndarray:
    lt = np.arange(int(dur * SR), dtype=np.float32) / SR
    return (np.sin(2 * np.pi * freq * lt) + 0.3 * np.sin(2 * np.pi * freq * 1.9 * lt)) * np.exp(-lt * 58.0)


def sfx_chime(freq: float = 880.0, dur: float = 0.55) -> np.ndarray:
    lt = np.arange(int(dur * SR), dtype=np.float32) / SR
    return (
        np.sin(2 * np.pi * freq * lt) * 0.65
        + np.sin(2 * np.pi * freq * 1.5 * lt) * 0.24
        + np.sin(2 * np.pi * freq * 2.0 * lt) * 0.14
    ) * np.exp(-lt * 5.2)


def sfx_whoosh(dur: float = 0.26, high: bool = False) -> np.ndarray:
    rng = np.random.default_rng(11 if not high else 23)
    n = int(dur * SR)
    noise = rng.standard_normal(n).astype(np.float32)
    f_lo, f_hi = (520, 2500) if high else (210, 1380)
    sos = signal.butter(3, [f_lo, f_hi], btype="bandpass", fs=SR, output="sos")
    filt = signal.sosfiltfilt(sos, noise).astype(np.float32)
    env = np.clip(np.sin(np.linspace(0, np.pi, n, dtype=np.float32)), 0.0, 1.0) ** 1.7
    return filt * env


def sfx_sub_hit(dur: float = 0.36) -> np.ndarray:
    lt = np.arange(int(dur * SR), dtype=np.float32) / SR
    f = 132.0 * np.exp(-lt * 14.0) + 42.0
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-lt * 8.5)


def synth_sfx_stem() -> np.ndarray:
    sfx = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    f = lambda fr: fr / 60.0

    # S1: Hook shoebox opening + crisp dollar + "vanishes" hit
    add_stereo(sfx, f(4), sfx_chime(587.33, 0.55), gain=0.14)
    add_stereo(sfx, f(103), sfx_pop(480.0), gain=0.18, pan=-0.12)
    add_stereo(sfx, f(370), sfx_sub_hit(0.32), gain=0.26)
    # S1 -> S2 diagonal slice (f0424)
    add_stereo(sfx, f(416), sfx_whoosh(0.24, high=True), gain=0.22, pan=0.18)

    # S2: Movie-snack basket pops
    add_stereo(sfx, f(497), sfx_pop(640.0), gain=0.18, pan=-0.2)
    add_stereo(sfx, f(689), sfx_chime(783.99, 0.42), gain=0.16, pan=0.12)
    # S2 -> S3 whip pan left (f0865)
    add_stereo(sfx, f(856), sfx_whoosh(0.26, high=False), gain=0.23, pan=-0.22)

    # S3: Lid pops open + "stop cold" tick
    add_stereo(sfx, f(898), sfx_pop(720.0), gain=0.24)
    add_stereo(sfx, f(1286), sfx_tick(1460.0), gain=0.22, pan=0.1)
    # S3 -> S4 floor dive (f1332)
    add_stereo(sfx, f(1322), sfx_whoosh(0.26, high=False), gain=0.22)

    # S4: Price tag flip "$1.87" slam
    add_stereo(sfx, f(1410), sfx_tick(1180.0), gain=0.18, pan=-0.15)
    add_stereo(sfx, f(1478), sfx_sub_hit(0.34), gain=0.28)
    add_stereo(sfx, f(1480), sfx_tick(1620.0), gain=0.18, pan=0.15)
    # S4 -> S5 diagonal slice (f1530)
    add_stereo(sfx, f(1522), sfx_whoosh(0.22, high=True), gain=0.20, pan=0.2)

    # S5: "53 cents" shrink + "gone" hit
    add_stereo(sfx, f(1610), sfx_pop(420.0, 0.16), gain=0.24, pan=-0.1)
    add_stereo(sfx, f(1762), sfx_sub_hit(0.30), gain=0.24)
    # S5 -> S6 whip pan right (f1798)
    add_stereo(sfx, f(1790), sfx_whoosh(0.25, high=True), gain=0.22, pan=0.22)

    # S6: "No thief" lock stamp
    add_stereo(sfx, f(1908), sfx_tick(1360.0), gain=0.22)
    # S6 -> S7 epiphany flash (f2008)
    add_stereo(sfx, f(2000), sfx_whoosh(0.24, high=True), gain=0.20)

    # S7: Rising escalator ticks + "BOOM"
    for fr in [2112, 2242, 2353, 2464, 2491, 2507]:
        add_stereo(sfx, f(fr), sfx_tick(980.0 + (fr - 2112) * 1.1, 0.045), gain=0.15, pan=0.05)
    add_stereo(sfx, f(2551), sfx_sub_hit(0.42), gain=0.34)
    add_stereo(sfx, f(2553), sfx_pop(360.0, 0.18), gain=0.20)
    # S7 -> S8 diagonal slice (f2708)
    add_stereo(sfx, f(2700), sfx_whoosh(0.25, high=False), gain=0.22)

    # S8: "INFLATION" stamp chime
    add_stereo(sfx, f(2790), sfx_sub_hit(0.30), gain=0.22)
    add_stereo(sfx, f(2792), sfx_chime(659.25, 0.55), gain=0.18)
    # S8 -> S9 iris (f3074)
    add_stereo(sfx, f(3066), sfx_whoosh(0.24, high=False), gain=0.20)

    # S9: Closing emerald resolve chord
    add_stereo(sfx, f(3187), sfx_chime(587.33, 0.85), gain=0.16)
    add_stereo(sfx, f(3320), sfx_chime(880.00, 0.90), gain=0.15)
    return sfx


def measure_rms_db(x: np.ndarray) -> float:
    rms = float(np.sqrt(np.mean(x * x) + 1e-12))
    return 20.0 * np.log10(max(rms, 1e-9))


def main() -> None:
    OUT_PUBLIC.parent.mkdir(parents=True, exist_ok=True)
    OUT_VIDEO.parent.mkdir(parents=True, exist_ok=True)

    vo = load_vo()
    speech_env = env_speech(vo)
    bed = synth_lofi_rhodes_bed()
    sfx = synth_sfx_stem()

    # Sidechain duck music smoothly under voice (>= +14 dB separation)
    duck_gain = 0.17 - 0.11 * speech_env[:, None]
    bed_ducked = bed * duck_gain

    vo_scaled = vo * 1.05
    sfx_scaled = sfx * 0.55

    speech_mask = speech_env > 0.35
    v_db = measure_rms_db(vo_scaled[speech_mask])
    m_db = measure_rms_db(bed_ducked[speech_mask])
    s_db = measure_rms_db(sfx_scaled[speech_mask])
    print(f"Mix pre-master | Voice: {v_db:.1f} dB | Music(ducked): {m_db:.1f} dB (V-M = {v_db - m_db:+.1f} dB) | SFX: {s_db:.1f} dB")

    raw_mix = vo_scaled + bed_ducked + sfx_scaled
    peak = float(np.max(np.abs(raw_mix)))
    if peak > 0.98:
        raw_mix *= 0.95 / peak
    sf.write(TMP_RAW, raw_mix, SR, subtype="PCM_24")

    p1 = subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(TMP_RAW),
            "-af", "loudnorm=I=-13.5:TP=-1.0:LRA=7:print_format=json",
            "-f", "null", "-",
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", p1.stderr, re.S)
    assert m, f"Failed to parse loudnorm pass1 json:\n{p1.stderr[-500:]}"
    stats = json.loads(m.group(0))
    ln_filter = (
        f"loudnorm=I=-13.5:TP=-1.0:LRA=7:linear=true:"
        f"measured_I={stats['input_i']}:measured_TP={stats['input_tp']}:"
        f"measured_LRA={stats['input_lra']}:measured_thresh={stats['input_thresh']}:"
        f"offset={stats['target_offset']}"
    )
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(TMP_RAW),
            "-af", ln_filter,
            "-ar", str(SR), "-ac", "2", "-b:a", "192k",
            str(OUT_PUBLIC),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    subprocess.run(["cp", str(OUT_PUBLIC), str(OUT_VIDEO)], check=True)

    eb = subprocess.run(
        ["ffmpeg", "-i", str(OUT_PUBLIC), "-af", "ebur128=peak=true", "-f", "null", "-"],
        capture_output=True,
        text=True,
        check=True,
    )
    tail = "\n".join(eb.stderr.splitlines()[-18:])
    print(f"Wrote {OUT_PUBLIC} and {OUT_VIDEO}\n{tail}")


if __name__ == "__main__":
    main()
