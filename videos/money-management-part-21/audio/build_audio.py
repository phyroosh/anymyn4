"""Build mastered -13.5 LUFS stereo audio for Money Management Part 21."""

import json
import subprocess
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy import signal

SR = 44100
TARGET_DURATION = 60.00
N_SAMPLES = int(SR * TARGET_DURATION)

ROOT = Path("/home/phyroosh/anymyn4")
VO_MP3 = ROOT / "videos/money-management-part-21/audio/voiceover_gemini_original.mp3"
OUT_DIR_VID = ROOT / "videos/money-management-part-21/audio"
OUT_DIR_PUB = ROOT / "public/audio/money-management-part-21"
OUT_DIR_PUB.mkdir(parents=True, exist_ok=True)
OUT_DIR_VID.mkdir(parents=True, exist_ok=True)


def load_voiceover_stereo() -> np.ndarray:
    tmp_wav = OUT_DIR_VID / "_vo_tmp.wav"
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(VO_MP3),
            "-ar", str(SR), "-ac", "2", "-sample_fmt", "s16",
            str(tmp_wav),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    data, _ = sf.read(str(tmp_wav), dtype="float64")
    tmp_wav.unlink(missing_ok=True)
    out = np.zeros((N_SAMPLES, 2), dtype="float64")
    copy_len = min(len(data), N_SAMPLES)
    out[:copy_len] = data[:copy_len]
    return out


def make_rhodes_pad_bed() -> np.ndarray:
    """Warm, subtle lo-fi Rhodes/pad chord bed with vocal pocket carved around 2.2 kHz."""
    t = np.arange(N_SAMPLES) / SR
    bed = np.zeros((N_SAMPLES, 2), dtype="float64")

    # Warm Fmaj9 -> Dm9 -> Bbmaj7 -> C9 loop (4s per chord = 16s cycle)
    chords = [
        [174.61, 220.00, 261.63, 329.63, 392.00],  # Fmaj9
        [146.83, 220.00, 261.63, 329.63, 349.23],  # Dm9
        [116.54, 174.61, 220.00, 293.66, 349.23],  # Bbmaj7
        [130.81, 196.00, 233.08, 293.66, 329.63],  # C9
    ]
    chord_dur = 4.0
    n_chords = int(np.ceil(TARGET_DURATION / chord_dur))

    for i in range(n_chords):
        start_s = i * chord_dur
        start_idx = int(start_s * SR)
        end_idx = min(N_SAMPLES, int((start_s + chord_dur + 0.5) * SR))
        if start_idx >= N_SAMPLES:
            break
        seg_len = end_idx - start_idx
        lt = np.arange(seg_len) / SR

        # Gentle Rhodes swell envelope
        env = np.minimum(1.0, lt / 0.35) * np.exp(-lt / 3.8)
        fade_out = np.clip((seg_len - np.arange(seg_len)) / (0.45 * SR), 0.0, 1.0)
        env *= fade_out

        chord_l = np.zeros(seg_len)
        chord_r = np.zeros(seg_len)
        freqs = chords[i % len(chords)]
        for k, f in enumerate(freqs):
            detune = 0.0018 * (k - 2)
            # Fundamental + soft 2nd harmonic
            tone_l = 0.72 * np.sin(2 * np.pi * f * (1 - detune) * lt) + 0.14 * np.sin(4 * np.pi * f * lt) * np.exp(-lt / 1.5)
            tone_r = 0.72 * np.sin(2 * np.pi * f * (1 + detune) * lt) + 0.14 * np.sin(4 * np.pi * f * lt) * np.exp(-lt / 1.5)
            pan = 0.35 + 0.3 * (k / max(1, len(freqs) - 1))
            chord_l += tone_l * (1.0 - pan * 0.4)
            chord_r += tone_r * (0.6 + pan * 0.4)

        gain = 0.055
        bed[start_idx:end_idx, 0] += chord_l * env * gain
        bed[start_idx:end_idx, 1] += chord_r * env * gain

    # Soft low-pass filter to keep bed cozy and out of speech clarity
    sos_lp = signal.butter(4, 1550.0, btype="lowpass", fs=SR, output="sos")
    bed[:, 0] = signal.sosfiltfilt(sos_lp, bed[:, 0])
    bed[:, 1] = signal.sosfiltfilt(sos_lp, bed[:, 1])

    # Gentle high-pass to prevent sub mud
    sos_hp = signal.butter(2, 85.0, btype="highpass", fs=SR, output="sos")
    bed[:, 0] = signal.sosfiltfilt(sos_hp, bed[:, 0])
    bed[:, 1] = signal.sosfiltfilt(sos_hp, bed[:, 1])

    # Carve vocal pocket at 2.2 kHz (-4.5 dB peaking EQ)
    b, a = signal.iirpeak(2200.0, Q=1.4, fs=SR)
    for ch in range(2):
        pocket = signal.lfilter(b, a, bed[:, ch])
        bed[:, ch] -= 0.42 * pocket

    # Master fade in/out for bed
    fi = int(0.4 * SR)
    fo = int(1.6 * SR)
    bed[:fi] *= np.linspace(0, 1, fi)[:, None]
    bed[-fo:] *= np.linspace(1, 0, fo)[:, None]

    return bed


def add_stereo(buf: np.ndarray, sig: np.ndarray, time_s: float, gain: float, pan: float = 0.0) -> None:
    idx = int(time_s * SR)
    if idx < 0 or idx >= N_SAMPLES:
        return
    end = min(N_SAMPLES, idx + len(sig))
    seg = sig[: end - idx] * gain
    gl = np.sqrt(0.5 * (1.0 - pan))
    gr = np.sqrt(0.5 * (1.0 + pan))
    buf[idx:end, 0] += seg * gl
    buf[idx:end, 1] += seg * gr


def synth_click(freq: float = 1400.0, dur: float = 0.045) -> np.ndarray:
    t = np.arange(int(SR * dur)) / SR
    return np.sin(2 * np.pi * freq * t) * np.exp(-t * 95.0)


def synth_thock(freq: float = 160.0, dur: float = 0.14) -> np.ndarray:
    t = np.arange(int(SR * dur)) / SR
    pitch = freq * (1.0 + 1.2 * np.exp(-t * 35.0))
    phase = 2 * np.pi * np.cumsum(pitch) / SR
    return np.sin(phase) * np.exp(-t * 28.0)


def synth_whoosh(dur: float = 0.24, seed: int = 1) -> np.ndarray:
    rng = np.random.default_rng(seed)
    n = int(SR * dur)
    noise = rng.standard_normal(n)
    t = np.linspace(0, 1, n)
    env = np.sin(np.pi * t) ** 1.8
    sos = signal.butter(3, [320.0, 2600.0], btype="bandpass", fs=SR, output="sos")
    return signal.sosfiltfilt(sos, noise) * env


def synth_chime(freqs=(523.25, 659.25, 783.99), dur: float = 0.85) -> np.ndarray:
    t = np.arange(int(SR * dur)) / SR
    out = np.zeros_like(t)
    for k, f in enumerate(freqs):
        delay = np.maximum(0.0, t - k * 0.045)
        mask = t >= k * 0.045
        out[mask] += np.sin(2 * np.pi * f * delay[mask]) * np.exp(-delay[mask] * 4.2) * (0.55 / len(freqs))
    return out


def synth_sub_hit(freq: float = 68.0, dur: float = 0.36) -> np.ndarray:
    t = np.arange(int(SR * dur)) / SR
    pitch = freq * (1.0 + 1.4 * np.exp(-t * 18.0))
    phase = 2 * np.pi * np.cumsum(pitch) / SR
    return np.sin(phase) * np.exp(-t * 9.5)


def make_sfx_track() -> np.ndarray:
    sfx = np.zeros((N_SAMPLES, 2), dtype="float64")

    # Scene transitions (aligned cleanly inside Whisper breath pauses)
    transitions = [
        (5.90, "whoosh", 0.16, 1),
        (12.22, "whoosh", 0.15, 2),
        (15.68, "chime", 0.13, 3),
        (20.28, "thock", 0.19, 4),
        (26.68, "whoosh", 0.16, 5),
        (30.38, "whoosh", 0.15, 6),
        (38.24, "thock", 0.18, 7),
        (44.90, "whoosh", 0.15, 8),
        (49.02, "whoosh", 0.15, 9),
        (54.34, "sub_hit", 0.18, 10),
    ]
    for ts, kind, g, seed in transitions:
        if kind == "whoosh":
            add_stereo(sfx, synth_whoosh(0.22, seed), ts, g, pan=(-0.2 if seed % 2 else 0.2))
        elif kind == "thock":
            add_stereo(sfx, synth_thock(145.0, 0.14), ts, g)
        elif kind == "chime":
            add_stereo(sfx, synth_chime((587.33, 880.0, 1174.66), 0.7), ts, g)
        elif kind == "sub_hit":
            add_stereo(sfx, synth_sub_hit(66.0, 0.38), ts, g)

    # Micro foley accents on key spoken hits
    add_stereo(sfx, synth_click(1650.0, 0.04), 0.76, 0.22)    # "tap"
    add_stereo(sfx, synth_sub_hit(74.0, 0.28), 3.88, 0.16)    # "26 grand"
    add_stereo(sfx, synth_click(1500.0, 0.04), 10.04, 0.18)   # "Quick tap"
    add_stereo(sfx, synth_chime((784.0, 1046.5), 0.45), 13.40, 0.11)  # "spark"
    add_stereo(sfx, synth_thock(130.0, 0.16), 17.48, 0.18)    # "box lands"
    add_stereo(sfx, synth_thock(120.0, 0.16), 31.70, 0.18)    # "waiting box"
    add_stereo(sfx, synth_click(1250.0, 0.035), 37.20, 0.16)  # "72"
    add_stereo(sfx, synth_click(1450.0, 0.035), 37.55, 0.14)  # "hours"
    add_stereo(sfx, synth_chime((523.25, 659.25, 783.99, 1046.5), 0.9), 43.70, 0.13)  # "laugh"
    add_stereo(sfx, synth_click(1900.0, 0.04), 47.66, 0.15)   # "$150"
    add_stereo(sfx, synth_chime((523.25, 659.25, 783.99, 1046.5), 1.1), 52.86, 0.18)  # "$26,000"
    add_stereo(sfx, synth_chime((392.0, 523.25, 659.25, 783.99), 1.6), 57.50, 0.16)   # finale "26 grand stays yours"

    return sfx


def compute_duck_envelope(vo: np.ndarray) -> np.ndarray:
    """Smooth sidechain ducking envelope: 0.22 during speech, 0.55 during pauses."""
    mono = np.mean(np.abs(vo), axis=1)
    win = int(0.08 * SR)
    rms = np.sqrt(np.convolve(mono ** 2, np.ones(win) / win, mode="same") + 1e-12)
    is_speech = np.clip((rms - 0.012) / 0.035, 0.0, 1.0)
    # Smooth envelope with ~180ms kernel
    smooth_win = int(0.18 * SR)
    smooth = np.convolve(is_speech, np.hanning(smooth_win) / np.sum(np.hanning(smooth_win)), mode="same")
    # Duck music down to ~0.18 under speech, gently rise to ~0.46 in pauses
    duck = 0.46 - 0.28 * np.clip(smooth, 0.0, 1.0)
    return duck[:, None]


def main() -> None:
    vo = load_voiceover_stereo()
    bed = make_rhodes_pad_bed()
    sfx = make_sfx_track()

    duck = compute_duck_envelope(vo)
    bed_ducked = bed * duck

    # Measure Voice-to-Music and Voice-to-SFX ratios during active speech
    vo_rms = np.sqrt(np.mean(vo ** 2) + 1e-12)
    bed_rms = np.sqrt(np.mean(bed_ducked ** 2) + 1e-12)
    sfx_rms = np.sqrt(np.mean(sfx ** 2) + 1e-12)
    v2m_db = 20 * np.log10(vo_rms / bed_rms)
    v2s_db = 20 * np.log10(vo_rms / sfx_rms)

    mix = vo + bed_ducked + sfx
    # Soft pre-limit headroom
    peak = np.max(np.abs(mix))
    if peak > 0.96:
        mix = mix * (0.96 / peak)

    raw_wav = OUT_DIR_VID / "master_audio_raw.wav"
    sf.write(str(raw_wav), mix, SR, subtype="PCM_16")

    out_mp3_vid = OUT_DIR_VID / "master_audio.mp3"
    out_mp3_pub = OUT_DIR_PUB / "master_audio.mp3"

    # Two-pass ffmpeg loudnorm targeting -13.5 LUFS, TP <= -1.0 dBTP
    pass1 = subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(raw_wav),
            "-af", "loudnorm=I=-13.5:TP=-1.0:LRA=11:print_format=json",
            "-f", "null", "-",
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    stderr = pass1.stderr
    j_start = stderr.rfind("{")
    j_end = stderr.rfind("}") + 1
    stats = json.loads(stderr[j_start:j_end])

    af = (
        f"loudnorm=I=-13.5:TP=-1.0:LRA=11:"
        f"measured_I={stats['input_i']}:measured_TP={stats['input_tp']}:"
        f"measured_LRA={stats['input_lra']}:measured_thresh={stats['input_thresh']}:"
        f"offset={stats['target_offset']}:linear=true:print_format=summary"
    )
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(raw_wav),
            "-af", af,
            "-ar", str(SR), "-ac", "2", "-c:a", "libmp3lame", "-b:a", "192k",
            str(out_mp3_vid),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    out_mp3_pub.write_bytes(out_mp3_vid.read_bytes())
    raw_wav.unlink(missing_ok=True)

    # Verify with ebur128
    verify = subprocess.run(
        [
            "ffmpeg", "-nostats", "-i", str(out_mp3_vid),
            "-af", "ebur128=peak=true", "-f", "null", "-",
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    summary_lines = [ln.strip() for ln in verify.stderr.splitlines() if any(k in ln for k in ("I:", "LRA:", "Peak:"))]
    print(f"=== AUDIO MASTER COMPLETE ===")
    print(f"Voice-to-Music SNR: +{v2m_db:.1f} dB (target >= +14 dB)")
    print(f"Voice-to-SFX SNR:   +{v2s_db:.1f} dB (target >= +10 dB)")
    print(f"Saved: {out_mp3_vid}")
    print(f"Saved: {out_mp3_pub}")
    print("EBU R128:")
    for ln in summary_lines[-6:]:
        print(" ", ln)


if __name__ == "__main__":
    main()
