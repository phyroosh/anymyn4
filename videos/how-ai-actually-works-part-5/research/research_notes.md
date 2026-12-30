# Research Notes — How AI Actually Works Part 5

**Title:** How AI Turns Every Word Into a Map Spot  
**Slug:** `how-ai-actually-works-part-5`  
**Channel:** Tech Things (`techthingsxd`)

## Core Facts (US Primary Sources)
- Computers cannot read raw words the way people do; AI models convert words/tokens into lists of numbers called **embeddings**.
- In this math space (often hundreds or thousands of dimensions), related ideas cluster close together: "cat" and "dog" sit near each other; "pizza" sits near "cheese"; "rocket" sits far away.
- To measure how closely two ideas relate, AI computes the distance or angle between their number coordinates (e.g., cosine similarity) — fast geometry, not literal sensory understanding.

## ELI10 Toy-First Translation Table
| Technical Term | Toy-First Everyday Metaphor | Why It Matters |
| :--- | :--- | :--- |
| Embedding Vector | A pin / spot on a giant word map | Turns text into math |
| Semantic Similarity | Words living in the same neighborhood | "Cat" and "dog" are neighbors |
| Cosine / Vector Distance | Measuring how far apart two pins sit | Lets AI guess what fits together |
