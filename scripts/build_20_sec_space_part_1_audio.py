#!/usr/bin/env python3
"""
Synthesize and master audio for 20-Sec Space Part 1:
"1 Day on Venus Is Longer Than Its Whole Year"
- Subtle cosmic Deep-Violet lo-fi pad + airy shimmer + gentle pulse.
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
VO_PATH = ROOT / "videos/20-sec-space-part-1/audio/voiceover_gemini_original.mp3"
OUT_PUBLIC = ROOT / "public/audio/20-sec-space-part-1/master_audio.mp3"
OUT_VIDEO = ROOT / "videos/20-sec-space-part-1/audio/master_audio.mp3"
TMP_RAW = ROOT / "videos/20-sec-space-part-1/audio/_raw_mix.wav"
TMP_VO = ROOT / "videos/20-sec-space-part-1/audio/_vo_48k.wav"

SR = 48000
DURATION_SEC = 30.90  # 1854 frames @ 60 FPS (VO 30.56s + 0.34s tail)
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
    # Gentle 80 Hz HPF for clean vocal low end
    sos_hp = signal.butter(2, 80, btype="highpass", fs=SR, output="sos")
    out = signal.sosfiltfilt(sos_hp, out, axis=0).astype(np.float32)
    return out


def env_speech(vo: np.ndarray) -> np.ndarray:
    mono = np.mean(np.abs(vo), axis=1)
    win = int(0.06 * SR)
    kernel = np.ones(win, dtype=np.float32) / win
    rms = np.sqrt(np.convolve(mono * mono, kernel, mode="same") + 1e-12)
    active = np.clip((rms - 0.008) / 0.038, 0.0, 1.0)
    sos = signal.butter(1, 3.5, btype="lowpass", fs=SR, output="sos")
    return np.clip(signal.sosfiltfilt(sos, active), 0.0, 1.0).astype(np.float32)


def synth_cosmic_bed() -> np.ndarray:
    """Warm, dreamy cosmic synth pad in D minor / Bbmaj7 / Fmaj7 / C."""
    bed = np.zeros((N_SAMPLES, 2), dtype=np.float32)

    chords = [
        (0.0, 4.5, [146.83, 220.00, 261.63, 349.23]),   # Dm7
        (4.5, 8.7, [116.54, 174.61, 220.00, 293.66]),   # Bbmaj7
        (8.7, 13.5, [174.61, 220.00, 261.63, 329.63]),  # Fmaj7
        (13.5, 16.5, [130.81, 196.00, 246.94, 329.63]), # Cmaj7
        (16.5, 22.1, [146.83, 220.00, 261.63, 329.63]), # Dm9
        (22.1, 25.7, [116.54, 174.61, 220.00, 349.23]), # Bbmaj7
        (25.7, 30.9, [146.83, 220.00, 293.66, 349.23]), # Dm add
    ]

    for start, end, freqs in chords:
        s0 = int(start * SR)
        s1 = min(int(end * SR), N_SAMPLES)
        lt = np.arange(s1 - s0, dtype=np.float32) / SR
        dur = end - start
        att = np.clip(lt / 0.50, 0.0, 1.0)
        rel = np.clip((dur - lt) / 0.70, 0.0, 1.0)
        env = (att * rel) ** 1.35
        l_ch = np.zeros_like(lt)
        r_ch = np.zeros_like(lt)
        for i, f in enumerate(freqs):
            det = 1.0 + (0.003 if i % 2 == 0 else -0.003)
            # Soft warm fundamental + octave shimmer
            wl = (
                np.sin(2 * np.pi * f * lt)
                + 0.16 * np.sin(2 * np.pi * 2 * f * lt) * np.exp(-lt * 0.45)
                + 0.05 * np.sin(2 * np.pi * 3 * f * lt) * np.exp(-lt * 0.9)
            )
            wr = (
                np.sin(2 * np.pi * f * det * lt)
                + 0.16 * np.sin(2 * np.pi * 2 * f * det * lt) * np.exp(-lt * 0.45)
                + 0.05 * np.sin(2 * np.pi * 3 * f * det * lt) * np.exp(-lt * 0.9)
            )
            l_ch += wl * (0.24 / len(freqs))
            r_ch += wr * (0.24 / len(freqs))
        bed[s0:s1, 0] += l_ch * env
        bed[s0:s1, 1] += r_ch * env

    # Subtle pulsing sub-heartbeat every 1.0s
    for beat_t in np.arange(0.6, 29.8, 1.0):
        s0 = int(beat_t * SR)
        blen = int(0.22 * SR)
        if s0 + blen >= N_SAMPLES:
            break
        lt = np.arange(blen, dtype=np.float32) / SR
        freq = 95.0 * np.exp(-lt * 16.0) + 46.0
        phase = 2 * np.pi * np.cumsum(freq) / SR
        kick = np.sin(phase) * np.exp(-lt * 14.0) * 0.11
        bed[s0:s0 + blen, 0] += kick
        bed[s0:s0 + blen, 1] += kick

    # Warm low-pass (1400 Hz) so voiceover owns mids/highs completely
    sos_lp = signal.butter(2, 1400, btype="lowpass", fs=SR, output="sos")
    bed = signal.sosfiltfilt(sos_lp, bed, axis=0).astype(np.float32)

    # Fade out cleanly over last 0.7s
    fade_n = int(0.7 * SR)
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


def sfx_pop(freq: float = 520.0, dur: float = 0.14) -> np.ndarray:
    lt = np.arange(int(dur * SR), dtype=np.float32) / SR
    f = freq * np.exp(-lt * 14.0) + 180.0
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-lt * 26.0)


def sfx_tick(freq: float = 1280.0, dur: float = 0.06) -> np.ndarray:
    lt = np.arange(int(dur * SR), dtype=np.float32) / SR
    return (np.sin(2 * np.pi * freq * lt) + 0.3 * np.sin(2 * np.pi * freq * 1.9 * lt)) * np.exp(-lt * 55.0)


def sfx_chime(freq: float = 880.0, dur: float = 0.55) -> np.ndarray:
    lt = np.arange(int(dur * SR), dtype=np.float32) / SR
    return (
        np.sin(2 * np.pi * freq * lt) * 0.65
        + np.sin(2 * np.pi * freq * 1.5 * lt) * 0.25
        + np.sin(2 * np.pi * freq * 2.0 * lt) * 0.15
    ) * np.exp(-lt * 5.2)


def sfx_whoosh(dur: float = 0.28, high: bool = False) -> np.ndarray:
    rng = np.random.default_rng(7 if not high else 13)
    n = int(dur * SR)
    noise = rng.standard_normal(n).astype(np.float32)
    f_lo, f_hi = (550, 2600) if high else (220, 1400)
    sos = signal.butter(3, [f_lo, f_hi], btype="bandpass", fs=SR, output="sos")
    filt = signal.sosfiltfilt(sos, noise).astype(np.float32)
    env = np.clip(np.sin(np.linspace(0, np.pi, n, dtype=np.float32)), 0.0, 1.0) ** 1.7
    return filt * env


def sfx_sub_hit(dur: float = 0.38) -> np.ndarray:
    lt = np.arange(int(dur * SR), dtype=np.float32) / SR
    f = 135.0 * np.exp(-lt * 14.0) + 42.0
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-lt * 8.5)


def synth_sfx_stem() -> np.ndarray:
    sfx = np.zeros((N_SAMPLES, 2), dtype=np.float32)

    # Frame -> sec helper (60 FPS)
    f = lambda fr: fr / 60.0

    # Scene 1 hook: subtle chime + birthday pop
    add_stereo(sfx, f(2), sfx_chime(587.33, 0.7), gain=0.14)
    add_stereo(sfx, f(74), sfx_pop(620.0), gain=0.22, pan=0.15)
    # Scene 1 -> 2 whip pan (f0252-f0283)
    add_stereo(sfx, f(258), sfx_whoosh(0.24, high=True), gain=0.24, pan=-0.2)

    # Scene 2 "weird" stamp
    add_stereo(sfx, f(318), sfx_pop(390.0, 0.16), gain=0.24)
    # Scene 2 -> 3 diagonal slice (f0353-f0401)
    add_stereo(sfx, f(366), sfx_whoosh(0.26, high=False), gain=0.22, pan=0.2)

    # Scene 3 "two clocks" ticks
    add_stereo(sfx, f(414), sfx_tick(1320.0), gain=0.22, pan=-0.25)
    add_stereo(sfx, f(430), sfx_tick(1560.0), gain=0.22, pan=0.25)
    # Scene 3 -> 4 floor dive (f0504-f0536)
    add_stereo(sfx, f(510), sfx_whoosh(0.28, high=False), gain=0.22)

    # Scene 4 orbit clock lock "225"
    add_stereo(sfx, f(545), sfx_tick(1100.0), gain=0.18, pan=-0.15)
    add_stereo(sfx, f(727), sfx_chime(783.99, 0.50), gain=0.22)
    # Scene 4 -> 5 epiphany flash (f0785-f0830)
    add_stereo(sfx, f(798), sfx_whoosh(0.26, high=True), gain=0.22)

    # Scene 5 spin clock click
    add_stereo(sfx, f(848), sfx_tick(1440.0), gain=0.20, pan=0.15)
    # Scene 5 -> 6 whip pan right (f0967-f1016)
    add_stereo(sfx, f(982), sfx_whoosh(0.26, high=True), gain=0.24, pan=0.25)

    # Scene 6 backwards spin shimmer + "243" sub hit
    add_stereo(sfx, f(1062), sfx_whoosh(0.32, high=False), gain=0.18, pan=-0.2)
    add_stereo(sfx, f(1234), sfx_sub_hit(0.36), gain=0.28)
    add_stereo(sfx, f(1236), sfx_chime(659.25, 0.45), gain=0.18)
    # Scene 6 -> 7 diagonal slice (f1300-f1348)
    add_stereo(sfx, f(1312), sfx_whoosh(0.24, high=True), gain=0.22)

    # Scene 7 birthday cake pop + "+18" sparkle
    add_stereo(sfx, f(1388), sfx_pop(740.0, 0.16), gain=0.26)
    add_stereo(sfx, f(1439), sfx_chime(1046.5, 0.55), gain=0.22, pan=0.1)
    # Scene 7 -> 8 iris transition
    add_stereo(sfx, f(1532), sfx_whoosh(0.26, high=False), gain=0.20)

    # Scene 8 closing cosmic chord shimmer
    add_stereo(sfx, f(1596), sfx_chime(587.33, 0.9), gain=0.18)
    add_stereo(sfx, f(1800), sfx_chime(880.0, 0.85), gain=0.16)
    return sfx


def measure_rms_db(x: np.ndarray) -> float:
    rms = float(np.sqrt(np.mean(x * x) + 1e-12))
    return 20.0 * np.log10(max(rms, 1e-9))


def main() -> None:
    OUT_PUBLIC.parent.mkdir(parents=True, exist_ok=True)
    OUT_VIDEO.parent.mkdir(parents=True, exist_ok=True)

    vo = load_vo()
    speech_env = env_speech(vo)
    bed = synth_cosmic_bed()
    sfx = synth_sfx_stem()

    # Sidechain duck music under voice
    duck_gain = 0.18 - 0.11 * speech_env[:, None]  # ~-15 dB idle -> ~-23 dB ducked
    bed_ducked = bed * duck_gain

    # Scale VO robustly, measure separation
    vo_gain = 1.05
    vo_scaled = vo * vo_gain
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

    # 2-pass ffmpeg loudnorm to -13.5 LUFS, TP <= -0.8 dBTP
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

    # Verify with ebur128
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
