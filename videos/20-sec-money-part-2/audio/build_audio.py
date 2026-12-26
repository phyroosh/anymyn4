"""Synthesize warm lo-fi Rhodes bed + tactile foley SFX and master with voiceover to -13.5 LUFS."""
from pathlib import Path
import subprocess
import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfilt

ROOT = Path("/home/phyroosh/anymyn4")
VO_MP3 = ROOT / "videos/20-sec-money-part-2/audio/voiceover_gemini_original.mp3"
OUT_DIR_VID = ROOT / "videos/20-sec-money-part-2/audio"
OUT_DIR_PUB = ROOT / "public/audio/20-sec-money-part-2"
OUT_DIR_VID.mkdir(parents=True, exist_ok=True)
OUT_DIR_PUB.mkdir(parents=True, exist_ok=True)

SR = 44100
TOTAL_SEC = 32.80
N = int(SR * TOTAL_SEC)
FPS = 60.0

rng = np.random.default_rng(2026)

# 1. Decode voiceover to WAV 44.1kHz stereo
vo_wav = OUT_DIR_VID / "_vo_tmp.wav"
subprocess.run(
    ["ffmpeg", "-y", "-i", str(VO_MP3), "-ar", str(SR), "-ac", "2", str(vo_wav)],
    check=True,
    stdout=subprocess.DEVNULL,
    stderr=subprocess.DEVNULL,
)
vo, _ = sf.read(str(vo_wav), dtype="float64")
if vo.ndim == 1:
    vo = np.column_stack([vo, vo])
vo_padded = np.zeros((N, 2), dtype="float64")
copy_len = min(len(vo), N)
vo_padded[:copy_len] = vo[:copy_len]

# 2. Envelope follower for sidechain ducking voice-to-music >= +14 dB
vo_mono = np.abs(vo_padded.mean(axis=1))
win = int(SR * 0.045)
env = np.convolve(vo_mono, np.ones(win) / win, mode="same")
env_norm = np.clip(env / (np.percentile(env, 95) + 1e-9), 0.0, 1.0)
# Smooth attack/release duck factor: 1.0 during pauses, 0.22 during speech (~-13 dB duck)
duck = 1.0 - 0.78 * np.clip(env_norm * 2.2, 0.0, 1.0)

# 3. Synthesize warm lo-fi Rhodes / soft electric piano bed (Cmin7 -> Abmaj7 -> Fm7 -> G7sus4)
t = np.arange(N) / SR
music = np.zeros((N, 2), dtype="float64")

chords = [
    (0.0, 8.2, [130.81, 155.56, 196.00, 233.08, 293.99]),   # Cm9
    (8.2, 16.4, [103.83, 155.56, 196.00, 246.94, 311.13]),  # Abmaj7
    (16.4, 24.6, [87.31, 130.81, 174.61, 207.65, 261.63]),  # Fm7
    (24.6, 32.8, [98.00, 146.83, 196.00, 261.63, 293.99]),  # Gsus4
]

def rhodes_tone(freq, dur, vel=1.0):
    lt = np.arange(int(dur * SR)) / SR
    # Soft fundamental + gentle 2nd harmonic + tiny bell tine
    sig = (
        0.72 * np.sin(2 * np.pi * freq * lt) * np.exp(-lt * 0.45)
        + 0.22 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 1.1)
        + 0.06 * np.sin(2 * np.pi * freq * 3.0 * lt) * np.exp(-lt * 3.2)
    )
    attack = np.clip(lt / 0.045, 0.0, 1.0)
    release = np.clip((dur - lt) / 0.35, 0.0, 1.0)
    return sig * attack * release * vel

for start_s, end_s, freqs in chords:
    s_idx = int(start_s * SR)
    dur = end_s - start_s + 0.35
    for idx, f in enumerate(freqs):
        tone = rhodes_tone(f, dur, vel=0.18 if idx == 0 else 0.10)
        end_idx = min(N, s_idx + len(tone))
        seg = tone[: end_idx - s_idx]
        # Gentle stereo spread
        pan = 0.35 + 0.3 * (idx / max(1, len(freqs) - 1))
        music[s_idx:end_idx, 0] += seg * (1.0 - pan * 0.5)
        music[s_idx:end_idx, 1] += seg * (0.5 + pan * 0.5)

# Soft low-pass filter on music (~1.7 kHz) to keep vocal pocket wide open
sos_lp = butter(4, 1700.0, btype="low", fs=SR, output="sos")
music = sosfilt(sos_lp, music, axis=0)
# Subtle notch cut around 2.2 kHz for crystal-clear voiceover
sos_bs = butter(2, [1800.0, 2900.0], btype="bandstop", fs=SR, output="sos")
music = 0.85 * sosfilt(sos_bs, music, axis=0) + 0.15 * music

# Global fade-in and gentle fade-out at end
fade_in = np.clip(t / 0.55, 0.0, 1.0)[:, None]
fade_out = np.clip((TOTAL_SEC - t) / 1.4, 0.0, 1.0)[:, None]
music = music * fade_in * fade_out

# Scale music RMS way below voice (target Voice-to-Music >= +16 dB)
vo_rms = np.sqrt(np.mean(vo_padded[env_norm > 0.15] ** 2)) + 1e-9
mus_rms = np.sqrt(np.mean(music ** 2)) + 1e-9
music = music * (vo_rms / mus_rms) * (10 ** (-16.5 / 20.0))
music = music * duck[:, None]

# 4. Delicate tactile SFX aligned to scene transitions & peak slams
sfx = np.zeros((N, 2), dtype="float64")

def add_whoosh(frame_num, dur_s=0.22, gain=0.14):
    s_idx = int((frame_num / FPS) * SR)
    m = int(dur_s * SR)
    if s_idx + m > N:
        return
    noise = rng.normal(0, 1, m)
    sos_bp = butter(3, [350.0, 2100.0], btype="bandpass", fs=SR, output="sos")
    w = sosfilt(sos_bp, noise)
    lt = np.linspace(0, 1, m)
    win_w = np.sin(np.pi * lt) ** 1.6
    w = w * win_w * gain
    pan_l = np.linspace(0.85, 0.35, m)
    pan_r = np.linspace(0.35, 0.85, m)
    sfx[s_idx : s_idx + m, 0] += w * pan_l
    sfx[s_idx : s_idx + m, 1] += w * pan_r

def add_pop(frame_num, freq=165.0, gain=0.16):
    s_idx = int((frame_num / FPS) * SR)
    m = int(0.11 * SR)
    if s_idx + m > N:
        return
    lt = np.arange(m) / SR
    pitch = freq * np.exp(-lt * 18.0) + 52.0
    phase = 2 * np.pi * np.cumsum(pitch) / SR
    p = np.sin(phase) * np.exp(-lt * 26.0) * gain
    sfx[s_idx : s_idx + m, 0] += p
    sfx[s_idx : s_idx + m, 1] += p

def add_chime(frame_num, freq=659.25, gain=0.09):
    s_idx = int((frame_num / FPS) * SR)
    m = int(0.55 * SR)
    if s_idx + m > N:
        return
    lt = np.arange(m) / SR
    c = (
        np.sin(2 * np.pi * freq * lt) * np.exp(-lt * 5.2)
        + 0.35 * np.sin(2 * np.pi * freq * 1.5 * lt) * np.exp(-lt * 7.5)
    ) * gain
    attack = np.clip(lt / 0.008, 0.0, 1.0)
    c *= attack
    sfx[s_idx : s_idx + m, 0] += c * 0.9
    sfx[s_idx : s_idx + m, 1] += c * 1.0

# Scene transition whooshes inside breath pauses
for tf in [308, 422, 694, 996, 1196, 1468, 1712]:
    add_whoosh(tf, dur_s=0.20, gain=0.11)

# Subtle tactile pops on key word slams
for pf in [134, 257, 341, 534, 770, 965, 1061, 1117, 1166, 1535]:
    add_pop(pf, freq=175.0, gain=0.10)

# Warm chime on the "10 equal pieces", "SAME TOTAL", and final "SAME PIZZA" seal
add_chime(821, freq=523.25, gain=0.07)
add_chime(1166, freq=659.25, gain=0.07)
add_chime(1806, freq=783.99, gain=0.085)

# Mix stems
mix = vo_padded + music + sfx
raw_mix_wav = OUT_DIR_VID / "_mix_raw.wav"
sf.write(str(raw_mix_wav), np.clip(mix, -0.99, 0.99), SR)

# Telemetry check
v_rms_db = 20 * np.log10(np.sqrt(np.mean(vo_padded[env_norm > 0.15] ** 2)) + 1e-9)
m_rms_db = 20 * np.log10(np.sqrt(np.mean(music[env_norm > 0.15] ** 2)) + 1e-9)
s_rms_db = 20 * np.log10(np.sqrt(np.mean(sfx ** 2)) + 1e-9)
print(f"Pre-loudnorm stems -> Voice: {v_rms_db:.1f} dBFS | Music(ducked): {m_rms_db:.1f} dBFS | V-to-M: {v_rms_db - m_rms_db:+.1f} dB | SFX: {s_rms_db:.1f} dBFS")

# 5. Master to -13.5 LUFS, TP <= -1.0 dBTP via ffmpeg loudnorm (2-pass style safety)
out_mp3_vid = OUT_DIR_VID / "master_audio.mp3"
out_mp3_pub = OUT_DIR_PUB / "master_audio.mp3"

subprocess.run(
    [
        "ffmpeg", "-y", "-i", str(raw_mix_wav),
        "-af", "loudnorm=I=-13.5:TP=-1.0:LRA=9.0",
        "-ar", str(SR), "-ac", "2", "-b:a", "192k",
        str(out_mp3_vid),
    ],
    check=True,
    stdout=subprocess.DEVNULL,
    stderr=subprocess.DEVNULL,
)
subprocess.run(["cp", str(out_mp3_vid), str(out_mp3_pub)], check=True)

# Clean temp files
vo_wav.unlink(missing_ok=True)
raw_mix_wav.unlink(missing_ok=True)

print("OK: Mastered audio written to:")
print("  ", out_mp3_vid)
print("  ", out_mp3_pub)
