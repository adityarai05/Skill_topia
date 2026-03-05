import React from "react";
import { useLocation, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const encouragement = (score: number, total: number) => {
  const max = total * 10 + Math.floor(total * 0.5);
  const pct = (score / Math.max(1, max)) * 100;
  if (pct >= 80) return "Buzz-tastic! You're a star speller!";
  if (pct >= 50) return "Great work! Keep practicing and you'll improve even more.";
  return "Nice try — keep reading and trying. Practice makes perfect!";
};

const Stars: React.FC<{ count?: number }> = ({ count = 5 }) => (
  <div className="flex justify-center gap-2">
    {Array.from({ length: count }).map((_, i) => (
      <motion.div key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.08 }} className="text-3xl">⭐</motion.div>
    ))}
  </div>
);

const Confetti: React.FC = () => (
  <div className="confetti pointer-events-none absolute inset-0">
    {/* lightweight CSS confetti placeholders */}
    <div className="absolute left-10 top-20 text-2xl">🎉</div>
    <div className="absolute right-20 top-10 text-2xl">🎊</div>
  </div>
);

const SpellBeeResults: React.FC = () => {
  const { state } = useLocation() as any;
  const score = state?.score ?? 0;
  const total = state?.total ?? 0;
  const answers = state?.answers ?? {};

  const correctCount = Object.values(answers).filter((a: any) => a.correct).length;
  const incorrect = total - correctCount;

  return (
    <section className="py-12 relative">
      <Confetti />
      <div className="container max-w-2xl text-center">
        <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-4xl font-bold">🎉 Celebration</motion.h1>
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.15 }} className="mt-4">
          <p className="text-6xl font-extrabold text-accent">{score}</p>
          <p className="mt-2 text-muted-foreground">Total Correct: {correctCount} • Incorrect: {incorrect}</p>
        </motion.div>

        <div className="mt-6">
          <Stars />
        </div>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="mt-4">{encouragement(score, total)}</motion.p>

        <div className="mt-6 flex gap-4 justify-center">
          <Button asChild>
            <Link to="/competitions">More Competitions</Link>
          </Button>
          <Button variant="outline">Download Certificate</Button>
        </div>
      </div>
    </section>
  );
};

export default SpellBeeResults;
