# Research Notes — How AI Actually Works Part 3
**Title:** Why AI Sounds Sure Even When It Is Wrong  
**Series:** `how-ai-actually-works` (Part 3)

## Verified Concepts
- **Smoothness ≠ Truth:** Large language models predict the most believable next word based on text patterns they saw during training. Without an external search/tool check, they do not look up facts inside a locked truth vault.
- **Decoupled Tone vs. Accuracy:** AI learns confident, polite grammar patterns from encyclopedias, articles, and guides. So even when a fact is wrong or invented, the *tone* stays calm, clear, and completely sure.
- **Hallucination / Fabrication:** When a prompt asks for a specific name, date, or number the model doesn't solidly recall, it still smoothly fills the slot with a plausible-sounding guess.
- **Compounding Drift Example:** Even at `90%` accuracy per claim, a short answer with `5` separate facts has only a `59.0%` chance of getting all five right — meaning `41.0%` odds of at least one slip.
- **ELI10 Analogy:** A fast improv storyteller at your kitchen table versus a careful librarian checking real books on a shelf.
