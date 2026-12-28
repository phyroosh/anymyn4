# QC Report — brand-pricing-tricks-part-2

**Title:** Why Movie Popcorn Costs 10x More Than Corn  
**Channel:** `businessthingsxd` (Business Things) · **Series:** Brand Pricing Tricks — Part 2  
**Format:** `1080×1920` H.264 @ `60 fps` · **Duration:** `48.32s` (`2898` frames) · **Size:** `8.5 MB`  
**Audio:** AAC 48 kHz stereo · **`-13.9 LUFS`** · **True Peak: `-1.7 dBFS`**

## Visual Inspection (4×3 Contact Sheet + Scene 10 Re-Check)
- Luminance pendulum (`dark → light → accent → dark → light → accent → dark → light → dark → accent`) renders crisply across all 10 scenes.
- Zero blank frames, zero clipped pills, ultra-clean popcorn/ticket, corn markup, dual register, Hollywood reel, 63¢/37¢ snack split, RENT/SCREEN/LIGHTS, and marquee seal.
- **Fix Applied:** Scene 10 (`marquee_seal`, `f2810`) — split `keeps the doors` / `OPEN.` into its own `subBeat` at `startFrameOffset: 160` to eliminate vertical overlap; re-rendered and verified.

**Overall Verdict: PASS**
