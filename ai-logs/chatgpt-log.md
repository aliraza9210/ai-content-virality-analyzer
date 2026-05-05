## Prompt
I am building an AI content virality analyzer app using Vite. It analyzes text, images, and videos for Instagram, TikTok, YouTube, and Twitter. What should be the core features of this system?

## Response
Your core features should include:
- Multimodal analysis (text, image, video)
- Platform-specific scoring (TikTok, Instagram, YouTube, X)
- Hook analysis (first 1–3 seconds or first line of caption)
- Engagement prediction signals (emotion, clarity, pacing, visuals)
- Actionable feedback (what to improve, not just scores)
- Comparison mode (A vs B content testing)

This makes the system useful for creators instead of just giving generic AI feedback.

---

## Prompt
How should I structure a virality score for a video analysis instead of just showing one percentage?

## Response
Instead of a single score, break it into components:
- Hook Strength (0–10)
- Visual Appeal (0–10)
- Engagement Potential (0–10)
- Pacing / Retention (0–10)
- Platform Fit Score (0–10)

Then calculate an overall score from weighted averages.

Also include explanations for each score so users understand why they got that result.

---

## Prompt
Is a virality prediction tool actually useful in real life?

## Response
Yes, but only as a content optimization tool, not a true prediction system.

It is useful for:
- Content creators improving posts before publishing
- Marketing teams testing ad creatives
- Influencers optimizing hooks, captions, and thumbnails

However, real virality depends on external factors like algorithms, timing, trends, and audience behavior, which cannot be fully predicted.

---

## Prompt
How can I make my AI virality analyzer more accurate and practical?

## Response
To improve accuracy and usefulness:
- Add platform-specific rules (TikTok ≠ YouTube ≠ Instagram)
- Analyze first 3 seconds of video for retention
- Evaluate emotional impact of content
- Compare caption/thumbnail alignment
- Provide actionable improvement suggestions
- Use real engagement patterns as reference data if possible

This will make it feel like a real product instead of a demo tool.