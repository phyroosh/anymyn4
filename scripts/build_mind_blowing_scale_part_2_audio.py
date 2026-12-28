#!/usr/bin/env python3
"""
Synthesize and master audio for Mind-Blowing Scale Part 2:
"A Million vs A Billion Seconds Will Break You"
- Deep-Violet cosmic lo-fi pad + subtle rhythmic tick pulse.
- Tactile SFX locked to real Whisper frame timestamps (60 FPS).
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
VO_PATH = ROOT / "videos/mind-blowing-scale-part-2/audio/voiceover_gemini_original.mp3"
OUT_PUBLIC = ROOT / "public/audio/mind-blowing-scale-part-2/master_audio.mp3"
OUT_VIDEO = ROOT / "videos/mind-blowing-scale-part-2/audio/master_audio.mp3"
TMP_RAW = ROOT / "videos/mind-blowing-scale-part-2/audio/_raw_mix.wav"
TMP_VO = ROOT / "videos/mind-blowing-scale-part-2/audio/_vo_48k.wav"

SR = 48000
DURATION_SEC = 50.00  # 3000 frames @ 60 FPS (VO 49.67s + 0.33s tail)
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
    sos_hp = signal.butter(2, 80, btype="highpass", fs=SR, output="sos")
    return signal.sosfiltfilt(sos_hp, out, axis=0).astype(np.float32)


def env_speech(vo: np.ndarray) -> np.ndarray:
    mono = np.mean(np.abs(vo), axis=1)
    win = int(0.06 * SR)
    kernel = np.ones(win, dtype=np.float32) / win
    rms = np.sqrt(np.convolve(mono * mono, kernel, mode="same") + 1e-12)
    active = np.clip((rms - 0.008) / 0.038, 0.0, 1.0)
    sos = signal.butter(1, 3.5, btype="lowpass", fs=SR, output="sos")
    return np.clip(signal.sosfiltfilt(sos, active), 0.0, 1.0).astype(np.float32)


def synth_cosmic_bed() -> np.ndarray:
    bed = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    chords = [
        (0.0, 5.8, [146.83, 220.00, 261.63, 349.23]),
        (5.8, 11.1, [116.54, 174.61, 220.00, 293.66]),
        (11.1, 17.2, [174.61, 220.00, 261.63, 329.63]),
        (17.2, 20.9, [130.81, 196.00, 246.94, 329.63]),
        (20.9, 27.5, [146.83, 220.00, 261.63, 329.63]),
        (27.5, 31.4, [116.54, 174.61, 220.00, 349.23]),
        (31.4, 34.3, [174.61, 220.00, 261.63, 392.00]),
        (34.3, 41.7, [130.81, 196.00, 246.94, 329.63]),
        (41.7, 50.0, [146.83, 220.00, 293.66, 349.23]),
    ]
    for start, end, freqs in chords:
        s0 = int(start * SR)
        s1 = min(int(end * SR), N_SAMPLES)
        lt = np.arange(s1 - s0, dtype=np.float32) / SR
        dur = end - start
        att = np.clip(lt / 0.55, 0.0, 1.0)
        rel = np.clip((dur - lt) / 0.75, 0.0, 1.0)
        env = (att * rel) ** 1.35
        l_ch = np.zeros_like(lt)
        r_ch = np.zeros_like(lt)
        for i, f in enumerate(freqs):
            det = 1.0 + (0.003 if i % 2 == 0 else -0.003)
            wl = np.sin(2 * np.pi * f * lt) + 0.16 * np.sin(2 * np.pi * 2 * f * lt) * np.exp(-lt * 0.45)
            wr = np.sin(2 * np.pi * f * det * lt) + 0.16 * np.sin(2 * np.pi * 2 * f * det * lt) * np.exp(-lt * 0.45)
            l_ch += wl * (0.24 / len(freqs))
            r_ch += wr * (0.24 / len(freqs))
        bed[s0:s1, 0] += l_ch * env
        bed[s0:s1, 1] += r_ch * env

    for beat_t in np.arange(0.6, 48.8, 1.0):
        s0 = int(beat_t * SR)
        blen = int(0.22 * SR)
        if s0 + blen >= N_SAMPLES:
            break
        lt = np.arange(blen, dtype=np.float32) / SR
        freq = 95.0 * np.exp(-lt * 16.0) + 46.0
        kick = np.sin(2 * np.pi * np.cumsum(freq) / SR) * np.exp(-lt * 14.0) * 0.10
        bed[s0:s0 + blen, 0] += kick
        bed[s0:s0 + blen, 1] += kick

    sos_lp = signal.butter(2, 1380, btype="lowpass", fs=SR, output="sos")
    bed = signal.sosfiltfilt(sos_lp, bed, axis=0).astype(np.float32)
    fade_n = int(0.8 * SR)
    bed[-fade_n:] *= np.linspace(1.0, 0.0, fade_n, dtype=np.float32)[:, None]
    return bed


def add_stereo(buf: np.ndarray, t_sec: float, mono_wave: np.ndarray, gain: float = 1.0, pan: float = 0.0) -> None:
    s0 = int(round(t_sec * SR))
    if s0 >= N_SAMPLES or s0 < 0:
        return
    n = min(len(mono_wave), N_SAMPLES - s0)
    buf[s0:s0 + n, 0] += mono_wave[:n] * gain * np.sqrt(0.5 * (1.0 - pan))
    buf[s0:s0 + n, 1] += mono_wave[:n] * gain * np.sqrt(0.5 * (1.0 + pan))


def sfx_pop(freq: float = 520.0, dur: float = 0.14) -> np.ndarray:
    lt = np.arange(int(dur * SR), dtype=np.float32) / SR
    f = freq * np.exp(-lt * 14.0) + 180.0
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-lt * 26.0)


def sfx_tick(freq: float = 1320.0, dur: float = 0.06) -> np.ndarray:
    lt = np.arange(int(dur * SR), dtype=np.float32) / SR
    return (np.sin(2 * np.pi * freq * lt) + 0.3 * np.sin(2 * np.pi * freq * 1.9 * lt)) * np.exp(-lt * 55.0)


def sfx_chime(freq: float = 880.0, dur: float = 0.55) -> np.ndarray:
    lt = np.arange(int(dur * SR), dtype=np.float32) / SR
    return (
        np.sin(2 * np.pi * freq * lt) * 0.65
        + np.sin(2 * np.pi * freq * 1.5 * lt) * 0.25
        + np.sin(2 * np.pi * freq * 2.0 * lt) * 0.15
    ) * np.exp(-lt * 5.2)


def sfx_whoosh(dur: float = 0.26, high: bool = False) -> np.ndarray:
    rng = np.random.default_rng(17 if not high else 29)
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
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-lt * 8.5)


def synth_sfx_stem() -> np.ndarray:
    sfx = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    f = lambda fr: fr / 60.0

    # Scene 1 hook
    add_stereo(sfx, f(4), sfx_chime(587.33, 0.7), gain=0.14)
    add_stereo(sfx, f(280), sfx_pop(620.0), gain=0.22)
    add_stereo(sfx, f(338), sfx_whoosh(0.24, high=True), gain=0.22, pan=-0.2)

    # Scene 2 calendar tick by tick
    add_stereo(sfx, f(496), sfx_tick(1320.0), gain=0.22, pan=-0.2)
    add_stereo(sfx, f(532), sfx_tick(1520.0), gain=0.22, pan=0.2)
    add_stereo(sfx, f(655), sfx_whoosh(0.26, high=False), gain=0.22)

    # Scene 3 1M -> 12 days
    add_stereo(sfx, f(685), sfx_pop(540.0), gain=0.20)
    add_stereo(sfx, f(796), sfx_chime(783.99, 0.50), gain=0.22)
    add_stereo(sfx, f(1020), sfx_whoosh(0.24, high=True), gain=0.22)

    # Scene 4 extra zeros -> billion
    add_stereo(sfx, f(1117), sfx_tick(1440.0), gain=0.20, pan=-0.15)
    add_stereo(sfx, f(1130), sfx_tick(1620.0), gain=0.20, pan=0.0)
    add_stereo(sfx, f(1143), sfx_tick(1800.0), gain=0.20, pan=0.15)
    add_stereo(sfx, f(1245), sfx_whoosh(0.26, high=False), gain=0.22)

    # Scene 5 32 years sub hit
    add_stereo(sfx, f(1398), sfx_sub_hit(0.38), gain=0.28)
    add_stereo(sfx, f(1402), sfx_chime(659.25, 0.50), gain=0.20)
    add_stereo(sfx, f(1640), sfx_whoosh(0.24, high=True), gain=0.22)

    # Scene 6 baby rent pop
    add_stereo(sfx, f(1756), sfx_pop(680.0), gain=0.22)
    add_stereo(sfx, f(1875), sfx_whoosh(0.24, high=False), gain=0.22)

    # Scene 7 1000x slam
    add_stereo(sfx, f(1936), sfx_sub_hit(0.36), gain=0.28)
    add_stereo(sfx, f(2050), sfx_whoosh(0.26, high=True), gain=0.24)

    # Scene 8 trillion -> Ice Age
    add_stereo(sfx, f(2120), sfx_pop(580.0), gain=0.22)
    add_stereo(sfx, f(2248), sfx_sub_hit(0.40), gain=0.30)
    add_stereo(sfx, f(2424), sfx_chime(1046.5, 0.65), gain=0.22)
    add_stereo(sfx, f(2492), sfx_whoosh(0.26, high=False), gain=0.22)

    # Scene 9 loop seal
    add_stereo(sfx, f(2594), sfx_chime(587.33, 0.8), gain=0.18)
    add_stereo(sfx, f(2935), sfx_chime(880.0, 0.85), gain=0.18)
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
    bed_ducked = bed * (0.18 - 0.11 * speech_env[:, None])
    vo_scaled = vo * 1.05
    sfx_scaled = sfx * 0.55
    mask = speech_env > 0.35
    v_db = measure_rms_db(vo_scaled[mask])
    m_db = measure_rms_db(bed_ducked[mask])
    print(f"Mix pre-master | Voice: {v_db:.1f} dB | Music: {m_db:.1f} dB (V-M = {v_db - m_db:+.1f} dB)")
    raw_mix = vo_scaled + bed_ducked + sfx_scaled
    peak = float(np.max(np.abs(raw_mix)))
    if peak > 0.98:
        raw_mix *= 0.95 / peak
    sf.write(TMP_RAW, raw_mix, SR, subtype="PCM_24")

    p1 = subprocess.run(
        ["ffmpeg", "-y", "-i", str(TMP_RAW), "-af", "loudnorm=I=-13.5:TP=-1.0:LRA=7:print_format=json", "-f", "null", "-"],
        capture_output=True, text=True, check=True,
    )
    m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", p1.stderr, re.S)
    assert m, f"Failed to parse loudnorm pass1 json:\n{p1.stderr[-500:]}"
    stats = json.loads(m.group(0))
    ln = (
        f"loudnorm=I=-13.5:TP=-1.0:LRA=7:linear=true:"
        f"measured_I={stats['input_i']}:measured_TP={stats['input_tp']}:"
        f"measured_LRA={stats['input_lra']}:measured_thresh={stats['input_thresh']}:"
        f"offset={stats['target_offset']}"
    )
    subprocess.run(
        ["ffmpeg", "-y", "-i", str(TMP_RAW), "-af", ln, "-ar", str(SR), "-ac", "2", "-b:a", "192k", str(OUT_PUBLIC)],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    subprocess.run(["cp", str(OUT_PUBLIC), str(OUT_VIDEO)], check=True)
    eb = subprocess.run(
        ["ffmpeg", "-i", str(OUT_PUBLIC), "-af", "ebur128=peak=true", "-f", "null", "-"],
        capture_output=True, text=True, check=True,
    )
    print("\n".join(eb.stderr.splitlines()[-18:]))


if __name__ == "__main__":
    main()
