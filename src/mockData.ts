import { ViralityReport } from './types';

export const generateMockReport = (platform: string, contentType: string): ViralityReport => {
  const scores = {
    TikTok: { overall: 73, hook: 81, pacing: 68, thumbnail: 62, caption: 77, engagement: 79, trend: 84 },
    Instagram: { overall: 65, hook: 72, pacing: 74, thumbnail: 88, caption: 61, engagement: 70, trend: 71 },
    YouTube: { overall: 58, hook: 64, pacing: 82, thumbnail: 91, caption: 55, engagement: 63, trend: 59 },
    Twitter: { overall: 70, hook: 78, pacing: 85, thumbnail: 45, caption: 82, engagement: 74, trend: 76 },
  };

  const s = scores[platform as keyof typeof scores] || scores.TikTok;

  return {
    overallScore: s.overall,
    hookScore: s.hook,
    pacingScore: s.pacing,
    thumbnailScore: s.thumbnail,
    captionScore: s.caption,
    engagementScore: s.engagement,
    trendAlignmentScore: s.trend,

    hookAnalysis: {
      rating: s.hook >= 80 ? 'Excellent' : s.hook >= 65 ? 'Strong' : s.hook >= 50 ? 'Average' : 'Weak',
      openingStatement: '"You won\'t believe what happened in the first 3 seconds..."',
      retentionDrop: 34,
      emotionalTriggers: ['Curiosity', 'FOMO', 'Surprise'],
      suggestions: [
        'Start with a bold visual statement or unexpected action within the first 0.5s',
        'Add text overlay in first 2 seconds — 73% of viewers watch with sound off',
        'Use the "Pattern Interrupt" technique: break viewer expectations immediately',
        'Show the end result first ("Here\'s what I made in 60 seconds...") then reverse',
        'Add a direct address: "If you\'re a [niche], stop scrolling right now"',
      ],
    },

    pacingAnalysis: {
      rating: s.pacing >= 70 ? 'Optimal' : s.pacing >= 50 ? 'Too Slow' : 'Too Fast',
      cutsPerMinute: platform === 'TikTok' ? 12 : platform === 'YouTube' ? 6 : 9,
      optimalRange: platform === 'TikTok' ? '10–15 cuts/min' : platform === 'YouTube' ? '4–8 cuts/min' : '7–12 cuts/min',
      suggestions: [
        'Increase cut frequency in the middle section — retention drops sharply at 0:15',
        'Add B-roll footage to break up talking-head shots',
        'Use jump cuts to remove filler words and dead air',
        'Try a music-synced edit — beats at 128 BPM match current trending audio',
        'Add motion graphics/text animations every 8–10 seconds to re-engage',
      ],
    },

    thumbnailAnalysis: {
      rating: s.thumbnail >= 85 ? 'Excellent' : s.thumbnail >= 65 ? 'Good' : s.thumbnail >= 45 ? 'Average' : 'Poor',
      eyeCatchingScore: s.thumbnail,
      textReadabilityScore: Math.round(s.thumbnail * 0.9),
      colorContrastScore: Math.round(s.thumbnail * 0.85),
      faceDetected: contentType !== 'text',
      suggestions: [
        'Use a contrasting color border (yellow/red) around the subject',
        'Reduce text to 5 words or fewer — current text is too small on mobile',
        'Add an emotion face with exaggerated expression (shock, excitement, curiosity)',
        'Test an A/B split: one with face, one without — track CTR for 48 hours',
        'Ensure text is readable at 120x90px thumbnail preview size',
      ],
    },

    captionAnalysis: {
      originalCaption: 'Check out my new video! Hope you like it 😊 #viral #fyp #trending #content #creator',
      optimizedCaption: `POV: You just discovered the ${platform} hack that 99% of creators don't know 🤯\n\nI tested this for 30 days and the results were insane...\n\nSave this before it gets removed 👇\n\n#${platform.toLowerCase()}hack #creatortips #viralstrategy #contentcreator #${platform.toLowerCase()}growth`,
      issues: [
        'Opening line is generic — no curiosity hook or value proposition',
        'Hashtag spam (5+ generic tags) reduces algorithmic reach',
        'No call-to-action (save, share, follow, comment)',
        'Missing story element — captions with mini-stories get 3.2x more engagement',
        'No emoji placement strategy — emojis should break up key points',
      ],
      improvements: [
        'Lead with a provocative question or bold statement',
        'Use 3–5 niche-specific hashtags instead of generic ones',
        'End with a direct CTA: "Comment [word] for the full guide"',
        'Add line breaks every 1–2 sentences for mobile readability',
        'Include a "save this" prompt — saves boost algorithm distribution by 40%',
      ],
      callToActionStrength: 18,
    },

    trendingHashtags: [
      { tag: '#creatortips', volume: '2.3B', growth: 142, relevanceScore: 94, platform: 'TikTok' },
      { tag: `#${platform.toLowerCase()}hack`, volume: '891M', growth: 287, relevanceScore: 97, platform: platform as any },
      { tag: '#viralcontent', volume: '5.1B', growth: 34, relevanceScore: 81, platform: 'TikTok' },
      { tag: '#contentstrategy', volume: '445M', growth: 198, relevanceScore: 88, platform: 'Instagram' },
      { tag: '#growthcheck', volume: '1.2B', growth: 523, relevanceScore: 91, platform: 'TikTok' },
      { tag: '#algorithmhack', volume: '672M', growth: 415, relevanceScore: 89, platform: platform as any },
      { tag: '#creatoreconomy', volume: '334M', growth: 267, relevanceScore: 85, platform: 'YouTube' },
      { tag: '#viraltips', volume: '789M', growth: 178, relevanceScore: 92, platform: 'Instagram' },
    ],

    trendingAudio: [
      { title: 'Espresso', artist: 'Sabrina Carpenter', usageCount: '4.2M', growth: 891, mood: 'Upbeat', platform: 'TikTok', bpm: 104 },
      { title: 'Good Luck, Babe!', artist: 'Chappell Roan', usageCount: '2.8M', growth: 634, mood: 'Energetic', platform: 'TikTok', bpm: 118 },
      { title: 'APT.', artist: 'ROSÉ & Bruno Mars', usageCount: '6.1M', growth: 1243, mood: 'Fun', platform: 'TikTok', bpm: 120 },
      { title: 'Luther', artist: 'Kendrick Lamar & SZA', usageCount: '3.4M', growth: 567, mood: 'Emotional', platform: 'Instagram', bpm: 78 },
      { title: 'Die With A Smile', artist: 'Lady Gaga & Bruno Mars', usageCount: '5.7M', growth: 892, mood: 'Inspirational', platform: 'Instagram', bpm: 85 },
      { title: 'BIRDS OF A FEATHER', artist: 'Billie Eilish', usageCount: '8.9M', growth: 2341, mood: 'Chill', platform: 'YouTube', bpm: 95 },
    ],

    competitors: [
      {
        title: 'I tried every viral life hack so you don\'t have to',
        creator: '@MrBeast',
        views: '47.3M',
        likes: '2.1M',
        thumbnail: '/competitor-1.jpg',
        viralScore: 96,
        platform: 'YouTube',
        hooks: ['Immediate action', 'Self-sacrifice framing', 'Promise of saved effort'],
        whatWorked: ['Strong thumbnail face expression', 'Number in title (increased CTR by 36%)', 'Pattern: "I did X so you don\'t have to"'],
      },
      {
        title: 'This meal prep will change your life 🔥',
        creator: '@FoodieVibes',
        views: '12.8M',
        likes: '891K',
        thumbnail: '/competitor-2.jpg',
        viralScore: 88,
        platform: 'TikTok',
        hooks: ['Life improvement promise', 'Visual payoff', 'Relatable struggle'],
        whatWorked: ['Hook shows finished product first', 'ASMR audio drove 4x saves', 'Step-by-step format increased completion rate'],
      },
      {
        title: 'Why your phone battery dies so fast (fix this now)',
        creator: '@TechWithTim',
        views: '8.9M',
        likes: '445K',
        thumbnail: '/competitor-3.jpg',
        viralScore: 82,
        platform: 'YouTube',
        hooks: ['Problem identification', 'Urgency ("now")', 'Universal pain point'],
        whatWorked: ['Title addresses universal frustration', 'Clear solution promise', 'Thumbnail shows phone at 1% battery'],
      },
    ],

    improvements: [
      {
        priority: 'Critical',
        category: 'Hook',
        issue: 'First 2 seconds show logo animation — viewers leave before content starts',
        fix: 'Remove intro animation. Start with your most shocking moment or the end result. You have 1.7s to hook mobile users.',
        estimatedImpact: 23,
      },
      {
        priority: 'Critical',
        category: 'Caption',
        issue: 'No call-to-action reduces saves and shares by 67%',
        fix: 'Add "Save this for later 📌" or "Comment \'YES\' if this helped" at the end of caption.',
        estimatedImpact: 18,
      },
      {
        priority: 'High',
        category: 'Thumbnail',
        issue: 'Low color contrast reduces click-through rate on mobile devices',
        fix: 'Add bright yellow or red background element. Use Canva\'s contrast checker. Target contrast ratio of 4.5:1.',
        estimatedImpact: 14,
      },
      {
        priority: 'High',
        category: 'Pacing',
        issue: 'Retention cliff at 0:15 — middle section loses 34% of viewers',
        fix: 'Add a "midpoint hook" — tease what\'s coming: "Wait until you see what happens at the end..."',
        estimatedImpact: 11,
      },
      {
        priority: 'Medium',
        category: 'Audio',
        issue: 'Original audio has 2K weekly listeners vs trending audio with 4M+',
        fix: `Switch to "${platform === 'TikTok' ? 'APT. by ROSÉ & Bruno Mars' : 'BIRDS OF A FEATHER by Billie Eilish'}" — currently at peak virality. Sync cuts to beat drops.`,
        estimatedImpact: 9,
      },
      {
        priority: 'Medium',
        category: 'Hashtags',
        issue: '#viral and #fyp are oversaturated — content gets buried in seconds',
        fix: 'Replace with niche-specific tags: #creatortips #algorithmhack #growthcheck — these have 10x less competition.',
        estimatedImpact: 7,
      },
      {
        priority: 'Low',
        category: 'Posting Time',
        issue: 'Posted at 2PM local — peak algorithm boost window missed',
        fix: `Post at 7–9 PM on ${platform} — 3.4x higher initial engagement rate. Algorithm favors early engagement velocity.`,
        estimatedImpact: 5,
      },
    ],

    predictedReach: {
      pessimistic: '12K–45K',
      realistic: '120K–890K',
      optimistic: '2.4M–8.1M',
      viralProbability: 34,
      timeToViral: '48–72 hours',
    },
  };
};
