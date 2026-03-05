import React from "react";
import { motion } from "framer-motion";

interface Props {
  index: number;
  total: number;
}

const GameTopBar: React.FC<Props> = ({ index, total }) => {
  const percent = ((index + 1) / total) * 100;
  return (
    <div className="mb-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="rounded-full bg-yellow-100 px-3 py-1 text-sm font-semibold shadow-sm">⭐ Question {index + 1} of {total}</div>
      </div>

      <div className="w-56">
        <div className="h-3 w-full rounded-full bg-[hsl(var(--muted))] overflow-hidden">
          <motion.div
            className="h-3 bg-gradient-to-r from-[hsl(var(--gold))] to-[hsl(var(--accent))]"
            initial={{ width: 0 }}
            animate={{ width: `${percent}%` }}
            transition={{ duration: 0.6 }}
          />
        </div>
      </div>
    </div>
  );
};

export default GameTopBar;
