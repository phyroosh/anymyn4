#!/usr/bin/env python3
"""
build_episode_audio.py — Shared Studio Audio Builder for ANYMYN4
================================================================
Replaces copy-pasted per-episode `build_*_audio.py` scripts with one clean,
deterministic mastering pipeline:
  1. Reads lossless `voiceover_gemini_raw.wav` first (no double-MP3 encode!),
     falling back cleanly to `voiceover_gemini_original.mp3`.
  2. Trims excessive trailing dead air (> 0.65s -> crisp 0.35s tail).
  3. Generates a niche-tuned warm harmonic bed (ducked under speech via
     `audio_mixer.smart_mix_stems` — NEVER ducks the voiceover!).
  4. Places scene-locked SFX from `public/audio/sfx/` (via `sfx_library.py`
     when present) or clean stereo-safe transient accents (sub-hits, airy
     whooshes, warm glass chimes) on a separate SFX stem.
  5. Masters to `-13.5 LUFS` (+/-0.5), true peak <= `-0.5 dBTP`, writes both
     `videos/<slug>/audio/master_audio.mp3` and `public/audio/<slug>/master_audio.mp3`,
     and prints a structured QA summary.

Usage:
    python3 scripts/build_episode_audio.py --slug money-management-part-27
    python3 scripts/build_episode_audio.py --slug 20-sec-space-part-5 --niche science --json
"""

from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path
from typing import Any

import numpy as np
import soundfile as sf
from scipy import signal

SCRIPT_DIR = Path(__file__).resolve().parent
DEFAULT_ROOT = SCRIPT_DIR.parent
sys.path.insert(0, str(SCRIPT_DIR))

import audio_mixer  # noqa: E402

try:
    import sfx_library  # type: ignore  # noqa: E402
except Exception:
    sfx_library = None  # type: ignore

SR = 48000
FPS_DEFAULT = 60

# Subtle harmonic chord palettes keyed by channel niche (Hz)
NICHE_CHORDS: dict[str, list[list[float]]] = {
    "finance": [
        [130.81, 164.81, 196.00, 246.94],  # Cmaj7
        [110.00, 164.81, 196.00, 261.63],  # Am7
        [174.61, 220.00, 261.63, 329.63],  # Fmaj7
        [146.83, 220.00, 261.63, 349.23],  # Dm7
    ],
    "business": [
        [146.83, 174.61, 220.00, 261.63],  # Dm7
        [116.54, 174.61, 220.00, 293.66],  # Bbmaj7
        [130.81, 196.00, 246.94, 329.63],  # Cmaj7
        [110.00, 164.81, 196.00, 246.94],  # Am9
    ],
    "self_improvement": [
        [164.81, 196.00, 246.94, 293.66],  # Em7
        [130.81, 164.81, 196.00, 246.94],  # Cmaj7
        [146.83, 185.00, 220.00, 277.18],  # D6/9
        [123.47, 146.83, 185.00, 246.94],  # Bm7
    ],
    "tech": [
        [110.00, 164.81, 196.00, 246.94],  # Am9
        [146.83, 174.61, 220.00, 261.63],  # Dm7
        [123.47, 146.83, 196.00, 220.00],  # Bm7
        [130.81, 196.00, 246.94, 293.66],  # Cmaj9
    ],
    "science": [
        [110.00, 164.81, 220.00, 261.63],  # Am(add9)
        [87.31, 130.81, 174.61, 220.00],   # Fmaj7
        [130.81, 196.00, 261.63, 329.63],  # Cmaj7
        [98.00, 146.83, 196.00, 246.94],   # Gmaj7
    ],
}


def slug_to_camel(slug: str) -> str:
    parts = re.split(r"[-_]+", slug.strip())
    if not parts:
        return ""
    return parts[0].lower() + "".join(p.capitalize() for p in parts[1:])


def infer_niche(root: Path, slug: str, explicit_niche: str | None) -> str:
    if explicit_niche and explicit_niche in NICHE_CHORDS:
        return explicit_niche
    s = slug.lower()
    if any(k in s for k in ("money", "finance", "roth", "tax", "401k", "fico")):
        return "finance"
    if any(k in s for k in ("business", "brand", "pricing", "costco", "airline")):
        return "business"
    if any(k in s for k in ("tech", "ai-", "privacy", "phone", "vpn")):
        return "tech"
    if any(k in s for k in ("space", "physics", "scale", "planet", "light")):
        return "science"
    meta_path = root / "videos" / slug / "youtube_metadata.json"
    if meta_path.exists():
        try:
            meta = json.loads(meta_path.read_text(encoding="utf-8"))
            ch_key = str(meta.get("channelKey") or "").lower()
            reg_path = root / "studio" / "config" / "channels_registry.json"
            if reg_path.exists():
                reg = json.loads(reg_path.read_text(encoding="utf-8"))
                for ch in reg.get("channels", []):
                    if ch.get("id") == ch_key and ch.get("niche") in NICHE_CHORDS:
                        return str(ch["niche"])
        except Exception:
            pass
    return "self_improvement"


def load_voiceover(vo_path: Path, sr: int = SR, trim_tail: bool = True) -> tuple[np.ndarray, float, float]:
    """Decode VO cleanly to 48kHz stereo float32 and optionally trim runaway trailing silence."""
    with tempfile.TemporaryDirectory(prefix="anymyn_vo_") as td:
        wav_tmp = Path(td) / "vo.wav"
        subprocess.run(
            ["ffmpeg", "-y", "-i", str(vo_path), "-ar", str(sr), "-ac", "2", "-c:a", "pcm_f32le", str(wav_tmp)],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        data, _ = sf.read(str(wav_tmp), dtype="float32")
    if data.ndim == 1:
        data = np.stack([data, data], axis=1)
    raw_dur = len(data) / float(sr)

    if trim_tail and len(data) > sr:
        mono = np.max(np.abs(data), axis=1)
        win = int(0.05 * sr)
        rms = np.sqrt(np.convolve(mono * mono, np.ones(win, dtype=np.float32) / win, mode="same") + 1e-12)
        active = np.where(rms > 0.008)[0]
        if active.size > 0:
            last_active = int(active[-1])
            silence_tail_sec = (len(data) - last_active) / float(sr)
            if silence_tail_sec > 0.65:
                keep_end = min(len(data), last_active + int(0.35 * sr))
                data = data[:keep_end]

    trimmed_dur = len(data) / float(sr)
    return data.astype(np.float32), round(raw_dur, 3), round(trimmed_dur, 3)


def synth_warm_bed(n_samples: int, niche: str, sr: int = SR) -> np.ndarray:
    """Create a subtle, warm, non-fatiguing harmonic pad tuned to the channel niche."""
    chords = NICHE_CHORDS.get(niche, NICHE_CHORDS["finance"])
    bed = np.zeros((n_samples, 2), dtype=np.float32)
    chord_sec = 5.5
    n_chords = max(1, int(np.ceil((n_samples / float(sr)) / chord_sec)))
    for ci in range(n_chords):
        start_s = ci * chord_sec
        end_s = min(n_samples / float(sr), start_s + chord_sec)
        s0, s1 = int(start_s * sr), min(n_samples, int(end_s * sr))
        if s1 <= s0:
            continue
        freqs = chords[ci % len(chords)]
        lt = np.arange(s1 - s0, dtype=np.float32) / float(sr)
        seg_dur = max(0.2, end_s - start_s)
        env = (np.clip(lt / 0.45, 0.0, 1.0) * np.clip((seg_dur - lt) / 0.55, 0.0, 1.0)) ** 1.3
        l_ch = np.zeros_like(lt)
        r_ch = np.zeros_like(lt)
        for i, f in enumerate(freqs):
            det = 1.0 + (0.0022 if i % 2 == 0 else -0.0022)
            harm_l = np.sin(2 * np.pi * f * lt) + 0.12 * np.sin(2 * np.pi * 2 * f * lt) * np.exp(-lt * 0.55)
            harm_r = np.sin(2 * np.pi * f * det * lt) + 0.12 * np.sin(2 * np.pi * 2 * f * det * lt) * np.exp(-lt * 0.55)
            gain = 0.24 / len(freqs)
            l_ch += harm_l * gain
            r_ch += harm_r * gain
        bed[s0:s1, 0] += l_ch * env
        bed[s0:s1, 1] += r_ch * env

    bed = signal.sosfiltfilt(
        signal.butter(2, 1250, btype="lowpass", fs=sr, output="sos"),
        bed,
        axis=0,
    ).astype(np.float32)
    fade_out = min(n_samples // 4, int(0.75 * sr))
    if fade_out > 0:
        bed[-fade_out:] *= np.linspace(1.0, 0.0, fade_out, dtype=np.float32)[:, None]
    fade_in = min(n_samples // 8, int(0.18 * sr))
    if fade_in > 0:
        bed[:fade_in] *= np.linspace(0.0, 1.0, fade_in, dtype=np.float32)[:, None]
    return bed


def _fb_whoosh(sr: int = SR, dur: float = 0.22, high: bool = False) -> np.ndarray:
    rng = np.random.default_rng(101 if not high else 202)
    n = int(dur * sr)
    lo, hi = (560, 2600) if high else (240, 1450)
    sos = signal.butter(3, [lo, hi], btype="bandpass", fs=sr, output="sos")
    noise = signal.sosfiltfilt(sos, rng.standard_normal(n).astype(np.float32))
    env = np.clip(np.sin(np.linspace(0.0, np.pi, n, dtype=np.float32)), 0.0, 1.0) ** 1.7
    return (noise * env).astype(np.float32)


def _fb_sub_hit(sr: int = SR, dur: float = 0.32) -> np.ndarray:
    lt = np.arange(int(dur * sr), dtype=np.float32) / float(sr)
    return (np.sin(2 * np.pi * np.cumsum(125.0 * np.exp(-lt * 14.0) + 44.0) / sr) * np.exp(-lt * 8.5)).astype(np.float32)


def _fb_chime(sr: int = SR, freq: float = 659.25, dur: float = 0.45) -> np.ndarray:
    lt = np.arange(int(dur * sr), dtype=np.float32) / float(sr)
    return ((np.sin(2 * np.pi * freq * lt) * 0.6 + np.sin(2 * np.pi * freq * 1.5 * lt) * 0.25) * np.exp(-lt * 5.8)).astype(np.float32)


def _place_mono_stereo(buf: np.ndarray, t_sec: float, w: np.ndarray, gain: float = 0.22, pan: float = 0.0, sr: int = SR) -> None:
    s0 = int(round(t_sec * sr))
    if s0 < 0 or s0 >= len(buf):
        return
    n = min(len(w), len(buf) - s0)
    gl = gain * np.sqrt(0.5 * (1.0 - pan))
    gr = gain * np.sqrt(0.5 * (1.0 + pan))
    buf[s0:s0 + n, 0] += w[:n] * gl
    buf[s0:s0 + n, 1] += w[:n] * gr


def extract_cues_from_project(root: Path, slug: str, fps: int = FPS_DEFAULT, cues_json: Path | None = None) -> list[dict[str, Any]]:
    """Read optional explicit cues JSON, scene_timing.json, or src/<camel>/constants.ts."""
    if cues_json and cues_json.exists():
        raw = json.loads(cues_json.read_text(encoding="utf-8"))
        if isinstance(raw, list):
            return raw

    timing_path = root / "videos" / slug / "audio" / "scene_timing.json"
    cues: list[dict[str, Any]] = []
    if timing_path.exists():
        try:
            tdata = json.loads(timing_path.read_text(encoding="utf-8"))
            scenes = tdata.get("scenes") if isinstance(tdata, dict) else tdata
            if isinstance(scenes, list):
                for idx, sc in enumerate(scenes):
                    start_s = sc.get("startSec")
                    if start_s is None and sc.get("startFrame") is not None:
                        start_s = float(sc["startFrame"]) / float(fps)
                    if start_s is not None and idx > 0:
                        cues.append({
                            "timeSec": float(start_s),
                            "kind": "transition",
                            "transition": str(sc.get("transitionOut") or sc.get("transition") or "whip_pan_left"),
                        })
        except Exception:
            pass

    if not cues:
        camel = slug_to_camel(slug)
        const_path = root / "src" / camel / "constants.ts"
        if const_path.exists():
            txt = const_path.read_text(encoding="utf-8")
            starts = [int(m.group(1)) for m in re.finditer(r"\bstartFrame\s*:\s*(\d+)", txt)]
            for fr in sorted(set(starts)):
                if fr > 10:
                    cues.append({"timeSec": fr / float(fps), "kind": "transition", "transition": "whip_pan_left"})
    return cues


def build_sfx_stem(n_samples: int, cues: list[dict[str, Any]], sr: int = SR) -> tuple[np.ndarray, str]:
    """Place studio WAV SFX via sfx_library if present, else clean procedural transients."""
    sfx = np.zeros((n_samples, 2), dtype=np.float32)
    sfx_dir_ok = bool(sfx_library is not None and getattr(sfx_library, "SFX_DIR", Path("/nonexistent")).is_dir())
    used_mode = "sfx_library_wav" if sfx_dir_ok else "clean_procedural_stem"

    # Subtle opening chime right at hook frame
    if sfx_dir_ok:
        try:
            sfx_library.place_sfx(sfx, "glass_fifth", 0.06, sr=sr, gain_db=-19.0)
        except Exception:
            _place_mono_stereo(sfx, 0.06, _fb_chime(sr, 587.33, 0.42), gain=0.12, sr=sr)
    else:
        _place_mono_stereo(sfx, 0.06, _fb_chime(sr, 587.33, 0.42), gain=0.12, sr=sr)

    for idx, cue in enumerate(cues):
        t = float(cue.get("timeSec", 0.0))
        kind = str(cue.get("kind") or "transition")
        if sfx_dir_ok:
            try:
                if kind == "transition":
                    sfx_library.place_transition_sfx(sfx, str(cue.get("transition") or "whip_pan_left"), t, sr=sr, gain_db=-14.0)
                elif kind == "impact":
                    sfx_library.place_sfx(sfx, "sub_hit", t, sr=sr, gain_db=-15.0)
                else:
                    sfx_library.place_sfx(sfx, str(cue.get("sfx") or "pop"), t, sr=sr, gain_db=-19.0)
                continue
            except Exception:
                pass
        if kind == "transition":
            _place_mono_stereo(sfx, max(0.0, t - 0.05), _fb_whoosh(sr, 0.22, high=(idx % 2 == 1)), gain=0.18, pan=(-0.18 if idx % 2 else 0.18), sr=sr)
        elif kind == "impact":
            _place_mono_stereo(sfx, t, _fb_sub_hit(sr, 0.30), gain=0.22, sr=sr)
        else:
            _place_mono_stereo(sfx, t, _fb_chime(sr, 784.0, 0.28), gain=0.10, sr=sr)

    return sfx, used_mode


def build_episode_audio(
    root: Path,
    slug: str,
    *,
    niche: str | None = None,
    cues_path: Path | None = None,
    fps: int = FPS_DEFAULT,
    tail_pad_sec: float = 0.40,
    no_trim: bool = False,
) -> dict[str, Any]:
    audio_dir = root / "videos" / slug / "audio"
    raw_wav = audio_dir / "voiceover_gemini_raw.wav"
    orig_mp3 = audio_dir / "voiceover_gemini_original.mp3"
    vo_path = raw_wav if raw_wav.exists() else orig_mp3
    if not vo_path.exists():
        raise FileNotFoundError(f"No voiceover found for '{slug}'. Expected {raw_wav} or {orig_mp3}.")

    resolved_niche = infer_niche(root, slug, niche)
    vo, raw_dur, trimmed_dur = load_voiceover(vo_path, sr=SR, trim_tail=not no_trim)
    total_samples = len(vo) + int(round(tail_pad_sec * SR))
    vo_padded = np.zeros((total_samples, 2), dtype=np.float32)
    vo_padded[:len(vo)] = vo

    music = synth_warm_bed(total_samples, resolved_niche, sr=SR)
    cues = extract_cues_from_project(root, slug, fps=fps, cues_json=cues_path)
    sfx, sfx_mode = build_sfx_stem(total_samples, cues, sr=SR)

    out_video = audio_dir / "master_audio.mp3"
    out_public = root / "public" / "audio" / slug / "master_audio.mp3"
    out_video.parent.mkdir(parents=True, exist_ok=True)
    out_public.parent.mkdir(parents=True, exist_ok=True)

    _, telemetry = audio_mixer.smart_mix_stems(
        voice=np.mean(vo_padded, axis=1),
        music=music,
        sfx=sfx,
        sr=SR,
        target_lufs=-13.5,
        true_peak_dbfs=-0.5,
        output_mp3_path=str(out_video),
    )
    shutil.copy2(out_video, out_public)

    mix_info = telemetry.get("mix", {})
    return {
        "success": True,
        "slug": slug,
        "niche": resolved_niche,
        "voiceSource": str(vo_path.relative_to(root)),
        "usedLosslessWav": vo_path == raw_wav,
        "sfxMode": sfx_mode,
        "cueCount": len(cues),
        "rawVoiceDurationSec": raw_dur,
        "trimmedVoiceDurationSec": trimmed_dur,
        "masterDurationSec": round(total_samples / float(SR), 3),
        "outputs": [str(out_video.relative_to(root)), str(out_public.relative_to(root))],
        "measuredLufs": mix_info.get("measured_lufs"),
        "finalPeakDbfs": mix_info.get("final_peak_dbfs"),
        "voiceToMusicRatioDb": round(float(mix_info.get("voice_to_music_ratio_db") or 0.0), 2),
        "voiceToSfxRatioDb": round(float(mix_info.get("voice_to_sfx_ratio_db") or 0.0), 2),
        "loudnessPass": bool(mix_info.get("loudness_pass")),
        "speechIntelligibilityPass": bool(mix_info.get("speech_intelligibility_pass")),
    }


def main() -> int:
    parser = argparse.ArgumentParser(description="Build mastered -13.5 LUFS episode audio via shared audio_mixer pipeline.")
    parser.add_argument("--slug", required=True, help="Episode slug under videos/<slug>/")
    parser.add_argument("--root", default=str(DEFAULT_ROOT), help="Repository root path")
    parser.add_argument("--niche", choices=list(NICHE_CHORDS.keys()), help="Override channel niche chord palette")
    parser.add_argument("--cues", help="Optional JSON file of SFX cues ([{timeSec, kind, transition/sfx}])")
    parser.add_argument("--fps", type=int, default=FPS_DEFAULT, help="Project FPS (default: 60)")
    parser.add_argument("--tail-pad", type=float, default=0.40, help="Tail padding after speech in seconds (default: 0.40)")
    parser.add_argument("--no-trim", action="store_true", help="Disable trailing silence trimming")
    parser.add_argument("--json", action="store_true", help="Emit JSON summary")
    args = parser.parse_args()

    res = build_episode_audio(
        root=Path(args.root).resolve(),
        slug=args.slug,
        niche=args.niche,
        cues_path=Path(args.cues).resolve() if args.cues else None,
        fps=args.fps,
        tail_pad_sec=args.tail_pad,
        no_trim=args.no_trim,
    )
    if args.json:
        print(json.dumps(res, indent=2))
    else:
        print(
            f"[Audio Master] {res['slug']} | source={'RAW_WAV' if res['usedLosslessWav'] else 'MP3'} "
            f"| niche={res['niche']} | sfx={res['sfxMode']} ({res['cueCount']} cues) "
            f"| dur={res['masterDurationSec']}s (vo {res['rawVoiceDurationSec']}s->{res['trimmedVoiceDurationSec']}s) "
            f"| LUFS={res['measuredLufs']} | peak={res['finalPeakDbfs']:.2f} dBFS "
            f"| V/M={res['voiceToMusicRatioDb']} dB | pass={res['loudnessPass']}"
        )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
