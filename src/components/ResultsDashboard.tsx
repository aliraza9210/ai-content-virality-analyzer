import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Zap, TrendingUp, AlertTriangle, CheckCircle, ArrowRight,
  Hash, Music, Users, RotateCcw, Copy, ChevronDown, ChevronUp,
  Clock, Eye, Heart, Bookmark, Share2, Target, Award, Flame
} from 'lucide-react';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { ViralityReport, Platform } from '../types';
import ScoreGauge from './ScoreGauge';

interface Props {
  report: ViralityReport;
  platform: Platform;
  onReset: () => void;
}

const tabs = ['Overview', 'Hook & Pacing', 'Caption AI', 'Hashtags & Audio', 'Competitors', 'Action Plan'];

const priorityConfig = {
  Critical: { color: 'bg-red-500/20 border-red-500/40 text-red-400', dot: 'bg-red-400', icon: <AlertTriangle size={14} /> },
  High: { color: 'bg-orange-500/20 border-orange-500/40 text-orange-400', dot: 'bg-orange-400', icon: <Zap size={14} /> },
  Medium: { color: 'bg-yellow-500/20 border-yellow-500/40 text-yellow-400', dot: 'bg-yellow-400', icon: <TrendingUp size={14} /> },
  Low: { color: 'bg-blue-500/20 border-blue-500/40 text-blue-400', dot: 'bg-blue-400', icon: <Clock size={14} /> },
};

const retentionData = [
  { time: '0s', retention: 100 },
  { time: '3s', retention: 82 },
  { time: '7s', retention: 71 },
  { time: '15s', retention: 58 },
  { time: '30s', retention: 44 },
  { time: '45s', retention: 35 },
  { time: '60s', retention: 28 },
];

export default function ResultsDashboard({ report, platform, onReset }: Props) {
  const [activeTab, setActiveTab] = useState('Overview');
  const [copiedCaption, setCopiedCaption] = useState(false);
  const [expandedImprovement, setExpandedImprovement] = useState<number | null>(null);

  const radarData = [
    { subject: 'Hook', score: report.hookScore },
    { subject: 'Pacing', score: report.pacingScore },
    { subject: 'Thumbnail', score: report.thumbnailScore },
    { subject: 'Caption', score: report.captionScore },
    { subject: 'Engagement', score: report.engagementScore },
    { subject: 'Trending', score: report.trendAlignmentScore },
  ];

  const copyCaption = () => {
    navigator.clipboard.writeText(report.captionAnalysis.optimizedCaption);
    setCopiedCaption(true);
    setTimeout(() => setCopiedCaption(false), 2000);
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'from-green-500/20 to-emerald-500/10 border-green-500/30';
    if (score >= 65) return 'from-amber-500/20 to-yellow-500/10 border-amber-500/30';
    if (score >= 45) return 'from-orange-500/20 to-amber-500/10 border-orange-500/30';
    return 'from-red-500/20 to-rose-500/10 border-red-500/30';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'text-green-400';
    if (score >= 65) return 'text-amber-400';
    if (score >= 45) return 'text-orange-400';
    return 'text-red-400';
  };

  return (
    <div className="min-h-screen bg-[#0a0a1a]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
      {/* Top Bar */}
      <div className="sticky top-0 z-50 bg-[#0a0a1a]/95 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
              <Zap size={16} className="text-white" />
            </div>
            <span className="text-white font-bold text-lg">GoViral</span>
          </div>
          <div className="flex items-center gap-3">
            <div className={`px-3 py-1 rounded-full text-xs font-bold ${
              report.overallScore >= 70 ? 'bg-green-500/20 text-green-400' : 
              report.overallScore >= 50 ? 'bg-amber-500/20 text-amber-400' : 
              'bg-red-500/20 text-red-400'
            }`}>
              Score: {report.overallScore}/100
            </div>
            <button
              onClick={onReset}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 text-white/70 hover:bg-white/20 hover:text-white transition-all text-sm font-medium"
            >
              <RotateCcw size={14} />
              New Analysis
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Hero Score Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8"
        >
          {/* Main Score */}
          <div className="lg:col-span-1 bg-gradient-to-br from-purple-900/40 to-pink-900/20 border border-purple-500/20 rounded-3xl p-8 flex flex-col items-center justify-center text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 to-transparent" />
            <div className="relative z-10">
              <div className="text-white/60 text-sm font-medium mb-4">Virality Score</div>
              <ScoreGauge score={report.overallScore} size="lg" showLabel={false} />
              <div className="mt-4">
                <div className="text-white font-black text-xl">
                  {report.overallScore >= 80 ? '🔥 Viral Ready' :
                   report.overallScore >= 65 ? '📈 Good Potential' :
                   report.overallScore >= 45 ? '⚠️ Needs Work' : '🚨 High Risk'}
                </div>
                <div className="text-white/50 text-sm mt-1">
                  Top {100 - report.overallScore}% of {platform} creators
                </div>
              </div>
            </div>
          </div>

          {/* Breakdown Grid */}
          <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              { label: 'Hook Strength', score: report.hookScore, icon: '⚡', key: 'hook' },
              { label: 'Pacing', score: report.pacingScore, icon: '⏱️', key: 'pacing' },
              { label: 'Thumbnail', score: report.thumbnailScore, icon: '🖼️', key: 'thumb' },
              { label: 'Caption', score: report.captionScore, icon: '✍️', key: 'caption' },
              { label: 'Engagement', score: report.engagementScore, icon: '❤️', key: 'eng' },
              { label: 'Trend Align', score: report.trendAlignmentScore, icon: '📈', key: 'trend' },
            ].map((item, i) => (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.08 }}
                className={`p-4 rounded-2xl bg-gradient-to-br ${getScoreBg(item.score)} border flex flex-col gap-2`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg">{item.icon}</span>
                  <span className={`font-black text-xl ${getScoreLabel(item.score)}`}>{item.score}</span>
                </div>
                <div className="text-white/70 text-xs font-medium">{item.label}</div>
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full ${
                      item.score >= 80 ? 'bg-green-400' :
                      item.score >= 65 ? 'bg-amber-400' :
                      item.score >= 45 ? 'bg-orange-400' : 'bg-red-400'
                    }`}
                    initial={{ width: 0 }}
                    animate={{ width: `${item.score}%` }}
                    transition={{ delay: i * 0.08 + 0.5, duration: 0.8 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Predicted Reach */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          {[
            { label: 'Pessimistic Reach', value: report.predictedReach.pessimistic, icon: <Eye size={16} />, color: 'text-red-400' },
            { label: 'Realistic Reach', value: report.predictedReach.realistic, icon: <TrendingUp size={16} />, color: 'text-amber-400' },
            { label: 'Optimistic Reach', value: report.predictedReach.optimistic, icon: <Flame size={16} />, color: 'text-green-400' },
            { label: 'Viral Probability', value: `${report.predictedReach.viralProbability}%`, icon: <Target size={16} />, color: 'text-purple-400' },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-4"
            >
              <div className={`flex items-center gap-2 mb-2 ${item.color}`}>
                {item.icon}
                <span className="text-xs font-medium text-white/50">{item.label}</span>
              </div>
              <div className={`font-black text-xl ${item.color}`}>{item.value}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2.5 rounded-xl font-semibold text-sm whitespace-nowrap transition-all ${
                activeTab === tab
                  ? 'bg-purple-600 text-white shadow-[0_0_20px_rgba(168,85,247,0.3)]'
                  : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white/80'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            {/* OVERVIEW TAB */}
            {activeTab === 'Overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Radar Chart */}
                <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
                  <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                    <Award size={18} className="text-purple-400" />
                    Performance Radar
                  </h3>
                  <ResponsiveContainer width="100%" height={280}>
                    <RadarChart data={radarData}>
                      <PolarGrid stroke="rgba(255,255,255,0.1)" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12, fontFamily: 'Space Grotesk' }} />
                      <Radar
                        name="Score"
                        dataKey="score"
                        stroke="#a855f7"
                        fill="#a855f7"
                        fillOpacity={0.25}
                        strokeWidth={2}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>

                {/* Retention Curve */}
                <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
                  <h3 className="text-white font-bold text-lg mb-2 flex items-center gap-2">
                    <TrendingUp size={18} className="text-pink-400" />
                    Estimated Retention Curve
                  </h3>
                  <p className="text-white/40 text-xs mb-6">Predicted viewer drop-off based on hook & pacing analysis</p>
                  <ResponsiveContainer width="100%" height={240}>
                    <AreaChart data={retentionData}>
                      <defs>
                        <linearGradient id="retentionGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#a855f7" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#a855f7" stopOpacity={0.02} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="time" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} unit="%" />
                      <Tooltip
                        contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: 'white' }}
                        formatter={(v) => [`${v}%`, 'Retention']}
                      />
                      <Area
                        type="monotone"
                        dataKey="retention"
                        stroke="#a855f7"
                        strokeWidth={2.5}
                        fill="url(#retentionGradient)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                {/* Top Improvements Preview */}
                <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-6">
                  <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                    <Zap size={18} className="text-orange-400" />
                    Top Priority Fixes
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {report.improvements.slice(0, 4).map((imp, i) => {
                      const cfg = priorityConfig[imp.priority];
                      return (
                        <div key={i} className={`p-4 rounded-2xl border bg-gradient-to-br ${cfg.color.split(' ')[0]} ${cfg.color.split(' ')[1]}`}>
                          <div className="flex items-center gap-2 mb-2">
                            <span className={cfg.color.split(' ')[2]}>{cfg.icon}</span>
                            <span className={`text-xs font-bold ${cfg.color.split(' ')[2]}`}>{imp.priority}</span>
                            <span className="text-white/40 text-xs">· {imp.category}</span>
                            <span className="ml-auto text-xs font-bold text-white/60">+{imp.estimatedImpact}% reach</span>
                          </div>
                          <p className="text-white/80 text-sm font-medium">{imp.issue}</p>
                        </div>
                      );
                    })}
                  </div>
                  <button
                    onClick={() => setActiveTab('Action Plan')}
                    className="mt-4 text-purple-400 text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all"
                  >
                    See full action plan <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            )}

            {/* HOOK & PACING TAB */}
            {activeTab === 'Hook & Pacing' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Hook Analysis */}
                <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-white font-bold text-lg flex items-center gap-2">
                      <span>⚡</span> Hook Analysis
                      <span className="text-xs text-white/40 font-normal">First 3 seconds</span>
                    </h3>
                    <div className={`px-3 py-1 rounded-full text-xs font-bold ${
                      report.hookAnalysis.rating === 'Excellent' ? 'bg-green-500/20 text-green-400' :
                      report.hookAnalysis.rating === 'Strong' ? 'bg-amber-500/20 text-amber-400' :
                      report.hookAnalysis.rating === 'Average' ? 'bg-orange-500/20 text-orange-400' :
                      'bg-red-500/20 text-red-400'
                    }`}>
                      {report.hookAnalysis.rating}
                    </div>
                  </div>

                  <ScoreGauge score={report.hookScore} size="md" label="Hook Score" />

                  <div className="mt-6 space-y-4">
                    <div className="p-3 rounded-xl bg-white/5">
                      <div className="text-white/40 text-xs mb-1">Opening statement detected</div>
                      <div className="text-white text-sm italic">{report.hookAnalysis.openingStatement}</div>
                    </div>

                    <div>
                      <div className="text-white/60 text-xs font-medium mb-2 flex items-center gap-1">
                        <AlertTriangle size={12} className="text-red-400" />
                        Retention drop at 3s: <span className="text-red-400 ml-1">{report.hookAnalysis.retentionDrop}% of viewers leave</span>
                      </div>
                    </div>

                    <div>
                      <div className="text-white/60 text-xs font-medium mb-2">Emotional triggers present</div>
                      <div className="flex flex-wrap gap-2">
                        {report.hookAnalysis.emotionalTriggers.map(t => (
                          <span key={t} className="px-2 py-1 rounded-lg bg-purple-500/20 text-purple-300 text-xs">{t}</span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="text-white/60 text-xs font-medium mb-2">Hook improvement suggestions</div>
                      <div className="space-y-2">
                        {report.hookAnalysis.suggestions.map((s, i) => (
                          <div key={i} className="flex items-start gap-2 text-sm text-white/70">
                            <CheckCircle size={14} className="text-green-400 flex-shrink-0 mt-0.5" />
                            {s}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Pacing Analysis */}
                <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-white font-bold text-lg flex items-center gap-2">
                      <span>⏱️</span> Pacing Analysis
                    </h3>
                    <div className={`px-3 py-1 rounded-full text-xs font-bold ${
                      report.pacingAnalysis.rating === 'Optimal' ? 'bg-green-500/20 text-green-400' :
                      'bg-orange-500/20 text-orange-400'
                    }`}>
                      {report.pacingAnalysis.rating}
                    </div>
                  </div>

                  <ScoreGauge score={report.pacingScore} size="md" label="Pacing Score" />

                  <div className="mt-6 space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 rounded-xl bg-white/5 text-center">
                        <div className="text-white/40 text-xs mb-1">Your pacing</div>
                        <div className="text-white font-bold text-lg">{report.pacingAnalysis.cutsPerMinute}</div>
                        <div className="text-white/40 text-xs">cuts/min</div>
                      </div>
                      <div className="p-3 rounded-xl bg-green-500/10 text-center">
                        <div className="text-green-400/70 text-xs mb-1">Optimal range</div>
                        <div className="text-green-400 font-bold text-lg">{report.pacingAnalysis.optimalRange.split('–')[0]}–{report.pacingAnalysis.optimalRange.split('–')[1].split('/')[0]}</div>
                        <div className="text-green-400/40 text-xs">cuts/min</div>
                      </div>
                    </div>

                    <div>
                      <div className="text-white/60 text-xs font-medium mb-2">Pacing improvements</div>
                      <div className="space-y-2">
                        {report.pacingAnalysis.suggestions.map((s, i) => (
                          <div key={i} className="flex items-start gap-2 text-sm text-white/70">
                            <CheckCircle size={14} className="text-green-400 flex-shrink-0 mt-0.5" />
                            {s}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Thumbnail Analysis */}
                <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-6">
                  <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                    <span>🖼️</span> Thumbnail Analysis
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="flex flex-col items-center">
                      <ScoreGauge score={report.thumbnailAnalysis.eyeCatchingScore} size="md" label="Overall" />
                    </div>
                    <div className="md:col-span-3 space-y-4">
                      <div className="grid grid-cols-3 gap-3">
                        {[
                          { label: 'Eye-Catching', score: report.thumbnailAnalysis.eyeCatchingScore },
                          { label: 'Text Readability', score: report.thumbnailAnalysis.textReadabilityScore },
                          { label: 'Color Contrast', score: report.thumbnailAnalysis.colorContrastScore },
                        ].map(m => (
                          <div key={m.label} className="p-3 rounded-xl bg-white/5">
                            <div className="text-white/50 text-xs mb-2">{m.label}</div>
                            <div className={`font-bold text-lg ${getScoreLabel(m.score)}`}>{m.score}</div>
                            <div className="h-1 bg-white/10 rounded-full mt-2 overflow-hidden">
                              <div
                                className={`h-full rounded-full ${m.score >= 80 ? 'bg-green-400' : m.score >= 65 ? 'bg-amber-400' : 'bg-orange-400'}`}
                                style={{ width: `${m.score}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                      <div>
                        <div className="text-white/60 text-xs font-medium mb-2">Thumbnail recommendations</div>
                        <div className="space-y-2">
                          {report.thumbnailAnalysis.suggestions.map((s, i) => (
                            <div key={i} className="flex items-start gap-2 text-sm text-white/70">
                              <CheckCircle size={14} className="text-green-400 flex-shrink-0 mt-0.5" />
                              {s}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* CAPTION AI TAB */}
            {activeTab === 'Caption AI' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Original */}
                  <div className="bg-white/5 border border-red-500/20 rounded-3xl p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <AlertTriangle size={16} className="text-red-400" />
                      <h3 className="text-white font-bold">Original Caption</h3>
                      <span className="ml-auto px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 text-xs font-bold">CTA: {report.captionAnalysis.callToActionStrength}%</span>
                    </div>
                    <div className="p-4 rounded-xl bg-black/30 text-white/70 text-sm leading-relaxed whitespace-pre-line">
                      {report.captionAnalysis.originalCaption}
                    </div>
                    <div className="mt-4 space-y-2">
                      <div className="text-white/50 text-xs font-medium mb-2">Issues detected:</div>
                      {report.captionAnalysis.issues.map((issue, i) => (
                        <div key={i} className="flex items-start gap-2 text-sm text-red-300/80">
                          <span className="text-red-400 mt-0.5">✗</span>
                          {issue}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Optimized */}
                  <div className="bg-white/5 border border-green-500/20 rounded-3xl p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <CheckCircle size={16} className="text-green-400" />
                      <h3 className="text-white font-bold">AI-Optimized Caption</h3>
                      <span className="ml-auto px-2 py-0.5 rounded-full bg-green-500/20 text-green-400 text-xs font-bold">CTA: 91%</span>
                    </div>
                    <div className="p-4 rounded-xl bg-black/30 text-white text-sm leading-relaxed whitespace-pre-line">
                      {report.captionAnalysis.optimizedCaption}
                    </div>
                    <button
                      onClick={copyCaption}
                      className={`mt-4 w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all ${
                        copiedCaption
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-purple-600/80 hover:bg-purple-600 text-white'
                      }`}
                    >
                      {copiedCaption ? <><CheckCircle size={15} /> Copied!</> : <><Copy size={15} /> Copy Optimized Caption</>}
                    </button>
                  </div>
                </div>

                {/* Improvements */}
                <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
                  <h3 className="text-white font-bold text-lg mb-4">Caption Improvements Applied</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {report.captionAnalysis.improvements.map((imp, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-white/5">
                        <div className="w-6 h-6 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center flex-shrink-0 text-xs font-bold">
                          {i + 1}
                        </div>
                        <span className="text-white/70 text-sm">{imp}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Strength Meter */}
                <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
                  <h3 className="text-white font-bold mb-4">Call-to-Action Strength</h3>
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <div className="flex justify-between text-xs text-white/50 mb-2">
                        <span>Original: {report.captionAnalysis.callToActionStrength}%</span>
                        <span className="text-green-400">Optimized: 91%</span>
                      </div>
                      <div className="h-3 bg-white/10 rounded-full overflow-hidden relative">
                        <div className="absolute inset-0 flex">
                          <motion.div
                            className="h-full bg-red-400 rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${report.captionAnalysis.callToActionStrength}%` }}
                            transition={{ duration: 1 }}
                          />
                        </div>
                      </div>
                      <div className="h-3 bg-white/10 rounded-full overflow-hidden mt-2 relative">
                        <motion.div
                          className="h-full bg-green-400 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: '91%' }}
                          transition={{ duration: 1, delay: 0.3 }}
                        />
                      </div>
                    </div>
                    <div className="text-4xl font-black text-green-400">+{91 - report.captionAnalysis.callToActionStrength}%</div>
                  </div>
                </div>
              </div>
            )}

            {/* HASHTAGS & AUDIO TAB */}
            {activeTab === 'Hashtags & Audio' && (
              <div className="space-y-6">
                {/* Hashtags */}
                <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
                  <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                    <Hash size={18} className="text-purple-400" />
                    Trending Hashtags for Your Niche
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {report.trendingHashtags.map((tag, i) => (
                      <motion.div
                        key={tag.tag}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.06 }}
                        className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors group"
                      >
                        <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                          <Hash size={16} className="text-purple-400" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-white font-semibold text-sm">{tag.tag}</div>
                          <div className="flex items-center gap-3 mt-1">
                            <span className="text-white/40 text-xs">{tag.volume} posts</span>
                            <span className="text-green-400 text-xs flex items-center gap-0.5">
                              <TrendingUp size={10} />+{tag.growth}%
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <div className={`text-xs font-bold ${tag.relevanceScore >= 90 ? 'text-green-400' : 'text-amber-400'}`}>
                            {tag.relevanceScore}% match
                          </div>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${
                            tag.platform === 'TikTok' ? 'bg-pink-500/20 text-pink-400' :
                            tag.platform === 'Instagram' ? 'bg-purple-500/20 text-purple-400' :
                            'bg-red-500/20 text-red-400'
                          }`}>
                            {tag.platform}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Trending Audio */}
                <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
                  <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                    <Music size={18} className="text-pink-400" />
                    Trending Audio Recommendations
                  </h3>
                  <div className="space-y-3">
                    {report.trendingAudio.map((audio, i) => (
                      <motion.div
                        key={audio.title}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors"
                      >
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500/30 to-purple-500/30 flex items-center justify-center flex-shrink-0">
                          <Music size={20} className="text-pink-400" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-white font-semibold text-sm truncate">{audio.title}</div>
                          <div className="text-white/50 text-xs">{audio.artist}</div>
                          <div className="flex items-center gap-3 mt-1">
                            <span className="text-white/40 text-xs">{audio.bpm} BPM</span>
                            <span className="text-white/40 text-xs">· {audio.mood}</span>
                            <span className="text-white/40 text-xs">· {audio.usageCount} uses</span>
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-1 flex-shrink-0">
                          <span className="text-green-400 text-xs font-bold flex items-center gap-1">
                            <TrendingUp size={10} />+{audio.growth}%
                          </span>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${
                            audio.platform === 'TikTok' ? 'bg-pink-500/20 text-pink-400' :
                            audio.platform === 'Instagram' ? 'bg-purple-500/20 text-purple-400' :
                            'bg-red-500/20 text-red-400'
                          }`}>
                            {audio.platform}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* COMPETITORS TAB */}
            {activeTab === 'Competitors' && (
              <div className="space-y-6">
                <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center gap-3">
                  <Users size={16} className="text-blue-400 flex-shrink-0" />
                  <p className="text-blue-300 text-sm">
                    Analyzing top viral content in your category. Learn what's working for creators with 10M+ views.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {report.competitors.map((comp, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden"
                    >
                      <div className="relative">
                        <img
                          src={comp.thumbnail}
                          alt={comp.title}
                          className="w-full h-40 object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                        <div className="absolute bottom-3 left-3 right-3">
                          <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-xs font-bold mb-2 ${
                            comp.platform === 'TikTok' ? 'bg-pink-500/80 text-white' :
                            comp.platform === 'Instagram' ? 'bg-purple-500/80 text-white' :
                            'bg-red-500/80 text-white'
                          }`}>
                            {comp.platform}
                          </div>
                        </div>
                        <div className="absolute top-3 right-3 px-2 py-1 rounded-lg bg-black/60 text-white text-xs font-bold">
                          Score: {comp.viralScore}
                        </div>
                      </div>
                      <div className="p-5 space-y-4">
                        <div>
                          <h4 className="text-white font-semibold text-sm leading-tight mb-1">{comp.title}</h4>
                          <div className="text-white/50 text-xs">{comp.creator}</div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1 text-white/60 text-xs">
                            <Eye size={12} /> {comp.views}
                          </div>
                          <div className="flex items-center gap-1 text-white/60 text-xs">
                            <Heart size={12} /> {comp.likes}
                          </div>
                        </div>
                        <div>
                          <div className="text-white/50 text-xs font-medium mb-2">Hook strategies used:</div>
                          <div className="flex flex-wrap gap-1">
                            {comp.hooks.map(h => (
                              <span key={h} className="px-2 py-0.5 rounded-lg bg-purple-500/20 text-purple-300 text-xs">{h}</span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <div className="text-white/50 text-xs font-medium mb-2">What made it viral:</div>
                          <div className="space-y-1">
                            {comp.whatWorked.map((w, j) => (
                              <div key={j} className="flex items-start gap-2 text-xs text-white/60">
                                <CheckCircle size={12} className="text-green-400 flex-shrink-0 mt-0.5" />
                                {w}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* ACTION PLAN TAB */}
            {activeTab === 'Action Plan' && (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/20">
                  <p className="text-purple-300 text-sm flex items-center gap-2">
                    <Target size={16} />
                    <span>Fix these issues in priority order. Each improvement shows estimated additional reach.</span>
                  </p>
                </div>

                {report.improvements.map((imp, i) => {
                  const cfg = priorityConfig[imp.priority];
                  const isExpanded = expandedImprovement === i;
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.07 }}
                      className={`border rounded-2xl overflow-hidden transition-all ${
                        imp.priority === 'Critical' ? 'border-red-500/30' :
                        imp.priority === 'High' ? 'border-orange-500/30' :
                        imp.priority === 'Medium' ? 'border-yellow-500/30' :
                        'border-blue-500/30'
                      }`}
                    >
                      <button
                        onClick={() => setExpandedImprovement(isExpanded ? null : i)}
                        className="w-full p-5 flex items-center gap-4 text-left hover:bg-white/5 transition-colors"
                      >
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${cfg.color.split(' ')[0]}`}>
                          <span className={cfg.color.split(' ')[2]}>{cfg.icon}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`text-xs font-bold ${cfg.color.split(' ')[2]}`}>{imp.priority}</span>
                            <span className="text-white/40 text-xs">·</span>
                            <span className="text-white/50 text-xs">{imp.category}</span>
                          </div>
                          <div className="text-white font-medium text-sm">{imp.issue}</div>
                        </div>
                        <div className="flex items-center gap-3 flex-shrink-0">
                          <div className="text-right">
                            <div className="text-green-400 font-bold text-sm">+{imp.estimatedImpact}%</div>
                            <div className="text-white/30 text-xs">more reach</div>
                          </div>
                          {isExpanded ? <ChevronUp size={16} className="text-white/40" /> : <ChevronDown size={16} className="text-white/40" />}
                        </div>
                      </button>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="px-5 pb-5 pt-0">
                              <div className="pt-4 border-t border-white/10">
                                <div className="text-white/50 text-xs font-medium mb-2">How to fix it:</div>
                                <div className="p-3 rounded-xl bg-green-500/10 border border-green-500/20 text-green-300 text-sm">
                                  {imp.fix}
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}

                {/* Total Impact */}
                <div className="p-6 rounded-3xl bg-gradient-to-r from-purple-900/40 to-pink-900/20 border border-purple-500/20 text-center">
                  <div className="text-white/60 text-sm mb-2">Fix all issues to unlock total estimated impact</div>
                  <div className="text-5xl font-black text-white mb-1">
                    +{report.improvements.reduce((acc, i) => acc + i.estimatedImpact, 0)}%
                  </div>
                  <div className="text-purple-400 font-medium">additional reach potential</div>
                  <div className="mt-4 text-white/40 text-sm">
                    From {report.predictedReach.realistic} → <span className="text-white">{report.predictedReach.optimistic}</span>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Fixed Bottom Bar */}
      <div className="sticky bottom-0 bg-[#0a0a1a]/95 backdrop-blur-xl border-t border-white/10 py-4 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6 text-white/40 text-xs">
            <span className="flex items-center gap-1"><Eye size={12} /> {report.predictedReach.realistic} est. reach</span>
            <span className="flex items-center gap-1"><Flame size={12} className="text-orange-400" /> {report.predictedReach.viralProbability}% viral probability</span>
            <span className="flex items-center gap-1"><Clock size={12} /> Goes viral in {report.predictedReach.timeToViral}</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 text-white/70 hover:text-white text-sm font-medium transition-all">
              <Share2 size={14} />
              Share Report
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 text-white/70 hover:text-white text-sm font-medium transition-all">
              <Bookmark size={14} />
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


