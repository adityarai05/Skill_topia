import React from "react";
import { motion } from "framer-motion";

const PointsPopup: React.FC<{ points: number }> = ({ points }) => {
  if (!points) return null;
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.8 }}
      animate={{ opacity: 1, y: -20, scale: 1 }}
      exit={{ opacity: 0, y: -40, scale: 0.6 }}
      transition={{ duration: 0.6 }}
      className="absolute left-1/2 top-1/3 -translate-x-1/2 rounded-full bg-yellow-200 px-4 py-2 text-xl font-bold text-yellow-800 shadow-lg"
    >
      +{points}
    </motion.div>
  );
};

export default PointsPopup;
