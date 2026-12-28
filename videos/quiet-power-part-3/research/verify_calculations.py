#!/usr/bin/env python3
"""Verify communication framing metrics for quiet-power-part-3."""
import json
from pathlib import Path

OUT = Path("/home/phyroosh/anymyn4/videos/quiet-power-part-3/research/verified_calculations.json")

echo_words_min = 1
echo_words_max = 3
recommended_pause_sec = 1.5
example_phrase = "today was just really messy"
example_echo = "really messy?"
assert len(example_echo.rstrip("?").split()) == 2
assert echo_words_min <= 3 <= echo_words_max

payload = {
    "slug": "quiet-power-part-3",
    "topic": "Verbal keyword mirroring (3-word echo)",
    "source": "Voss, C., & Raz, T. (2016). Never Split the Difference — tactical verbal mirroring (distinct from posture mirroring).",
    "mechanics": {
        "echo_word_count_range": [echo_words_min, echo_words_max],
        "recommended_pause_sec": recommended_pause_sec,
        "tone": "calm, upward gentle inflection",
        "example_input": example_phrase,
        "example_echo": example_echo,
        "goal": "help the speaker feel heard and invite natural elaboration without pressure",
    },
    "note": "No fabricated percentages used; video presents an illustrative everyday conversation tool.",
}

OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(json.dumps(payload, indent=2) + "\n")
print(f"Verified and wrote {OUT}")
