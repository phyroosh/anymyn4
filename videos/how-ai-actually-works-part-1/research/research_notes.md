# Research Notes — How AI Actually Works, Part 1: Next-Token Prediction

## Core Concept (Strict Scope: Research Notes Only)
Large language models (LLMs) built on the Transformer architecture (Vaswani et al., 2017, *"Attention Is All You Need"*) generate text by modeling the conditional probability distribution over the next token given all preceding tokens: `P(x_t | x_1, ..., x_{t-1})`.

- **Tokens:** Text is segmented into subword units (tokens)—short words, prefixes, suffixes, punctuation, or single characters—using algorithms like Byte-Pair Encoding (BPE). Models process token IDs rather than human meaning directly.
- **Autoregressive Generation:** To produce a paragraph, the model predicts one token at a time, appends that chosen token to the input sequence, and runs the prediction loop again.
- **Why Smoothness Happens:** Training on vast text corpora lets the model learn statistical grammar, tone, idioms, and common patterns, producing fluent prose.
- **Why Hallucinations Happen:** Because the objective rewards plausible next-token prediction rather than verified factual truth, an LLM can emit a grammatically confident, realistic-sounding sentence that is factually false.

## Illustrative Probability Example (Sums to 100%)
Prompt: `"The cat sat on the ___"`  
*(Note: Numbers below are illustrative for ELI10 visual clarity, not a live benchmark of any specific model.)*

| Token | Illustrative Probability | On-Screen Bar |
| :--- | :---: | :---: |
| `mat` | **62%** | Yes |
| `couch` | **21%** | Yes |
| `other` (floor, bed, chair, etc.) | **16%** | Grouping note |
| `moon` | **1%** | Yes |
| **Total** | **100%** | — |

Verified via `verify_calculations.py` -> `verified_calculations.json`.

## ELI10 Translation Table
| Technical Term | ELI10 Translation |
| :--- | :--- |
| Large Language Model (LLM) | Supercharged autocomplete |
| Tokenization | Chopping a sentence into tiny word pieces |
| Conditional probability distribution | Guessing scores for which piece fits next |
| Autoregressive loop | Pick one piece, glue it on, guess again |
| Hallucination | Confidently inventing a wrong answer |
| Fact verification | Double-checking important facts yourself |
