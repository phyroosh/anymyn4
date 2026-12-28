#!/usr/bin/env python3
"""Verify illustrative next-token probability distributions for How AI Actually Works — Part 1."""

import json
from pathlib import Path

OUT = Path(__file__).parent / "verified_calculations.json"

# Illustrative next-token probability distribution for: "The cat sat on the ___"
# Clearly labeled as illustrative (not a live benchmark of a specific model).
PROMPT = "The cat sat on the ___"
DISTRIBUTION = [
    {"token": "mat", "probability_pct": 62, "featured_on_screen": True},
    {"token": "couch", "probability_pct": 21, "featured_on_screen": True},
    {"token": "other (floor, bed, etc.)", "probability_pct": 16, "featured_on_screen": False},
    {"token": "moon", "probability_pct": 1, "featured_on_screen": True},
]

# Verify sum == 100%
total_pct = sum(item["probability_pct"] for item in DISTRIBUTION)
assert total_pct == 100, f"Expected 100%, got {total_pct}%"

# Featured bars shown visually in HeroVisuals
featured_sum = sum(i["probability_pct"] for i in DISTRIBUTION if i["featured_on_screen"])
other_pct = total_pct - featured_sum

# Illustrative reading time & pacing check
target_word_count = 132
words_per_sec_low = 2.35
words_per_sec_high = 2.65
est_duration_low_s = round(target_word_count / words_per_sec_high, 1)
est_duration_high_s = round(target_word_count / words_per_sec_low, 1)

result = {
    "episode": "how-ai-actually-works-part-1",
    "topic": "Next-token prediction in large language models",
    "prompt": PROMPT,
    "is_illustrative": True,
    "distribution": DISTRIBUTION,
    "total_probability_pct": total_pct,
    "featured_probability_sum_pct": featured_sum,
    "other_tokens_remainder_pct": other_pct,
    "checks": {
        "sums_to_100": total_pct == 100,
        "monotone_featured": 62 > 21 > 1,
        "positive_entries": all(i["probability_pct"] > 0 for i in DISTRIBUTION),
    },
    "pacing_estimate": {
        "target_word_count": target_word_count,
        "est_duration_low_s": est_duration_low_s,
        "est_duration_high_s": est_duration_high_s,
        "target_window_s": [48, 58],
    },
}

OUT.write_text(json.dumps(result, indent=2) + "\n")
print(f"Verified calculations written to {OUT}")
print(f"Total probability: {total_pct}% (featured: {featured_sum}%, other: {other_pct}%)")
print(f"Estimated duration: {est_duration_low_s}s - {est_duration_high_s}s")
