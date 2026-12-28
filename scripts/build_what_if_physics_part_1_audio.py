#!/usr/bin/env python3
"""
Synthesize and master audio for What If Physics Part 1
(What Happens If Earth Stops Spinning 1 Second).

- Uses numpy/scipy/soundfile (zero external SFX folder required).
- Builds a warm cosmic Deep-Violet ambient pad + subtle soft pulse.
- Places tactile frame-locked SFX on real Whisper transition pauses and impacts.
- Sidechain ducks music under speech (voice-to-music >= +14 dB).
- 2-pass ffmpeg loudnorm to -13.5 LUFS ± 0.5, True Peak <= -0.5 dBFS.
- Writes both public/audio/what-if-physics-part-1/master_audio.mp3
  and videos/what-if-physics-part-1/audio/master_audio.mp3.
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
VO_PATH = ROOT / "videos/what-if-physics-part-1/audio/voiceover_paced.mp3"
OUT_PUBLIC = ROOT / "public/audio/what-if-physics-part-1/master_audio.mp3"
OUT_VIDEO = ROOT / "videos/what-if-physics-part-1/audio/master_audio.mp3"
TMP_RAW = ROOT / "videos/what-if-physics-part-1/audio/_raw_mix.wav"
TMP_VO = ROOT / "videos/what-if-physics-part-1/audio/_vo_48k.wav"

SR = 48000
FPS = 60
DURATION_SEC = 56.50  # 3390 frames @ 60 fps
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
    # Clean vocal HPF at 80 Hz + gentle de-mud
    sos_hp = signal.butter(2, 80, btype="highpass", fs=SR, output="sos")
    out = signal.sosfiltfilt(sos_hp, out, axis=0).astype(np.float32)
    # Normalize VO peak gently before mixing
    peak = float(np.max(np.abs(out)) + 1e-9)
    out = out * (0.82 / peak)
    return out


def env_speech(vo: np.ndarray) -> np.ndarray:
    mono = np.mean(np.abs(vo), axis=1)
    win = int(0.06 * SR)
    kernel = np.ones(win, dtype=np.float32) / win
    rms = np.sqrt(np.convolve(mono * mono, kernel, mode="same") + 1e-12)
    active = np.clip((rms - 0.009) / 0.045, 0.0, 1.0)
    sos = signal.butter(1, 3.2, btype="lowpass", fs=SR, output="sos")
    return np.clip(signal.sosfiltfilt(sos, active), 0.0, 1.0).astype(np.float32)


def synth_cosmic_pad() -> np.ndarray:
    """Warm, wonder-filled space pad (Dm9 -> Bbmaj7 -> Fmaj7 -> C6) + subtle sub pulse."""
    bed = np.zeros((N_SAMPLES, 2), dtype=np.float32)

    chords_cycle = [
        [146.83, 220.00, 261.63, 329.63],  # Dm9-ish
        [116.54, 174.61, 220.00, 293.66],  # Bbmaj7
        [174.61, 220.00, 261.63, 329.63],  # Fmaj7
        [130.81, 196.00, 246.94, 329.63],  # C6/maj7
    ]
    chord_dur = 4.75
    idx = 0
    t_start = 0.0
    while t_start < DURATION_SEC:
        t_end = min(t_start + chord_dur, DURATION_SEC)
        s0 = int(t_start * SR)
        s1 = int(t_end * SR)
        lt = np.arange(s1 - s0, dtype=np.float32) / SR
        dur = t_end - t_start
        att = np.clip(lt / 0.55, 0.0, 1.0)
        rel = np.clip((dur - lt) / 0.70, 0.0, 1.0)
        env = (att * rel) ** 1.35

        freqs = chords_cycle[idx % len(chords_cycle)]
        cl = np.zeros_like(lt)
        cr = np.zeros_like(lt)
        for i, f in enumerate(freqs):
            det = 1.0 + (0.003 if i % 2 == 0 else -0.003)
            # Warm Rhodes-like harmonic blend
            wl = np.sin(2 * np.pi * f * lt) + 0.16 * np.sin(4 * np.pi * f * lt) * np.exp(-lt * 0.45)
            wr = np.sin(2 * np.pi * f * det * lt) + 0.16 * np.sin(4 * np.pi * f * det * lt) * np.exp(-lt * 0.45)
            cl += wl * (0.26 / len(freqs))
            cr += wr * (0.26 / len(freqs))
        bed[s0:s1, 0] += cl * env
        bed[s0:s1, 1] += cr * env
        t_start += chord_dur
        idx += 1

    # Soft subtle pulse every 1.0s starting at 0.5s
    for bt in np.arange(0.5, DURATION_SEC - 1.2, 1.0):
        s0 = int(bt * SR)
        blen = int(0.22 * SR)
        if s0 + blen >= N_SAMPLES:
            break
        lt = np.arange(blen, dtype=np.float32) / SR
        f = 92.0 * np.exp(-lt * 15.0) + 46.0
        phase = 2 * np.pi * np.cumsum(f) / SR
        kick = np.sin(phase) * np.exp(-lt * 14.0) * 0.10
        bed[s0:s0 + blen, 0] += kick
        bed[s0:s0 + blen, 1] += kick

    # Low-pass warmth + vocal pocket dip at 2.2 kHz
    sos_lp = signal.butter(2, 1400, btype="lowpass", fs=SR, output="sos")
    bed = signal.sosfiltfilt(sos_lp, bed, axis=0).astype(np.float32)
    b, a = signal.iirpeak(2200, Q=1.4, fs=SR)
    bed = (bed - 0.38 * signal.filtfilt(b, a, bed, axis=0)).astype(np.float32)

    # Fade in 0.4s, fade out 1.4s
    fi = int(0.4 * SR)
    fo = int(1.4 * SR)
    bed[:fi] *= np.linspace(0.0, 1.0, fi, dtype=np.float32)[:, None]
    bed[-fo:] *= np.linspace(1.0, 0.0, fo, dtype=np.float32)[:, None]
    return bed


def add_stereo(mix: np.ndarray, start_sec: float, sig: np.ndarray, gain: float = 1.0, pan: float = 0.0) -> None:
    s0 = int(round(start_sec * SR))
    if s0 < 0 or s0 >= N_SAMPLES:
        return
    n = min(len(sig), N_SAMPLES - s0)
    gl = gain * np.sqrt(0.5 * (1.0 - pan))
    gr = gain * np.sqrt(0.5 * (1.0 + pan))
    mix[s0:s0 + n, 0] += sig[:n] * gl
    mix[s0:s0 + n, 1] += sig[:n] * gr


def make_whoosh(rng: np.random.Generator, dur: float = 0.24) -> np.ndarray:
    n = int(dur * SR)
    noise = rng.standard_normal(n).astype(np.float32)
    sos = signal.butter(2, [350, 2600], btype="bandpass", fs=SR, output="sos")
    w = signal.sosfiltfilt(sos, noise).astype(np.float32)
    env = np.maximum(0.0, np.sin(np.linspace(0, np.pi, n, dtype=np.float32))) ** 1.7
    return w * env


def make_sub_hit(dur: float = 0.38, f_start: float = 120.0, f_end: float = 42.0) -> np.ndarray:
    n = int(dur * SR)
    lt = np.arange(n, dtype=np.float32) / SR
    f = f_start * np.exp(-lt * 11.0) + f_end
    phase = 2 * np.pi * np.cumsum(f) / SR
    return (np.sin(phase) * np.exp(-lt * 9.5)).astype(np.float32)


def make_tick(freq: float = 1100.0, dur: float = 0.05) -> np.ndarray:
    n = int(dur * SR)
    lt = np.arange(n, dtype=np.float32) / SR
    return (np.sin(2 * np.pi * freq * lt) * np.exp(-lt * 65.0)).astype(np.float32)


def make_chime(freqs: list[float], dur: float = 1.1) -> np.ndarray:
    n = int(dur * SR)
    lt = np.arange(n, dtype=np.float32) / SR
    out = np.zeros(n, dtype=np.float32)
    for i, f in enumerate(freqs):
        out += np.sin(2 * np.pi * f * lt) * np.exp(-lt * (2.6 + i * 0.5)) * (0.45 / len(freqs))
    return out


def make_wind_gust(rng: np.random.Generator, dur: float = 1.4) -> np.ndarray:
    n = int(dur * SR)
    noise = rng.standard_normal(n).astype(np.float32)
    sos = signal.butter(2, [280, 1900], btype="bandpass", fs=SR, output="sos")
    w = signal.sosfiltfilt(sos, noise).astype(np.float32)
    lt = np.arange(n, dtype=np.float32) / SR
    env = np.clip(lt / 0.25, 0.0, 1.0) * np.exp(-np.maximum(0.0, lt - 0.3) * 2.2)
    return (w * env).astype(np.float32)


def synth_sfx() -> np.ndarray:
    rng = np.random.default_rng(1037)
    sfx = np.zeros((N_SAMPLES, 2), dtype=np.float32)

    # Frame-locked scene transition whooshes (real Whisper breath pauses)
    transition_frames = [458, 789, 1013, 1388, 1747, 1973, 2175, 2380, 2871]
    for i, f in enumerate(transition_frames):
        t = (f - 4) / FPS
        add_stereo(sfx, t, make_whoosh(rng, 0.24), gain=0.14, pan=(-0.25 if i % 2 == 0 else 0.25))

    # Impact hits on key physical moments
    add_stereo(sfx, 296 / FPS, make_sub_hit(0.42, 130.0, 44.0), gain=0.22)     # "one single second" -> fly east
    add_stereo(sfx, 835 / FPS, make_sub_hit(0.46, 155.0, 40.0), gain=0.26)     # "slams the brakes"
    add_stereo(sfx, 855 / FPS, make_tick(920.0, 0.07), gain=0.12)
    add_stereo(sfx, 1465 / FPS, make_sub_hit(0.45, 135.0, 38.0), gain=0.24)    # "rock suddenly stops"
    add_stereo(sfx, 1835 / FPS, make_tick(1250.0, 0.06), gain=0.12)            # "nearly twice as fast as a jet"
    add_stereo(sfx, 2060 / FPS, make_sub_hit(0.32, 110.0, 48.0), gain=0.18)    # "five football fields"
    add_stereo(sfx, 2195 / FPS, make_wind_gust(rng, 1.5), gain=0.16, pan=0.1)  # "monster wind"
    add_stereo(sfx, 2530 / FPS, make_tick(780.0, 0.06), gain=0.11)             # "Nope, poles"
    # Closing orbital seal harmonic chime
    add_stereo(sfx, 3230 / FPS, make_chime([293.66, 440.00, 587.33, 659.25], 1.6), gain=0.22)
    return sfx


def db_rms(x: np.ndarray) -> float:
    rms = float(np.sqrt(np.mean(x * x) + 1e-12))
    return 20.0 * float(np.log10(rms + 1e-12))


def measure_ebur128(path: Path) -> tuple[float, float]:
    res = subprocess.run(
        ["ffmpeg", "-i", str(path), "-af", "ebur128=peak=true", "-f", "null", "-"],
        capture_output=True,
        text=True,
    )
    txt = res.stderr
    m_i = re.findall(r"I:\s+(-?\d+\.\d+)\s+LUFS", txt)
    m_tp = re.findall(r"Peak:\s+(-?\d+\.\d+)\s+dBFS", txt)
    i_val = float(m_i[-1]) if m_i else -99.0
    tp_val = float(m_tp[-1]) if m_tp else -99.0
    return i_val, tp_val


def main() -> None:
    vo = load_vo()
    speech_env = env_speech(vo)
    bed = synth_cosmic_pad()
    sfx = synth_sfx()

    # Sidechain ducking: music sits ~+21 dB below speech while speaking (warmly audible, >= +14 dB)
    duck_gain = 0.24 * (1.0 - 0.58 * speech_env)[:, None]
    bed_ducked = bed * duck_gain

    active_mask = speech_env > 0.35
    v_db = db_rms(vo[active_mask])
    m_db = db_rms(bed_ducked[active_mask])
    print(f"Pre-norm active RMS | Voice: {v_db:.2f} dBFS | Ducked BGM: {m_db:.2f} dBFS | Delta: {v_db - m_db:+.2f} dB")

    raw_mix = vo + bed_ducked + sfx
    peak = float(np.max(np.abs(raw_mix)) + 1e-9)
    if peak > 0.95:
        raw_mix = raw_mix * (0.95 / peak)

    TMP_RAW.parent.mkdir(parents=True, exist_ok=True)
    OUT_PUBLIC.parent.mkdir(parents=True, exist_ok=True)
    OUT_VIDEO.parent.mkdir(parents=True, exist_ok=True)
    sf.write(str(TMP_RAW), raw_mix, SR, subtype="FLOAT")

    # 2-pass ffmpeg loudnorm targeting -13.5 LUFS, TP <= -1.0 dBFS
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
    j_match = re.search(r"\{[\s\S]*?\}", p1.stderr)
    assert j_match, "Could not parse loudnorm pass 1 JSON"
    stats = json.loads(j_match.group(0))

    af_p2 = (
        f"loudnorm=I=-13.5:TP=-1.0:LRA=9:"
        f"measured_I={stats['input_i']}:measured_TP={stats['input_tp']}:"
        f"measured_LRA={stats['input_lra']}:measured_thresh={stats['input_thresh']}:"
        f"offset={stats['target_offset']}:linear=true:print_format=summary"
    )
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(TMP_RAW),
            "-af", af_p2,
            "-ar", str(SR), "-ac", "2", "-b:a", "192k",
            str(OUT_PUBLIC),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    OUT_VIDEO.write_bytes(OUT_PUBLIC.read_bytes())

    i_val, tp_val = measure_ebur128(OUT_PUBLIC)
    print(f"[MASTERED] {OUT_PUBLIC}")
    print(f"[COPY]     {OUT_VIDEO}")
    print(f"[EBUR128]  I={i_val:.2f} LUFS (target -13.5 ± 0.5) | TP={tp_val:.2f} dBFS (limit <= -0.5)")
    # Cleanup temp wavs
    TMP_RAW.unlink(missing_ok=True)
    TMP_VO.unlink(missing_ok=True)


if __name__ == "__main__":
    main()
