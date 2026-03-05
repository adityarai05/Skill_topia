import React from "react";
import { motion } from "framer-motion";

const BeeMascot: React.FC<{ happy?: boolean }> = ({ happy }) => {
  const fly = {
    animate: {
      x: [0, -8, 8, 0],
      y: [0, -6, -2, 0],
      rotate: [0, -4, 4, 0],
      transition: { duration: 2.2, repeat: Infinity, ease: "easeInOut" as const },
    },
  };

  return (
    <motion.div className="absolute right-6 top-8 w-24 h-24" variants={fly} animate="animate">
      <div className="relative w-full h-full">
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <defs>
            <linearGradient id="beeGradient" x1="0" x2="1">
              <stop offset="0%" stopColor="#FFD54F" />
              <stop offset="100%" stopColor="#FFB74D" />
            </linearGradient>
          </defs>
          <g>
            <ellipse cx="38" cy="64" rx="18" ry="12" fill="url(#beeGradient)" />
            <ellipse cx="62" cy="64" rx="18" ry="12" fill="#fff" opacity="0.9" />
            <rect x="44" y="54" width="18" height="20" rx="9" fill="#000" />
            <circle cx="38" cy="56" r="6" fill="#000" />
            <circle cx="62" cy="56" r="6" fill="#000" />
            <circle cx="50" cy="44" r="8" fill="#000" />
          </g>
        </svg>
        {happy && <div className="absolute left-0 top-0 text-sm font-bold text-yellow-500">🎉</div>}
      </div>
    </motion.div>
  );
};

export default BeeMascot;
