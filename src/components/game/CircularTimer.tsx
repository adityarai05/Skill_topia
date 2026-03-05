import React from "react";

interface Props {
  secondsLeft: number;
  totalSeconds: number;
}

const CircularTimer: React.FC<Props> = ({ secondsLeft, totalSeconds }) => {
  const size = 64;
  const stroke = 6;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.max(0, Math.min(1, secondsLeft / totalSeconds));
  const dash = circumference * progress;

  let color = "text-green-500";
  if (progress <= 0.4) color = "text-red-500";
  else if (progress <= 0.7) color = "text-orange-400";

  return (
    <div className="flex items-center gap-3">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <defs>
          <linearGradient id="g1" x1="0%" x2="100%">
            <stop offset="0%" stopColor="rgb(255,205,86)" />
            <stop offset="100%" stopColor="rgb(79,195,247)" />
          </linearGradient>
        </defs>
        <circle cx={size/2} cy={size/2} r={radius} stroke="#f3f4f6" strokeWidth={stroke} fill="none" />
        <circle
          cx={size/2}
          cy={size/2}
          r={radius}
          stroke="url(#g1)"
          strokeWidth={stroke}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={`${dash} ${circumference - dash}`}
          transform={`rotate(-90 ${size/2} ${size/2})`}
        />
        <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fontSize="14" className={`font-semibold ${color}`}>{secondsLeft}s</text>
      </svg>
    </div>
  );
};

export default CircularTimer;
