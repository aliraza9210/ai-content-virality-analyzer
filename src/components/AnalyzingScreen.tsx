import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Zap, Search, TrendingUp, Hash, Music } from 'lucide-react';

const steps = [
  { icon: <Brain size={20} />, label: 'Processing content with AI vision model...', color: 'text-purple-400' },
  { icon: <Zap size={20} />, label: 'Analyzing hook strength in first 3 seconds...', color: 'text-pink-400' },
  { icon: <TrendingUp size={20} />, label: 'Calculating pacing and retention curve...', color: 'text-orange-400' },
  { icon: <Search size={20} />, label: 'Scanning competitor content database...', color: 'text-blue-400' },
  { icon: <Hash size={20} />, label: 'Finding trending hashtags for your niche...', color: 'text-green-400' },
  { icon: <Music size={20} />, label: 'Matching trending audio to your content...', color: 'text-yellow-400' },
];

interface AnalyzingScreenProps {
  onComplete: () => void;
}

export default function AnalyzingScreen({ onComplete }: AnalyzingScreenProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const stepDuration = 600;
    const totalDuration = steps.length * stepDuration;

    const interval = setInterval(() => {
      setProgress(prev => {
        const next = prev + (100 / (totalDuration / 50));
        return Math.min(next, 98);
      });
    }, 50);

    steps.forEach((_, i) => {
      setTimeout(() => {
        setCurrentStep(i);
        setCompletedSteps(prev => [...prev, i - 1]);
      }, i * stepDuration);
    });

    setTimeout(() => {
      setProgress(100);
      setCompletedSteps(steps.map((_, i) => i));
      setTimeout(onComplete, 500);
    }, totalDuration + 200);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="min-h-screen bg-[#0a0a1a] flex items-center justify-center px-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
      <div className="w-full max-w-lg">
        {/* Animated Logo */}
        <div className="text-center mb-12">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center shadow-[0_0_60px_rgba(168,85,247,0.5)]"
          >
            <Zap size={36} className="text-white" />
          </motion.div>
          <h2 className="text-3xl font-black text-white mb-2">Analyzing Your Content</h2>
          <p className="text-white/50">Our AI is running deep virality analysis...</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-10">
          <div className="flex justify-between text-white/50 text-sm mb-2">
            <span>Processing</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 rounded-full"
              style={{ width: `${progress}%` }}
              transition={{ ease: 'linear' }}
            />
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-3">
          {steps.map((step, i) => {
            const isCompleted = completedSteps.includes(i);
            const isCurrent = currentStep === i && !isCompleted;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: i <= currentStep ? 1 : 0.3, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 ${
                  isCurrent ? 'bg-white/10 border border-white/20' : 'bg-transparent'
                }`}
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  isCompleted ? 'bg-green-500/20' : isCurrent ? 'bg-white/10' : 'bg-white/5'
                }`}>
                  {isCompleted ? (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="text-green-400 text-sm"
                    >
                      ✓
                    </motion.span>
                  ) : (
                    <span className={isCurrent ? step.color : 'text-white/30'}>
                      {step.icon}
                    </span>
                  )}
                </div>
                <span className={`text-sm font-medium ${
                  isCompleted ? 'text-green-400' : isCurrent ? 'text-white' : 'text-white/30'
                }`}>
                  {step.label}
                </span>
                {isCurrent && (
                  <motion.div
                    className="ml-auto flex gap-1"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    {[0, 1, 2].map(dot => (
                      <motion.div
                        key={dot}
                        className="w-1.5 h-1.5 rounded-full bg-purple-400"
                        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 0.8, repeat: Infinity, delay: dot * 0.2 }}
                      />
                    ))}
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Fun Facts */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-8 p-4 rounded-2xl bg-white/5 border border-white/10 text-center"
          >
            <p className="text-white/40 text-xs font-medium">
              {[
                '💡 TikTok videos with hooks in the first 1.5s get 72% more completions',
                '📊 Posts with optimized captions see 3x higher engagement rates',
                '🎵 Using trending audio increases reach by up to 400% on TikTok',
                '🏆 Analyzing top 500 viral posts in your category...',
                '#️⃣ Niche hashtags with <500K posts outperform #fyp by 8x',
                '🎬 Videos with 15+ cuts per minute retain 45% more viewers',
              ][currentStep]}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
