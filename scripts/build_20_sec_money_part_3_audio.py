#!/usr/bin/env python3
"""
Synthesize and master audio for 20-Sec Money Part 3:
"Why a Stock Split Won't Make You Richer"
- Warm emerald-finance electric-piano/Rhodes bed + subtle brushed pulse.
- Tactile synthesized SFX locked strictly to real Whisper frame timestamps (60 FPS).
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
VO_PATH = ROOT / "videos/20-sec-money-part-3/audio/voiceover_gemini_original.mp3"
OUT_PUBLIC = ROOT / "public/audio/20-sec-money-part-3/master_audio.mp3"
OUT_VIDEO = ROOT / "videos/20-sec-money-part-3/audio/master_audio.mp3"
TMP_RAW = ROOT / "videos/20-sec-money-part-3/audio/_raw_mix.wav"
TMP_VO = ROOT / "videos/20-sec-money-part-3/audio/_vo_48k.wav"

SR = 48000
FPS = 60
DURATION_SEC = 28.75  # 1725 frames @ 60 FPS (VO 28.40s + 0.35s tail)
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
    active = np.clip((rms - 0.008) / 0.038, 0.0, 1.0)
    sos = signal.butter(1, 3.5, btype="lowpass", fs=SR, output="sos")
    return np.clip(signal.sosfiltfilt(sos, active), 0.0, 1.0).astype(np.float32)


def synth_finance_bed() -> np.ndarray:
    """Warm, modern emerald-finance Rhodes chord bed in Cmaj9 / Am9 / Fmaj9 / G13."""
    bed = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    chords = [
        (0.0, 5.6, [130.81, 196.00, 246.94, 293.66, 329.63]),   # Cmaj9
        (5.6, 9.9, [110.00, 164.81, 196.00, 246.94, 261.63]),   # Am9
        (9.9, 14.2, [174.61, 220.00, 261.63, 329.63]),          # Fmaj7
        (14.2, 18.9, [196.00, 246.94, 293.66, 349.23]),         # G7
        (18.9, 23.6, [110.00, 164.81, 196.00, 261.63]),         # Am7
        (23.6, 28.75, [130.81, 196.00, 246.94, 329.63]),        # Cmaj7
    ]
    for start, end, freqs in chords:
        s0 = int(start * SR)
        s1 = min(int(end * SR), N_SAMPLES)
        lt = np.arange(s1 - s0, dtype=np.float32) / SR
        dur = end - start
        att = np.clip(lt / 0.25, 0.0, 1.0)
        rel = np.clip((dur - lt) / 0.55, 0.0, 1.0)
        env = (att * rel) ** 1.2 * np.exp(-lt * 0.22)
        l_ch = np.zeros_like(lt)
        r_ch = np.zeros_like(lt)
        for i, f in enumerate(freqs):
            det = 1.0 + (0.0022 if i % 2 == 0 else -0.0022)
            # Rhodes-like bell harmonic
            wl = (
                np.sin(2 * np.pi * f * lt)
                + 0.22 * np.sin(2 * np.pi * 2 * f * lt) * np.exp(-lt * 1.4)
                + 0.08 * np.sin(2 * np.pi * 3 * f * lt) * np.exp(-lt * 3.0)
            )
            wr = (
                np.sin(2 * np.pi * f * det * lt)
                + 0.22 * np.sin(2 * np.pi * 2 * f * det * lt) * np.exp(-lt * 1.4)
                + 0.08 * np.sin(2 * np.pi * 3 * f * det * lt) * np.exp(-lt * 3.0)
            )
            l_ch += wl * (0.28 / len(freqs))
            r_ch += wr * (0.28 / len(freqs))
        bed[s0:s1, 0] += l_ch * env
        bed[s0:s1, 1] += r_ch * env

    # Subtle crisp bass pulse every 0.5s (120 BPM)
    for beat_t in np.arange(0.5, 27.5, 0.5):
        s0 = int(beat_t * SR)
        blen = int(0.14 * SR)
        if s0 + blen >= N_SAMPLES:
            break
        lt = np.arange(blen, dtype=np.float32) / SR
        freq = 105.0 * np.exp(-lt * 20.0) + 52.0
        phase = 2 * np.pi * np.cumsum(freq) / SR
        pulse = np.sin(phase) * np.exp(-lt * 18.0) * 0.08
        bed[s0:s0 + blen, 0] += pulse
        bed[s0:s0 + blen, 1] += pulse

    sos_lp = signal.butter(2, 2200, btype="lowpass", fs=SR, output="sos")
    bed = signal.sosfiltfilt(sos_lp, bed, axis=0).astype(np.float32)
    return bed


def add_stereo(buf: np.ndarray, t_sec: float, mono_sig: np.ndarray, gain: float = 1.0, pan: float = 0.0):
    s0 = int(round(t_sec * SR))
    if s0 >= N_SAMPLES or s0 + len(mono_sig) <= 0:
        return
    a = max(0, s0)
    b = min(N_SAMPLES, s0 + len(mono_sig))
    seg = mono_sig[(a - s0):(b - s0)].astype(np.float32) * gain
    gl = np.sqrt(0.5 * (1.0 - pan))
    gr = np.sqrt(0.5 * (1.0 + pan))
    buf[a:b, 0] += seg * gl
    buf[a:b, 1] += seg * gr


def make_whoosh(dur: float = 0.19, f_low: float = 280.0, f_high: float = 2400.0) -> np.ndarray:
    rng = np.random.default_rng(42)
    n = int(dur * SR)
    t = np.linspace(0, 1, n, dtype=np.float32)
    noise = rng.standard_normal(n).astype(np.float32)
    sos = signal.butter(2, [f_low, f_high], btype="bandpass", fs=SR, output="sos")
    filt = signal.sosfiltfilt(sos, noise).astype(np.float32)
    env = np.clip(np.sin(np.pi * t), 0.0, 1.0) ** 1.6
    return filt * env


def make_pop(freq: float = 520.0, dur: float = 0.08) -> np.ndarray:
    n = int(dur * SR)
    lt = np.arange(n, dtype=np.float32) / SR
    f = freq * (1.0 + 0.65 * np.exp(-lt * 45.0))
    phase = 2 * np.pi * np.cumsum(f) / SR
    return (np.sin(phase) * np.exp(-lt * 34.0)).astype(np.float32)


def make_slam(base_f: float = 135.0, dur: float = 0.24) -> np.ndarray:
    n = int(dur * SR)
    lt = np.arange(n, dtype=np.float32) / SR
    f = base_f * np.exp(-lt * 16.0) + 46.0
    phase = 2 * np.pi * np.cumsum(f) / SR
    rng = np.random.default_rng(7)
    click = rng.standard_normal(n).astype(np.float32) * np.exp(-lt * 70.0) * 0.22
    return (np.sin(phase) * np.exp(-lt * 12.0) + click).astype(np.float32)


def make_slice_tick(pitch_mult: float = 1.0) -> np.ndarray:
    dur = 0.055
    n = int(dur * SR)
    lt = np.arange(n, dtype=np.float32) / SR
    f = 1350.0 * pitch_mult
    sig = (np.sin(2 * np.pi * f * lt) + 0.4 * np.sin(2 * np.pi * f * 2.1 * lt)) * np.exp(-lt * 65.0)
    return sig.astype(np.float32)


def make_chime(freqs: list[float], dur: float = 0.45) -> np.ndarray:
    n = int(dur * SR)
    lt = np.arange(n, dtype=np.float32) / SR
    sig = np.zeros(n, dtype=np.float32)
    for f in freqs:
        sig += np.sin(2 * np.pi * f * lt) * np.exp(-lt * 6.5) / len(freqs)
    return sig


def synth_sfx() -> np.ndarray:
    sfx = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    # Scene 1: 10× hook
    add_stereo(sfx, 41 / FPS, make_pop(640.0), gain=0.18, pan=-0.15)
    add_stereo(sfx, 58 / FPS, make_pop(780.0), gain=0.20, pan=0.15)
    add_stereo(sfx, 287 / FPS, make_chime([523.25, 659.25], 0.30), gain=0.18, pan=0.0)
    # Transition 1->2
    add_stereo(sfx, 332 / FPS, make_whoosh(0.18, 300, 2600), gain=0.18, pan=-0.2)
    # Scene 2: Nope! + $100 pizza
    add_stereo(sfx, 356 / FPS, make_slam(150.0, 0.22), gain=0.26, pan=0.0)
    add_stereo(sfx, 460 / FPS, make_slam(105.0, 0.20), gain=0.20, pan=0.0)
    # Transition 2->3
    add_stereo(sfx, 590 / FPS, make_whoosh(0.20, 400, 3200), gain=0.20, pan=0.15)
    # Scene 3: 10 rapid slice ticks
    for i in range(10):
        t = (624 + i * 7.2) / FPS
        add_stereo(sfx, t, make_slice_tick(0.92 + i * 0.055), gain=0.14, pan=-0.4 + 0.088 * i)
    add_stereo(sfx, 808 / FPS, make_chime([783.99, 1046.50], 0.38), gain=0.20, pan=0.0)
    # Transition 3->4
    add_stereo(sfx, 849 / FPS, make_whoosh(0.17, 500, 3400), gain=0.16, pan=0.0)
    # Scene 4: same cheese / same box
    add_stereo(sfx, 911 / FPS, make_pop(540.0), gain=0.16, pan=-0.12)
    add_stereo(sfx, 1044 / FPS, make_slam(125.0, 0.18), gain=0.20, pan=0.0)
    # Transition 4->5
    add_stereo(sfx, 1130 / FPS, make_whoosh(0.18, 280, 2200), gain=0.18, pan=0.2)
    # Scene 5: Apple / Nvidia / single slice
    add_stereo(sfx, 1187 / FPS, make_pop(620.0), gain=0.16, pan=-0.2)
    add_stereo(sfx, 1219 / FPS, make_pop(700.0), gain=0.16, pan=0.2)
    add_stereo(sfx, 1373 / FPS, make_chime([659.25, 987.77], 0.30), gain=0.16, pan=0.0)
    # Transition 5->6
    add_stereo(sfx, 1413 / FPS, make_whoosh(0.16, 420, 2800), gain=0.18, pan=-0.15)
    # Scene 6: stock split slam
    add_stereo(sfx, 1474 / FPS, make_slam(130.0, 0.24), gain=0.26, pan=0.0)
    # Transition 6->7
    add_stereo(sfx, 1505 / FPS, make_whoosh(0.18, 260, 2100), gain=0.18, pan=0.0)
    # Scene 7: loop seal triad
    add_stereo(sfx, 1522 / FPS, make_pop(523.25), gain=0.16, pan=-0.18)
    add_stereo(sfx, 1596 / FPS, make_pop(659.25), gain=0.16, pan=0.18)
    add_stereo(sfx, 1686 / FPS, make_chime([523.25, 659.25, 783.99, 1046.50], 0.65), gain=0.22, pan=0.0)
    return sfx


def db_rms(x: np.ndarray) -> float:
    return float(20.0 * np.log10(np.sqrt(np.mean(x * x) + 1e-12)))


def main():
    OUT_PUBLIC.parent.mkdir(parents=True, exist_ok=True)
    OUT_VIDEO.parent.mkdir(parents=True, exist_ok=True)

    vo = load_vo()
    act = env_speech(vo)
    bed = synth_finance_bed()
    sfx = synth_sfx()

    # Sidechain duck music cleanly under speech (target V-M >= +14 dB)
    duck = (1.0 - 0.58 * act)[:, None]
    bed_ducked = bed * duck * 0.22

    # Master pre-norm levels
    vo_gain = 1.0
    sfx_gain = 0.55
    mix = vo * vo_gain + bed_ducked + sfx * sfx_gain

    # Gentle fade-out on final 0.25s tail
    tail_n = int(0.25 * SR)
    mix[-tail_n:] *= np.linspace(1.0, 0.0, tail_n, dtype=np.float32)[:, None]

    # Measure voice vs music separation during active speech
    mask = act > 0.5
    vm_sep = db_rms(vo[mask] * vo_gain) - db_rms(bed_ducked[mask])
    print(f"Voice-to-Music separation (active speech): {vm_sep:+.2f} dB")

    peak = float(np.max(np.abs(mix)))
    if peak > 0.95:
        mix *= 0.95 / peak
    sf.write(str(TMP_RAW), mix, SR, subtype="FLOAT")

    # 2-pass ffmpeg loudnorm to -13.5 LUFS, TP -1.0 dBTP
    pass1 = subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(TMP_RAW),
            "-af", "loudnorm=I=-13.5:TP=-1.0:LRA=9:print_format=json",
            "-f", "null", "-",
        ],
        capture_output=True, text=True, check=True,
    )
    m = re.search(r"\{[\s\S]*?\}", pass1.stderr)
    assert m, "Could not parse loudnorm JSON"
    stats = json.loads(m.group(0))

    af2 = (
        f"loudnorm=I=-13.5:TP=-1.0:LRA=9:linear=true:"
        f"measured_I={stats['input_i']}:"
        f"measured_TP={stats['input_tp']}:"
        f"measured_LRA={stats['input_lra']}:"
        f"measured_thresh={stats['input_thresh']}:"
        f"offset={stats['target_offset']}"
    )
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(TMP_RAW),
            "-af", af2, "-ar", str(SR), "-ac", "2",
            "-c:a", "libmp3lame", "-b:a", "192k",
            str(OUT_PUBLIC),
        ],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    OUT_VIDEO.write_bytes(OUT_PUBLIC.read_bytes())
    TMP_RAW.unlink(missing_ok=True)
    TMP_VO.unlink(missing_ok=True)

    # Verify loudness with ebur128
    eb = subprocess.run(
        [
            "ffmpeg", "-i", str(OUT_PUBLIC),
            "-af", "ebur128=peak=true", "-f", "null", "-",
        ],
        capture_output=True, text=True, check=True,
    )
    tail = "\n".join(eb.stderr.splitlines()[-12:])
    print(f"WROTE: {OUT_PUBLIC} & {OUT_VIDEO}\n{tail}")


if __name__ == "__main__":
    main()
