#!/usr/bin/env python3
"""
generate_gemini_tts.py
======================
Automated voiceover synthesis using Google Gemini 3.8 Flash TTS
(default speaker: `en-us-mako`, style: `Intense dramatic`, locale: `en-US`).

Reads the clean narration script for an episode (`videos/<slug>/voiceover/elevenlabs_script.txt`
or explicit `--script` / `--text`), synthesizes broadcast WAV via Gemini v1beta
`generateContent`, converts to high-bitrate MP3 (`voiceover_gemini_original.mp3`),
verifies streams via `ffprobe`, writes `voiceover_metadata.json` with an
idempotent SHA-256 fingerprint, and syncs series status if registered.
"""

from __future__ import annotations

import argparse
import base64
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import urllib.error
import urllib.request
import wave
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

DEFAULT_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_MODEL = "gemini-3.8-flash-tts"
DEFAULT_VOICE = "en-us-koda"
DEFAULT_VOICE_NAME = "Koda — Direct and helpful, Medium-low pitch"
DEFAULT_STYLE = (
    "Speak in an energetic, sharp, and conversational creator style—like a smart creator "
    "talking directly to the viewer, not a slow commercial. Keep a fast, crisp, continuous "
    "pace (~1.2x brisk Shorts speed) with almost zero pause between sentences. Roll straight "
    "through periods and commas so the energy stays high, clear, and snappy for a short-form video."
)
DEFAULT_TARGET_WPM = 205.0
DEFAULT_MAX_ATEMPO = 1.22
DEFAULT_MAX_PAUSE_SEC = 0.28
DEFAULT_KEEP_PAUSE_SEC = 0.18
DEFAULT_LANGUAGE = "en-US"
GEMINI_API_BASE = "https://generativelanguage.googleapis.com/v1beta/models"


def load_env_file(env_path: Path) -> dict[str, str]:
    """Parse key=value pairs from .env without mutating process secrets in logs."""
    parsed: dict[str, str] = {}
    if not env_path.exists():
        return parsed
    for raw_line in env_path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        parsed[k.strip()] = v.strip().strip('"').strip("'")
    return parsed


def resolve_api_keys(root: Path, explicit_key: str | None = None) -> list[tuple[str, str]]:
    """Resolve ordered unique Gemini API keys as (label, secret) pairs.

    Checks:
      1. --api-key explicit override (if provided)
      2. GEMINI_API_KEY, GEMINI_API_KEY_2, GEMINI_API_KEY_3, ... (env then .env)
      3. Comma-separated GEMINI_API_KEYS (env then .env)
    Never logs or exposes secret values.
    """
    if explicit_key and explicit_key.strip():
        return [("explicit", explicit_key.strip())]

    env_vars = load_env_file(root / ".env")
    merged: dict[str, str] = dict(env_vars)
    for k, v in os.environ.items():
        if k == "GEMINI_API_KEYS" or k == "GEMINI_API_KEY" or re.fullmatch(r"GEMINI_API_KEY_\d+", k):
            if v and v.strip():
                merged[k] = v.strip()

    candidates: list[tuple[str, str]] = []
    seen: set[str] = set()

    def _add(label: str, raw_val: str) -> None:
        val = (raw_val or "").strip()
        if not val or val == "your_gemini_api_key_here" or val in seen:
            return
        seen.add(val)
        candidates.append((label, val))

    if "GEMINI_API_KEY" in merged:
        _add("GEMINI_API_KEY", merged["GEMINI_API_KEY"])

    numbered = sorted(
        (int(k.rsplit("_", 1)[1]), k)
        for k in merged
        if re.fullmatch(r"GEMINI_API_KEY_\d+", k)
    )
    for _, name in numbered:
        _add(name, merged[name])

    if merged.get("GEMINI_API_KEYS"):
        for idx, item in enumerate(merged["GEMINI_API_KEYS"].split(","), start=1):
            _add(f"GEMINI_API_KEYS[{idx}]", item)

    if not candidates:
        raise RuntimeError(
            "GEMINI_API_KEY is not configured. Set GEMINI_API_KEY (and optional GEMINI_API_KEY_2) in .env or environment."
        )
    return candidates


def resolve_api_key(root: Path, explicit_key: str | None = None) -> str:
    """Backwards-compatible helper returning the primary Gemini API key."""
    return resolve_api_keys(root, explicit_key)[0][1]


def _is_key_failover_http_error(status_code: int, err_text: str) -> bool:
    """True when an HTTP error warrants switching to the next configured API key."""
    if status_code in (429, 401, 403):
        return True
    lower = (err_text or "").lower()
    if status_code == 400 and any(
        tok in lower for tok in ("api_key", "api key", "invalid key", "quota", "resource_exhausted")
    ):
        return True
    return any(tok in lower for tok in ("resource_exhausted", "quota exceeded", "rate limit"))


def load_tts_defaults(
    root: Path,
    slug: str | None = None,
    channel_key: str | None = None,
    voice_preset: str | None = None,
    db_path: str | None = None,
) -> dict[str, Any]:
    """Load Gemini TTS defaults from localization.json, voicePresets, or SQLite channel config."""
    defaults: dict[str, Any] = {
        "model": DEFAULT_MODEL,
        "voice": DEFAULT_VOICE,
        "voiceName": DEFAULT_VOICE_NAME,
        "style": DEFAULT_STYLE,
        "languageCode": DEFAULT_LANGUAGE,
        "temperature": None,
        "voicePreset": None,
        "channelKey": channel_key,
    }
    loc_path = root / "studio" / "config" / "localization.json"
    cfg: dict[str, Any] = {}
    if loc_path.exists():
        try:
            cfg = json.loads(loc_path.read_text(encoding="utf-8"))
            active_id = cfg.get("activeProfile") or cfg.get("defaultProfile") or "usa"
            profile = cfg.get("profiles", {}).get(active_id, {})
            g_cfg = profile.get("geminiTts", {})
            if g_cfg.get("modelId"):
                defaults["model"] = str(g_cfg["modelId"])
            if g_cfg.get("voiceId"):
                defaults["voice"] = str(g_cfg["voiceId"])
            if g_cfg.get("voiceName"):
                defaults["voiceName"] = str(g_cfg["voiceName"])
            if g_cfg.get("style"):
                defaults["style"] = str(g_cfg["style"])
            if g_cfg.get("languageCode"):
                defaults["languageCode"] = str(g_cfg["languageCode"])
            if g_cfg.get("temperature") is not None:
                defaults["temperature"] = float(g_cfg["temperature"])
        except Exception as exc:
            print(f"[generate_gemini_tts] Warning: failed to read localization.json ({exc})", file=sys.stderr)
            cfg = {}

    # Check channel settings in SQLite when --channel or --slug is known
    db_file = Path(db_path) if db_path else root / "studio" / "control-center" / "data" / "anymyn_studio.db"
    if db_file.exists():
        try:
            import sqlite3

            with sqlite3.connect(str(db_file)) as conn:
                conn.row_factory = sqlite3.Row
                resolved_channel = channel_key
                if not resolved_channel and slug:
                    row = conn.execute(
                        "SELECT channel_key FROM project_meta WHERE slug = ?", (slug,)
                    ).fetchone()
                    if row and row["channel_key"]:
                        resolved_channel = row["channel_key"]
                    else:
                        ep = conn.execute(
                            "SELECT s.channel_key FROM series_episodes se JOIN series s ON s.id = se.series_id WHERE se.project_slug = ?",
                            (slug,),
                        ).fetchone()
                        if ep and ep["channel_key"]:
                            resolved_channel = ep["channel_key"]
                if resolved_channel:
                    ch = conn.execute(
                        "SELECT * FROM channels WHERE id = ?", (resolved_channel,)
                    ).fetchone()
                    if ch:
                        defaults["channelKey"] = resolved_channel
                        if ch["tts_model"]:
                            defaults["model"] = str(ch["tts_model"])
                        if ch["tts_voice_id"]:
                            defaults["voice"] = str(ch["tts_voice_id"])
                        if ch["tts_voice_name"]:
                            defaults["voiceName"] = str(ch["tts_voice_name"])
                        if ch["tts_style"] is not None:
                            defaults["style"] = str(ch["tts_style"])
                        if ch["tts_language"]:
                            defaults["languageCode"] = str(ch["tts_language"])
                        if ch["tts_temperature"] is not None:
                            defaults["temperature"] = float(ch["tts_temperature"])
                        if ch["voice_preset_id"]:
                            defaults["voicePreset"] = str(ch["voice_preset_id"])
        except Exception:
            pass

    # Explicit --voice-preset overrides channel defaults
    if voice_preset:
        presets = cfg.get("voicePresets", {})
        preset = presets.get(voice_preset)
        if not preset:
            raise ValueError(
                f"Voice preset '{voice_preset}' not found in localization.json. "
                f"Available: {', '.join(sorted(presets.keys())) or 'none'}"
            )
        defaults["voicePreset"] = voice_preset
        if preset.get("modelId"):
            defaults["model"] = str(preset["modelId"])
        if preset.get("voiceId"):
            defaults["voice"] = str(preset["voiceId"])
        if preset.get("voiceName"):
            defaults["voiceName"] = str(preset["voiceName"])
        if preset.get("style") is not None:
            defaults["style"] = str(preset["style"])
        if preset.get("languageCode"):
            defaults["languageCode"] = str(preset["languageCode"])
        defaults["temperature"] = (
            float(preset["temperature"]) if preset.get("temperature") is not None else None
        )

    return defaults


def resolve_script_text(root: Path, slug: str | None, script_path: str | None, text: str | None) -> tuple[str, str]:
    """Return (clean_narration_text, source_description)."""
    if text and text.strip():
        return text.strip(), "cli:--text"
    if script_path:
        p = Path(script_path)
        p = p if p.is_absolute() else root / p
        if not p.exists():
            raise FileNotFoundError(f"Script file not found: {p}")
        return p.read_text(encoding="utf-8").strip(), str(p)
    if not slug:
        raise ValueError("Provide --slug, --script, or --text.")
    candidates = [
        root / "videos" / slug / "voiceover" / "narration_script.txt",
        root / "videos" / slug / "voiceover" / "elevenlabs_script.txt",
        root / "videos" / slug / "script" / "script.md",
    ]
    for cand in candidates:
        if cand.exists() and cand.read_text(encoding="utf-8").strip():
            return cand.read_text(encoding="utf-8").strip(), str(cand.relative_to(root))
    raise FileNotFoundError(
        f"No voiceover script found for '{slug}'. Checked: "
        + ", ".join(str(c.relative_to(root)) for c in candidates)
    )


def compute_fingerprint(
    text: str,
    model: str,
    voice: str,
    style: str,
    language_code: str,
    temperature: float | None = None,
    target_wpm: float | None = None,
) -> str:
    """Compute deterministic SHA-256 hash of script + TTS configuration."""
    norm = re.sub(r"\r\n", "\n", text.strip())
    temp_str = "" if temperature is None else f"{float(temperature):.3f}"
    wpm_str = "" if target_wpm is None else f"{float(target_wpm):.1f}"
    payload = "::".join([norm, model, voice, style, language_code, temp_str, wpm_str])
    return hashlib.sha256(payload.encode("utf-8")).hexdigest()


def tighten_dead_pauses_wav(
    in_wav: Path,
    out_wav: Path,
    *,
    noise_db: float = -38.0,
    min_silence_sec: float = DEFAULT_MAX_PAUSE_SEC,
    keep_pause_sec: float = DEFAULT_KEEP_PAUSE_SEC,
    lead_cap_sec: float = 0.04,
    tail_cap_sec: float = 0.12,
    crossfade_ms: float = 10.0,
) -> float:
    """Shorten bloated dead pauses cleanly using silencedetect + sample-accurate PCM slicing.

    Preserves soft consonants and natural micro-breaths without robotic chopping.
    Returns total seconds removed.
    """
    proc = subprocess.run(
        [
            "ffmpeg", "-hide_banner", "-i", str(in_wav),
            "-af", f"silencedetect=noise={noise_db:.0f}dB:d={min_silence_sec:.2f}",
            "-f", "null", "-",
        ],
        capture_output=True,
        text=True,
    )
    stderr = proc.stderr or ""
    sil_ranges: list[tuple[float, float]] = []
    cur_start: float | None = None
    for line in stderr.splitlines():
        m_s = re.search(r"silence_start:\s*([0-9.]+)", line)
        if m_s:
            cur_start = float(m_s.group(1))
            continue
        m_e = re.search(r"silence_end:\s*([0-9.]+)", line)
        if m_e and cur_start is not None:
            sil_ranges.append((cur_start, float(m_e.group(1))))
            cur_start = None

    with wave.open(str(in_wav), "rb") as wf:
        params = wf.getparams()
        nchannels, sampwidth, framerate, nframes = (
            params.nchannels, params.sampwidth, params.framerate, wf.getnframes()
        )
        raw = wf.readframes(nframes)

    total_sec = nframes / float(framerate)
    if cur_start is not None and total_sec > cur_start:
        sil_ranges.append((cur_start, total_sec))

    if not sil_ranges or sampwidth != 2:
        if in_wav != out_wav:
            shutil.copy2(in_wav, out_wav)
        return 0.0

    import array
    samples = array.array("h")
    samples.frombytes(raw)
    frame_size = nchannels
    keep_segments: list[tuple[int, int]] = []
    cursor_f = 0
    removed_f = 0

    for s_sec, e_sec in sil_ranges:
        s_f = max(0, min(nframes, int(round(s_sec * framerate))))
        e_f = max(s_f, min(nframes, int(round(e_sec * framerate))))
        dur = (e_f - s_f) / float(framerate)
        is_lead = s_f <= int(0.02 * framerate)
        is_tail = e_f >= nframes - int(0.02 * framerate)

        if is_lead:
            keep_after = min(e_f - s_f, int(round(lead_cap_sec * framerate)))
            if e_f - keep_after > cursor_f:
                removed_f += (e_f - keep_after) - cursor_f
                cursor_f = e_f - keep_after
        elif is_tail:
            keep_head = min(e_f - s_f, int(round(tail_cap_sec * framerate)))
            end_f = min(nframes, s_f + keep_head)
            if end_f > cursor_f:
                keep_segments.append((cursor_f, end_f))
            removed_f += max(0, nframes - end_f)
            cursor_f = nframes
        elif dur > keep_pause_sec + 0.04:
            half_keep = int(round((keep_pause_sec * 0.5) * framerate))
            seg_end = min(e_f, s_f + half_keep)
            next_start = max(seg_end, e_f - half_keep)
            if seg_end > cursor_f:
                keep_segments.append((cursor_f, seg_end))
            removed_f += max(0, next_start - seg_end)
            cursor_f = next_start

    if cursor_f < nframes:
        keep_segments.append((cursor_f, nframes))

    if removed_f <= int(0.05 * framerate) or not keep_segments:
        if in_wav != out_wav:
            shutil.copy2(in_wav, out_wav)
        return 0.0

    # Stitch segments with a gentle short linear fade at splice boundaries to avoid clicks
    fade_f = max(4, min(int(round((crossfade_ms / 1000.0) * framerate)), int(0.02 * framerate)))
    out_buf = array.array("h")
    for idx, (a, b) in enumerate(keep_segments):
        chunk = array.array("h", samples[a * frame_size : b * frame_size])
        seg_frames = b - a
        local_fade = min(fade_f, seg_frames // 4)
        if local_fade > 0:
            if idx > 0:
                for i in range(local_fade):
                    g = i / float(local_fade)
                    for ch in range(frame_size):
                        pos = i * frame_size + ch
                        chunk[pos] = int(chunk[pos] * g)
            if idx < len(keep_segments) - 1:
                for i in range(local_fade):
                    g = 1.0 - (i / float(local_fade))
                    for ch in range(frame_size):
                        pos = (seg_frames - local_fade + i) * frame_size + ch
                        chunk[pos] = int(chunk[pos] * g)
        out_buf.extend(chunk)

    out_wav.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(out_wav), "wb") as wf:
        wf.setnchannels(nchannels)
        wf.setsampwidth(sampwidth)
        wf.setframerate(framerate)
        wf.writeframes(out_buf.tobytes())

    return round(removed_f / float(framerate), 3)


def apply_atempo_wav(in_wav: Path, out_wav: Path, tempo: float) -> None:
    """Pitch-preserving time-stretch via ffmpeg atempo (clamped to valid 0.5-2.0 range)."""
    t = max(0.5, min(2.0, float(tempo)))
    with wave.open(str(in_wav), "rb") as wf:
        sr = wf.getframerate()
        ch = wf.getnchannels()
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(in_wav),
            "-af", f"atempo={t:.4f}",
            "-ar", str(sr), "-ac", str(ch), "-sample_fmt", "s16",
            str(out_wav),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )


def probe_audio_stream(audio_path: Path) -> dict[str, Any]:
    """Inspect audio file integrity with ffprobe."""
    raw = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_format",
            "-show_streams",
            "-of",
            "json",
            str(audio_path),
        ],
        text=True,
    )
    data = json.loads(raw)
    stream = next((s for s in data.get("streams", []) if s.get("codec_type") == "audio"), None)
    if not stream:
        raise RuntimeError(f"No audio stream detected in {audio_path}")
    duration = float(data.get("format", {}).get("duration") or stream.get("duration") or 0.0)
    if duration <= 0.5:
        raise RuntimeError(f"Generated audio duration too short ({duration:.2f}s)")
    return {
        "codec": str(stream.get("codec_name", "unknown")),
        "sampleRate": int(stream.get("sample_rate", 0)),
        "channels": int(stream.get("channels", 1)),
        "duration": round(duration, 3),
        "sizeBytes": audio_path.stat().st_size,
    }


def synthesize_gemini_tts(
    api_key: str,
    text: str,
    model: str,
    voice: str,
    style: str,
    language_code: str,
    temperature: float | None = None,
    timeout_sec: int = 180,
) -> tuple[bytes, str]:
    """Call Gemini v1beta generateContent with AUDIO modality and SpeechMetadata."""
    url = f"{GEMINI_API_BASE}/{model}:generateContent"
    part: dict[str, Any] = {"text": text}
    if style.strip():
        part["speechMetadata"] = {"style": style.strip()}

    generation_config: dict[str, Any] = {
        "responseModalities": ["AUDIO"],
        "speechConfig": {
            "languageCode": language_code,
            "voiceConfig": {
                "prebuiltVoiceConfig": {
                    "voiceName": voice,
                }
            },
        },
    }
    if temperature is not None:
        generation_config["temperature"] = float(temperature)

    payload = {
        "contents": [{"role": "user", "parts": [part]}],
        "generationConfig": generation_config,
    }

    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "x-goog-api-key": api_key,
            "Content-Type": "application/json",
        },
        method="POST",
    )

    try:
        with urllib.request.urlopen(req, timeout=timeout_sec) as resp:
            body = json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        err_text = exc.read().decode("utf-8", errors="replace")
        err = RuntimeError(f"Gemini TTS HTTP {exc.code}: {err_text[:500]}")
        setattr(err, "http_status", exc.code)
        setattr(err, "http_body", err_text[:500])
        raise err from exc

    candidates = body.get("candidates") or []
    if not candidates:
        raise RuntimeError(f"Gemini TTS returned no candidates: {json.dumps(body)[:400]}")

    parts = candidates[0].get("content", {}).get("parts") or []
    audio_chunks: list[bytes] = []
    mime_type = "audio/wav"
    for p in parts:
        inline = p.get("inlineData")
        if inline and inline.get("data"):
            mime_type = inline.get("mimeType") or mime_type
            audio_chunks.append(base64.b64decode(inline["data"]))

    if not audio_chunks:
        raise RuntimeError("Gemini TTS response contained no inlineData audio payload.")
    return b"".join(audio_chunks), mime_type


def split_narration_chunks(text: str, max_chars: int = 1800) -> list[str]:
    """Split long-form narration into paragraph/sentence chunks <= max_chars."""
    clean = re.sub(r"\r\n", "\n", text.strip())
    if len(clean) <= max_chars:
        return [clean]

    paragraphs = [p.strip() for p in re.split(r"\n\s*\n+", clean) if p.strip()]
    chunks: list[str] = []
    current = ""

    def flush_current() -> None:
        nonlocal current
        if current.strip():
            chunks.append(current.strip())
            current = ""

    for para in paragraphs:
        if len(para) <= max_chars:
            candidate = f"{current}\n\n{para}" if current else para
            if len(candidate) <= max_chars:
                current = candidate
            else:
                flush_current()
                current = para
            continue

        # Split oversized paragraph at sentence boundaries
        flush_current()
        sentences = [s.strip() for s in re.split(r"(?<=[.!?])\s+", para) if s.strip()]
        for sent in sentences:
            if len(sent) > max_chars:
                # Word-level wrap fallback for ultra-long run-on sentences
                words = sent.split()
                for w in words:
                    cand = f"{current} {w}".strip() if current else w
                    if len(cand) <= max_chars:
                        current = cand
                    else:
                        flush_current()
                        current = w
            else:
                cand = f"{current} {sent}".strip() if current else sent
                if len(cand) <= max_chars:
                    current = cand
                else:
                    flush_current()
                    current = sent
        flush_current()

    flush_current()
    return chunks or [clean]


def write_audio_bytes_as_wav(audio_bytes: bytes, mime_type: str, out_wav: Path) -> None:
    """Persist Gemini TTS audio payload safely as a real RIFF PCM WAV file."""
    out_wav.parent.mkdir(parents=True, exist_ok=True)
    mt = (mime_type or "").lower()
    if audio_bytes[:4] == b"RIFF" and audio_bytes[8:12] == b"WAVE":
        out_wav.write_bytes(audio_bytes)
        return
    if "l16" in mt or "pcm" in mt:
        rate_match = re.search(r"rate=(\d+)", mt)
        sample_rate = int(rate_match.group(1)) if rate_match else 24000
        with wave.open(str(out_wav), "wb") as wf:
            wf.setnchannels(1)
            wf.setsampwidth(2)
            wf.setframerate(sample_rate)
            wf.writeframes(audio_bytes)
        return
    # Non-WAV compressed stream (mp3/ogg/etc.) — transcode cleanly via ffmpeg
    suffix = ".mp3" if ("mpeg" in mt or "mp3" in mt) else (".ogg" if "ogg" in mt else ".bin")
    with tempfile.NamedTemporaryFile(suffix=suffix, delete=False) as tmp:
        tmp_path = Path(tmp.name)
        tmp.write(audio_bytes)
    try:
        subprocess.run(
            ["ffmpeg", "-y", "-i", str(tmp_path), "-ar", "24000", "-ac", "1", "-sample_fmt", "s16", str(out_wav)],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
    finally:
        tmp_path.unlink(missing_ok=True)


def concatenate_wav_chunks(wav_paths: list[Path], out_wav: Path, pause_ms: int = 160) -> None:
    """Concatenate PCM WAV chunks with brief natural silence padding via ffmpeg/wave."""
    if len(wav_paths) == 1:
        shutil.copy2(wav_paths[0], out_wav)
        return

    with wave.open(str(wav_paths[0]), "rb") as w0:
        params = w0.getparams()
        nchannels, sampwidth, framerate = params.nchannels, params.sampwidth, params.framerate

    silence_frames = int(framerate * (pause_ms / 1000.0))
    silence_bytes = b"\x00" * (silence_frames * nchannels * sampwidth)

    out_wav.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(out_wav), "wb") as out_f:
        out_f.setnchannels(nchannels)
        out_f.setsampwidth(sampwidth)
        out_f.setframerate(framerate)
        for idx, p in enumerate(wav_paths):
            with wave.open(str(p), "rb") as wi:
                if (
                    wi.getnchannels() == nchannels
                    and wi.getsampwidth() == sampwidth
                    and wi.getframerate() == framerate
                ):
                    out_f.writeframes(wi.readframes(wi.getnframes()))
                else:
                    # Normalize mismatched chunk format cleanly via ffmpeg
                    norm_wav = p.with_name(p.stem + "_norm.wav")
                    subprocess.run(
                        [
                            "ffmpeg", "-y", "-i", str(p),
                            "-ar", str(framerate), "-ac", str(nchannels),
                            "-sample_fmt", "s16", str(norm_wav),
                        ],
                        check=True,
                        stdout=subprocess.DEVNULL,
                        stderr=subprocess.DEVNULL,
                    )
                    with wave.open(str(norm_wav), "rb") as wn:
                        out_f.writeframes(wn.readframes(wn.getnframes()))
            if idx < len(wav_paths) - 1 and silence_bytes:
                out_f.writeframes(silence_bytes)


def convert_wav_to_mp3(wav_path: Path, mp3_path: Path, sample_rate: int = 44100) -> None:
    """Convert raw Gemini WAV into stereo 44.1 kHz 192 kbps MP3."""
    mp3_path.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-i",
            str(wav_path),
            "-ar",
            str(sample_rate),
            "-ac",
            "2",
            "-c:a",
            "libmp3lame",
            "-b:a",
            "192k",
            str(mp3_path),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )


def update_series_status_if_registered(root: Path, slug: str, voice: str, model: str, db_path: str | None) -> None:
    """Update series_episodes status to voiceover_generated if slug belongs to a series."""
    db_file = Path(db_path) if db_path else root / "studio" / "control-center" / "data" / "anymyn_studio.db"
    if not db_file.exists():
        return
    env = os.environ.copy()
    env["ANYMYN_ROOT_DIR"] = str(root)
    env["ANYMYN_DB_PATH"] = str(db_file.resolve())

    check_code = (
        "const { DatabaseSync } = require('node:sqlite');"
        "const db = new DatabaseSync(process.env.ANYMYN_DB_PATH, { readOnly: true });"
        "const row = db.prepare('SELECT id FROM series_episodes WHERE project_slug = ?').get(process.argv[1]);"
        "process.exit(row ? 0 : 1);"
    )
    chk = subprocess.run(["node", "-e", check_code, slug], env=env, capture_output=True)
    if chk.returncode != 0:
        return

    series_cli = root / "studio" / "control-center" / "series_cli.js"
    if series_cli.exists():
        subprocess.run(
            [
                "node",
                str(series_cli),
                "update-episode",
                "--episode",
                slug,
                "--status",
                "voiceover_generated",
            ],
            env=env,
            capture_output=True,
            text=True,
            check=False,
        )


def generate_for_project(args: argparse.Namespace) -> dict[str, Any]:
    root = Path(args.root).resolve()
    defaults = load_tts_defaults(
        root,
        slug=args.slug,
        channel_key=args.channel,
        voice_preset=args.voice_preset,
        db_path=args.db_path,
    )
    model = args.model or defaults["model"]
    voice = args.voice or defaults["voice"]
    voice_name = defaults["voiceName"] if voice == defaults["voice"] else voice
    style = args.style if args.style is not None else defaults["style"]
    language_code = args.language or defaults["languageCode"]
    temperature = args.temperature if args.temperature is not None else defaults.get("temperature")

    is_longform = getattr(args, "format", "short") == "longform"
    no_tighten = bool(getattr(args, "no_tighten", False)) or is_longform
    target_wpm = None if is_longform else float(getattr(args, "target_wpm", DEFAULT_TARGET_WPM) or DEFAULT_TARGET_WPM)
    max_atempo = float(getattr(args, "max_atempo", DEFAULT_MAX_ATEMPO) or DEFAULT_MAX_ATEMPO)

    script_text, script_source = resolve_script_text(root, args.slug, args.script, args.text)
    fingerprint = compute_fingerprint(script_text, model, voice, style, language_code, temperature, target_wpm)

    if args.out:
        out_mp3 = Path(args.out)
        out_mp3 = out_mp3 if out_mp3.is_absolute() else root / out_mp3
        out_wav = out_mp3.with_name(out_mp3.stem + "_raw.wav")
        meta_path = out_mp3.parent / "voiceover_metadata.json"
    elif args.slug:
        audio_dir = root / "videos" / args.slug / "audio"
        audio_dir.mkdir(parents=True, exist_ok=True)
        out_mp3 = audio_dir / "voiceover_gemini_original.mp3"
        out_wav = audio_dir / "voiceover_gemini_raw.wav"
        meta_path = audio_dir / "voiceover_metadata.json"
    else:
        raise ValueError("Provide --slug or --out to specify output path.")

    # Idempotent cache check unless --force is passed
    if not args.force and out_mp3.exists() and meta_path.exists():
        try:
            existing_meta = json.loads(meta_path.read_text(encoding="utf-8"))
            if existing_meta.get("scriptFingerprint") == fingerprint and existing_meta.get("status") == "ready":
                qc = probe_audio_stream(out_mp3)
                return {
                    "success": True,
                    "cached": True,
                    "audioPath": str(out_mp3),
                    "wavPath": str(out_wav) if out_wav.exists() else None,
                    "qc": qc,
                    "metadata": existing_meta,
                }
        except Exception:
            pass

    # Archive existing original audio before overwriting
    if out_mp3.exists():
        archive_dir = out_mp3.parent / "archive"
        archive_dir.mkdir(parents=True, exist_ok=True)
        ts = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
        shutil.copy2(out_mp3, archive_dir / f"{out_mp3.stem}_{ts}{out_mp3.suffix}")

    api_keys = resolve_api_keys(root, args.api_key)
    key_idx = 0
    used_key_label = api_keys[0][0]

    def _synthesize_with_failover(chunk_text: str) -> tuple[bytes, str]:
        nonlocal key_idx, used_key_label
        last_err: Exception | None = None
        for offset in range(len(api_keys)):
            idx = (key_idx + offset) % len(api_keys)
            label, key_val = api_keys[idx]
            try:
                res = synthesize_gemini_tts(
                    api_key=key_val,
                    text=chunk_text,
                    model=model,
                    voice=voice,
                    style=style,
                    language_code=language_code,
                    temperature=temperature,
                )
                key_idx = idx
                used_key_label = label
                if offset > 0:
                    print(f"[Gemini TTS] Switched to {label} successfully.", file=sys.stderr)
                return res
            except RuntimeError as exc:
                last_err = exc
                status = getattr(exc, "http_status", None)
                body = getattr(exc, "http_body", str(exc))
                if status is not None and _is_key_failover_http_error(int(status), body) and offset + 1 < len(api_keys):
                    next_label = api_keys[(idx + 1) % len(api_keys)][0]
                    print(
                        f"[Gemini TTS] {label} returned HTTP {status} (quota/key issue); failing over to {next_label}...",
                        file=sys.stderr,
                    )
                    continue
                raise
        raise last_err or RuntimeError("All configured Gemini API keys failed.")

    chunk_chars = max(400, int(getattr(args, "chunk_chars", 1800) or 1800))
    chunks = split_narration_chunks(script_text, max_chars=chunk_chars)

    out_wav.parent.mkdir(parents=True, exist_ok=True)

    def _render_once(temp_override: float | None) -> tuple[str, dict[str, Any]]:
        nonlocal temperature
        saved_temp = temperature
        if temp_override is not None:
            temperature = temp_override
        try:
            if len(chunks) == 1:
                audio_bytes, cur_mime = _synthesize_with_failover(chunks[0])
                write_audio_bytes_as_wav(audio_bytes, cur_mime, out_wav)
            else:
                cur_mime = "audio/wav"
                with tempfile.TemporaryDirectory(prefix="anymyn_tts_") as tmpdir:
                    chunk_wavs: list[Path] = []
                    for idx, chunk_text in enumerate(chunks, start=1):
                        chunk_bytes, chunk_mime = _synthesize_with_failover(chunk_text)
                        cur_mime = chunk_mime
                        c_path = Path(tmpdir) / f"chunk_{idx:03d}.wav"
                        write_audio_bytes_as_wav(chunk_bytes, chunk_mime, c_path)
                        chunk_wavs.append(c_path)
                    concatenate_wav_chunks(chunk_wavs, out_wav, pause_ms=160)
            convert_wav_to_mp3(out_wav, out_mp3)
            return cur_mime, probe_audio_stream(out_mp3)
        finally:
            temperature = saved_temp

    word_count = len(script_text.split())
    mime_type, qc = _render_once(None)
    raw_duration = float(qc["duration"])
    raw_wpm = (word_count / max(0.1, raw_duration)) * 60.0
    wpm = raw_wpm

    # WPM sanity check & single retry for runaway sluggish/rushed takes (only on >=30 words)
    low_wpm = 140.0 if is_longform else 155.0
    high_wpm = 225.0 if is_longform else 245.0
    ideal_wpm = 175.0 if is_longform else (target_wpm or DEFAULT_TARGET_WPM)
    if word_count >= 30 and (wpm < low_wpm or wpm > high_wpm):
        retry_temp = 0.8 if temperature is None or temperature > 0.8 else temperature
        print(
            f"[Gemini TTS WARN] Abnormal pacing detected ({wpm:.1f} WPM, {qc['duration']:.2f}s for {word_count} words); retrying once with temp={retry_temp}...",
            file=sys.stderr,
        )
        with tempfile.TemporaryDirectory(prefix="anymyn_tts_bak_") as bak_dir:
            bak_wav = Path(bak_dir) / "first.wav"
            bak_mp3 = Path(bak_dir) / "first.mp3"
            shutil.copy2(out_wav, bak_wav)
            shutil.copy2(out_mp3, bak_mp3)
            try:
                retry_mime, retry_qc = _render_once(retry_temp)
                retry_wpm = (word_count / max(0.1, retry_qc["duration"])) * 60.0
                if abs(retry_wpm - ideal_wpm) < abs(wpm - ideal_wpm):
                    mime_type, qc, wpm = retry_mime, retry_qc, retry_wpm
                    raw_duration = float(qc["duration"])
                    raw_wpm = wpm
                    print(f"[Gemini TTS] Retry improved pacing to {wpm:.1f} WPM ({qc['duration']:.2f}s).", file=sys.stderr)
                else:
                    shutil.copy2(bak_wav, out_wav)
                    shutil.copy2(bak_mp3, out_mp3)
                    print(f"[Gemini TTS WARN] Retry pacing ({retry_wpm:.1f} WPM) was not closer to {ideal_wpm:.0f} WPM; restored first output ({wpm:.1f} WPM).", file=sys.stderr)
            except Exception as retry_exc:
                shutil.copy2(bak_wav, out_wav)
                shutil.copy2(bak_mp3, out_mp3)
                print(f"[Gemini TTS WARN] Retry failed ({retry_exc}); restored first output ({wpm:.1f} WPM).", file=sys.stderr)

    # Natural Shorts Pacing Polish:
    #   1) Shorten bloated dead pauses (> 0.22s -> crisp 0.13s breath) without clipping words
    #   2) Apply gentle pitch-preserving atempo (capped at max_atempo=1.22x) only if still below target WPM
    silence_trimmed_sec = 0.0
    atempo_applied = 1.0
    if not no_tighten and out_wav.exists():
        with tempfile.TemporaryDirectory(prefix="anymyn_pace_") as pace_dir:
            tight_wav = Path(pace_dir) / "tight.wav"
            try:
                silence_trimmed_sec = tighten_dead_pauses_wav(out_wav, tight_wav)
                if silence_trimmed_sec > 0.05 and tight_wav.exists():
                    shutil.copy2(tight_wav, out_wav)
            except Exception as tight_exc:
                print(f"[Gemini TTS WARN] Pause tightening skipped ({tight_exc}).", file=sys.stderr)

            tight_qc = probe_audio_stream(out_wav)
            tight_wpm = (word_count / max(0.1, tight_qc["duration"])) * 60.0
            if (
                target_wpm is not None
                and word_count >= 20
                and tight_wpm < (target_wpm - 5.0)
                and max_atempo > 1.0
            ):
                atempo_applied = round(min(max_atempo, max(1.0, target_wpm / tight_wpm)), 3)
                if atempo_applied > 1.01:
                    fast_wav = Path(pace_dir) / "fast.wav"
                    apply_atempo_wav(out_wav, fast_wav, atempo_applied)
                    shutil.copy2(fast_wav, out_wav)

        if silence_trimmed_sec > 0.05 or atempo_applied > 1.01:
            convert_wav_to_mp3(out_wav, out_mp3)
            qc = probe_audio_stream(out_mp3)
            wpm = (word_count / max(0.1, qc["duration"])) * 60.0

    metadata = {
        "projectSlug": args.slug,
        "channelKey": defaults.get("channelKey"),
        "voicePreset": defaults.get("voicePreset"),
        "provider": "gemini-tts",
        "modelId": model,
        "apiKeySlot": used_key_label,
        "voiceId": voice,
        "voiceName": voice_name,
        "style": style,
        "temperature": temperature,
        "languageCode": language_code,
        "mimeType": mime_type,
        "chunkCount": len(chunks),
        "scriptSource": script_source,
        "scriptFingerprint": fingerprint,
        "characterCount": len(script_text),
        "wordCount": word_count,
        "rawDurationSec": round(raw_duration, 3),
        "rawWpm": round(raw_wpm, 1),
        "silenceTrimmedSec": round(silence_trimmed_sec, 3),
        "atempoApplied": atempo_applied,
        "wpm": round(wpm, 1),
        "duration": qc["duration"],
        "durationSec": qc["duration"],
        "audioFormat": "mp3_44100_192",
        "qc": qc,
        "status": "ready",
        "generatedAt": datetime.now(timezone.utc).isoformat(),
    }
    meta_path.write_text(json.dumps(metadata, indent=2), encoding="utf-8")

    if args.slug:
        update_series_status_if_registered(root, args.slug, voice, model, args.db_path)

    return {
        "success": True,
        "cached": False,
        "audioPath": str(out_mp3),
        "wavPath": str(out_wav),
        "qc": qc,
        "metadata": metadata,
    }


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description="Generate automated voiceover via Gemini 3.8 Flash TTS (channel-aware voice & style presets)."
    )
    parser.add_argument("--slug", help="Episode slug under videos/<slug>/")
    parser.add_argument("--channel", help="Channel key in SQLite channels table (resolves voice, style, temperature).")
    parser.add_argument("--voice-preset", help="Preset ID from studio/config/localization.json voicePresets (e.g. arlo_self_improvement).")
    parser.add_argument("--script", help="Path to clean narration script file.")
    parser.add_argument("--text", help="Direct narration text.")
    parser.add_argument("--out", help="Output MP3 path (defaults to videos/<slug>/audio/voiceover_gemini_original.mp3).")
    parser.add_argument("--root", default=str(DEFAULT_ROOT), help="Workspace root directory.")
    parser.add_argument("--db-path", help="Optional override for SQLite database path.")
    parser.add_argument("--model", help=f"Gemini TTS model (default from channel/localization.json or {DEFAULT_MODEL}).")
    parser.add_argument("--voice", help=f"Gemini voice ID (default from channel/localization.json or {DEFAULT_VOICE}).")
    parser.add_argument("--style", help=f"SpeechMetadata style directive (default: '{DEFAULT_STYLE}').")
    parser.add_argument("--temperature", type=float, help="Optional Gemini TTS sampling temperature (e.g. 2.0 for Arlo).")
    parser.add_argument("--language", help=f"BCP-47 language code (default: {DEFAULT_LANGUAGE}).")
    parser.add_argument("--chunk-chars", type=int, default=1800, help="Max characters per TTS request for long-form chunking (default: 1800).")
    parser.add_argument("--api-key", help="Optional explicit Gemini API key.")
    parser.add_argument("--format", choices=["short", "longform"], default="short", help="Video format (shorts enable automatic dead-pause tightening + gentle pace floor).")
    parser.add_argument("--target-wpm", type=float, default=DEFAULT_TARGET_WPM, help=f"Target Shorts WPM floor (default: {DEFAULT_TARGET_WPM:.0f}).")
    parser.add_argument("--max-atempo", type=float, default=DEFAULT_MAX_ATEMPO, help=f"Max pitch-preserving ffmpeg atempo multiplier (default: {DEFAULT_MAX_ATEMPO:.2f}x).")
    parser.add_argument("--no-tighten", action="store_true", help="Disable automatic dead-pause tightening and atempo pace floor.")
    parser.add_argument("--force", action="store_true", help="Force regeneration even if fingerprint matches.")
    parser.add_argument("--json", action="store_true", help="Print structured JSON result.")
    return parser


def main(argv: list[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    result = generate_for_project(args)
    if args.json:
        print(json.dumps(result, indent=2))
    else:
        tag = "CACHED" if result["cached"] else "GENERATED"
        print(
            f"[Gemini TTS {tag}] {result['audioPath']} | "
            f"duration={result['qc']['duration']}s | "
            f"voice={result['metadata']['voiceId']} ({result['metadata']['style']})"
        )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
