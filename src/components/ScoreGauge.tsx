import { motion } from 'framer-motion';

interface ScoreGaugeProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  showLabel?: boolean;
}

const getScoreColor = (score: number) => {
  if (score >= 80) return { stroke: '#22c55e', text: 'text-green-400', bg: 'from-green-500 to-emerald-400', label: 'Excellent' };
  if (score >= 65) return { stroke: '#f59e0b', text: 'text-amber-400', bg: 'from-amber-500 to-yellow-400', label: 'Good' };
  if (score >= 45) return { stroke: '#f97316', text: 'text-orange-400', bg: 'from-orange-500 to-amber-400', label: 'Average' };
  return { stroke: '#ef4444', text: 'text-red-400', bg: 'from-red-500 to-rose-400', label: 'Weak' };
};

const sizes = {
  sm: { r: 32, cx: 40, cy: 40, viewBox: '0 0 80 80', fontSize: 'text-lg', strokeW: 5 },
  md: { r: 52, cx: 64, cy: 64, viewBox: '0 0 128 128', fontSize: 'text-3xl', strokeW: 7 },
  lg: { r: 72, cx: 90, cy: 90, viewBox: '0 0 180 180', fontSize: 'text-5xl', strokeW: 9 },
};

export default function ScoreGauge({ score, size = 'md', label, showLabel = true }: ScoreGaugeProps) {
  const colors = getScoreColor(score);
  const s = sizes[size];
  const circumference = 2 * Math.PI * s.r;
  const dashOffset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative">
        <svg
          viewBox={s.viewBox}
          className={size === 'lg' ? 'w-44 h-44' : size === 'md' ? 'w-32 h-32' : 'w-20 h-20'}
        >
          {/* Background circle */}
          <circle
            cx={s.cx}
            cy={s.cy}
            r={s.r}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth={s.strokeW}
          />
          {/* Progress circle */}
          <motion.circle
            cx={s.cx}
            cy={s.cy}
            r={s.r}
            fill="none"
            stroke={colors.stroke}
            strokeWidth={s.strokeW}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: dashOffset }}
            transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
            transform={`rotate(-90 ${s.cx} ${s.cy})`}
            style={{
              filter: `drop-shadow(0 0 8px ${colors.stroke})`,
            }}
          />
          {/* Score Text */}
          <text
            x={s.cx}
            y={s.cy + (size === 'lg' ? 8 : size === 'md' ? 6 : 4)}
            textAnchor="middle"
            className={`fill-white font-black ${s.fontSize}`}
            style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 900 }}
            fontSize={size === 'lg' ? 36 : size === 'md' ? 24 : 16}
            fontWeight="900"
            fill="white"
          >
            {score}
          </text>
        </svg>
      </div>
      {showLabel && (
        <div className="text-center">
          {label && <div className="text-white/60 text-xs mb-0.5">{label}</div>}
          <div className={`text-xs font-bold ${colors.text}`}>{colors.label}</div>
        </div>
      )}
    </div>
  );
}
