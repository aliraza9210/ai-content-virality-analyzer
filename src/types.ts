export interface ViralityReport {
  overallScore: number;
  hookScore: number;
  pacingScore: number;
  thumbnailScore: number;
  captionScore: number;
  engagementScore: number;
  trendAlignmentScore: number;
  hookAnalysis: HookAnalysis;
  pacingAnalysis: PacingAnalysis;
  thumbnailAnalysis: ThumbnailAnalysis;
  captionAnalysis: CaptionAnalysis;
  trendingHashtags: TrendingHashtag[];
  trendingAudio: TrendingAudio[];
  competitors: Competitor[];
  improvements: Improvement[];
  predictedReach: PredictedReach;
}

export interface HookAnalysis {
  rating: 'Weak' | 'Average' | 'Strong' | 'Excellent';
  openingStatement: string;
  suggestions: string[];
  emotionalTriggers: string[];
  retentionDrop: number;
}

export interface PacingAnalysis {
  rating: 'Too Slow' | 'Optimal' | 'Too Fast';
  cutsPerMinute: number;
  optimalRange: string;
  suggestions: string[];
}

export interface ThumbnailAnalysis {
  rating: 'Poor' | 'Average' | 'Good' | 'Excellent';
  eyeCatchingScore: number;
  textReadabilityScore: number;
  colorContrastScore: number;
  faceDetected: boolean;
  suggestions: string[];
}

export interface CaptionAnalysis {
  originalCaption: string;
  optimizedCaption: string;
  issues: string[];
  improvements: string[];
  callToActionStrength: number;
}

export interface TrendingHashtag {
  tag: string;
  volume: string;
  growth: number;
  relevanceScore: number;
  platform: 'TikTok' | 'Instagram' | 'YouTube' | 'Twitter';
}

export interface TrendingAudio {
  title: string;
  artist: string;
  usageCount: string;
  growth: number;
  mood: string;
  platform: 'TikTok' | 'Instagram' | 'YouTube';
  bpm: number;
}

export interface Competitor {
  title: string;
  creator: string;
  views: string;
  likes: string;
  thumbnail: string;
  viralScore: number;
  platform: 'TikTok' | 'Instagram' | 'YouTube';
  hooks: string[];
  whatWorked: string[];
}

export interface Improvement {
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  category: string;
  issue: string;
  fix: string;
  estimatedImpact: number;
}

export interface PredictedReach {
  pessimistic: string;
  realistic: string;
  optimistic: string;
  viralProbability: number;
  timeToViral: string;
}

export type ContentType = 'video' | 'image' | 'text';
export type Platform = 'TikTok' | 'Instagram' | 'YouTube' | 'Twitter';
export type AppState = 'upload' | 'analyzing' | 'results';
