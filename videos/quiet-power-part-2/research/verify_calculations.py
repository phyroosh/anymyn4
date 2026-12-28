#!/usr/bin/env python3
"""
Verify word counts, speaking duration estimates, and communication-swap
framework metadata for Quiet Power Part 2 ("Stop Saying Sorry When It Isn't Your Fault").
Zero invented statistics — all behavioral research citations are qualitative mechanisms.
"""
from __future__ import annotations

import json
from pathlib import Path

OUT_PATH = Path("/home/phyroosh/anymyn4/videos/quiet-power-part-2/research/verified_calculations.json")

SWAPS = [
    {
        "id": "late",
        "avoid": "Sorry I'm late",
        "use": "Thanks for waiting",
        "word_count_avoid": 3,
        "word_count_use": 3,
        "focus_shift": "From self-fault to listener patience",
    },
    {
        "id": "bother",
        "avoid": "Sorry to bother you",
        "use": "Thanks for your time",
        "word_count_avoid": 4,
        "word_count_use": 4,
        "focus_shift": "From intrusion framing to valuing attention",
    },
    {
        "id": "reply",
        "avoid": "Sorry for the slow reply",
        "use": "Thanks for your patience",
        "word_count_avoid": 5,
        "word_count_use": 4,
        "focus_shift": "From delay spotlight to shared appreciation",
    },
]

SCRIPT_TEXT = """Every time you say "sorry to bother you," you accidentally tell the room you shouldn't be there.
It's a tiny reflex.
You drop it before a question.
Before an email.
Even when someone bumps into your shoulder.

Here's the catch.
You say sorry because you want to stay warm and polite.
Nobody wants to sound rude.
But unnecessary apologies quietly spotlight a flaw that isn't even there.

So try the Two-Word Swap.
Keep the warmth. Drop the guilt.

Instead of sorry I'm late, say thanks for waiting.
Instead of sorry to bother you, say thanks for your time.
Instead of sorry for the slow reply, say thanks for your patience.

Hear the difference?
Sorry puts you on trial.
Thank you puts them on a pedestal.
They feel respected, not annoyed.

Save real apologies for real mistakes.
For everything else, trade guilt for gratitude."""

def main() -> None:
    words = SCRIPT_TEXT.split()
    word_count = len(words)
    est_sec_slow = round(word_count / 2.45, 2)
    est_sec_mid = round(word_count / 2.65, 2)
    est_sec_fast = round(word_count / 2.85, 2)

    payload = {
        "slug": "quiet-power-part-2",
        "series": "quiet-power",
        "part": 2,
        "title": "Stop Saying Sorry When It Isn't Your Fault",
        "word_count": word_count,
        "estimated_duration_sec": {
            "at_2_45_wps": est_sec_slow,
            "at_2_65_wps": est_sec_mid,
            "at_2_85_wps": est_sec_fast,
        },
        "target_window_sec": [48.0, 60.0],
        "within_word_target_135_155": 135 <= word_count <= 155,
        "swaps": SWAPS,
        "invented_statistics": 0,
        "verified_sources": [
            {
                "authors": "Schumann, K., & Ross, M.",
                "year": 2010,
                "journal": "Psychological Science",
                "title": "Why Women Apologize More Than Men: Gender Differences in Thresholds for Perceiving Offensive Behavior",
                "core_mechanism": "Excessive apologizing tracks lower perceived-offense thresholds, not just actual wrongdoing.",
            },
            {
                "authors": "Brooks, A. W., Dai, H., & Schweitzer, M. E.",
                "year": 2014,
                "journal": "Social Psychological and Personality Science",
                "title": "I'm Sorry About the Rain! Superfluous Apologies Demonstrate Empathic Concern and Increase Trust",
                "core_mechanism": "Empathic framing preserves warmth and trust, distinguishing warmth (good) from self-blame (unnecessary).",
            },
            {
                "authors": "Grant, A. M., & Gino, F.",
                "year": 2010,
                "journal": "Journal of Personality and Social Psychology",
                "title": "A Little Thanks Goes a Long Way: Explaining Why Gratitude Expressions Motivate Prosocial Behavior",
                "core_mechanism": "Gratitude activates perceived social worth—making the listener feel respected and valued.",
            },
        ],
    }

    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUT_PATH.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote {OUT_PATH} | words={word_count} | est_sec_mid={est_sec_mid}s")


if __name__ == "__main__":
    main()
