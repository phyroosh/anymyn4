# Research Notes — How Your Feed Knows You Before You Click

## Primary Sources (Published Platform Documentation)
Exact proprietary weights and secret ranking formulas are **never** published by platforms, so this episode sticks strictly to documented signal categories and never invents secret percentages or multipliers.

1. **TikTok Newsroom — "How TikTok recommends videos #ForYou" (June 2020)**
   - Documents that user interactions (likes, shares, follows, comments) and **video completion** (finishing a longer video start to finish) are strong indicators of interest.
   - Notes that video info (captions, sounds, hashtags) also helps, while device/account settings receive lower weight.
2. **YouTube / Google Research — Covington, Adams & Sargin (2016), *Deep Neural Networks for YouTube Recommendations* (ACM RecSys); Zhao et al. (2019), *Multitask Ranking System* (ACM RecSys)**
   - Documents two-stage recommendation: candidate generation followed by ranking.
   - Explains why ranking optimizes **expected watch time** and multiple engagement objectives rather than raw clicks or likes alone (to avoid promoting clickbait).
3. **Meta Transparency Center — Feed, Reels & Explore System Cards (2023–2025)**
   - Documents ranking signals including **dwell time** (how long you view a post), **completion and rewatches**, comments/shares/saves, and negative/weak signals like fast scroll-pasts.

## Series Continuity Check
- **Part 1 (`how-ai-actually-works-part-1`):** Covered *AI Doesn't Think—It Plays This Word Game* (next-token probability prediction for language models).
- **Part 2 (`how-ai-actually-works-part-2`):** Covers recommendation AI — how feeds score attention (pauses, dwell time, loops/rewatches, finishes) instead of only explicit taps (likes, follows). Zero overlap in topic, metaphor, or hook.

## ELI10 Translation Table (Toy-First / Label-Last)

| Verified Fact (Primary Source) | Kid-World Toy / Mini-Character | Plain Spoken Line |
| :--- | :--- | :--- |
| Platforms log dwell time & viewing duration passively without requiring a tap. | **A silent stopwatch** that wakes up when your thumb pauses. | "Your feed runs a silent stopwatch." |
| Fast scroll-pasts act as weak/negative interest signals. | Flicking a clip away instantly. | "Flick past fast, and it tosses that clip aside." |
| Completion rate & rewatches strongly predict interest in YouTube/TikTok/Meta rankers. | Stuck eyes watching a clip finish and loop twice. | "Did you finish it? Did you let it loop twice? To the app, your stuck eyes speak louder than a quick like." |
| Multi-objective ranking scores candidate videos and serves similar topics next. | **An invisible scoreboard** refilling your feed with close copies. | "So an invisible scoreboard takes notes. Clips that hold you score higher. Then your feed refills with close copies of whatever froze your thumb." |
| Changing scroll speed changes future signals sent to the ranker. | Reset switch: scroll fast vs. freeze. | "Scroll fast, and it forgets. Freeze for three seconds, and it remembers." |

## 3-Number Diet (Illustrative Everyday Beats Only)
1. **half a second** — tiny thumb pause where the stopwatch wakes up.
2. **twice** — letting a video loop a second time.
3. **three seconds** — holding still long enough for the feed to remember.

Zero invented formula weights. Zero academic citations in voiceover. Zero jargon ("algorithm", "neural network", "collaborative filtering", "telemetry") dumped into spoken lines.
