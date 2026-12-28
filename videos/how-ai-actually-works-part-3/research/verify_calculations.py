#!/usr/bin/env python3
"""Verify conceptual model numbers for How AI Actually Works Part 3: Why AI Sounds Sure Even When It Is Wrong."""
import json
from pathlib import Path

OUT = Path("/home/phyroosh/anymyn4/videos/how-ai-actually-works-part-3/research/verified_calculations.json")


def main() -> None:
    # Illustrative token probability vs fact verification model (NOT claiming a single proprietary model score)
    # A language model picks the next likely token by smoothness/pattern fit, not by querying a verified truth table.
    smooth_phrase_prob = 0.88
    verified_fact_check_steps = 0  # Base next-token prediction performs zero external fact lookups
    librarian_check_steps = 2      # Retrieve source + cross-check claim

    # Compounding drift across a 5-claim answer if each claim has 90% accuracy (0.9^5)
    claim_accuracy = 0.90
    claims_count = 5
    all_correct_prob_pct = round((claim_accuracy ** claims_count) * 100, 1)
    at_least_one_error_pct = round(100 - all_correct_prob_pct, 1)

    data = {
        "episode": "how-ai-actually-works-part-3",
        "title": "Why AI Sounds Sure Even When It Is Wrong",
        "core_mechanism": {
            "optimizes_for": "smooth, believable next-word probability",
            "base_model_fact_lookups": verified_fact_check_steps,
            "librarian_fact_lookups": librarian_check_steps,
            "illustrative_next_word_score": smooth_phrase_prob,
            "why_tone_stays_calm": "Grammar style and confidence phrasing are learned separately from truth verification.",
        },
        "compounding_error_example": {
            "per_claim_accuracy": claim_accuracy,
            "claims_in_paragraph": claims_count,
            "all_five_correct_pct": all_correct_prob_pct,
            "at_least_one_wrong_pct": at_least_one_error_pct,
        },
        "high_risk_details_to_verify": ["names", "dates", "numbers", "links", "quotes"],
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(data, indent=2) + "\n")
    print(json.dumps(data, indent=2))


if __name__ == "__main__":
    main()
