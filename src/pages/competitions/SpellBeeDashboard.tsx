import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useRegistration } from "@/contexts/RegistrationContext";

const SpellBeeDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user, getRegistrationForCompetition } = useRegistration();

  // For now competition id is 1 (from events.ts)
  const registration = getRegistrationForCompetition("1");

  const studentName = registration?.studentName || user?.name || "Friend";
  const grade = registration?.grade || user?.grade || "-";

  // default words per round (admins can change later)
  const totalWords = 10;

  return (
    <section className="py-12">
      <div className="container max-w-3xl text-center">
        <h1 className="text-4xl md:text-5xl font-bold">Welcome, {studentName}!</h1>
        <p className="mt-2 text-lg text-muted-foreground">Selected grade: <strong>{grade}</strong></p>

        <div className="mt-8 rounded-lg bg-muted p-6">
          <h2 className="text-2xl font-semibold">Spell Bee — Quick Overview</h2>
          <p className="mt-2 text-sm text-muted-foreground">An exciting journey through words: build vocabulary, pronunciation, and confidence.</p>
          <ul className="mt-4 text-left list-disc list-inside space-y-2">
            <li>Grade-based difficulty (1–2 Beginner, 3–5 Intermediate, 6–7 Advanced)</li>
            <li>Timed rounds with friendly voice guidance</li>
            <li>+10 points per correct answer, +5 quick-answer bonus</li>
          </ul>

          <div className="mt-6 flex items-center justify-center gap-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-accent">{totalWords}</p>
              <p className="text-sm text-muted-foreground">Total words</p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Button size="lg" onClick={() => navigate(`/competitions/spell-bee-bangalore/spell`)}>
              Start Spell Bee
            </Button>
            <Button variant="outline" size="lg" onClick={() => navigate(`/competitions/spell-bee-bangalore/leaderboard`)}>
              View Leaderboard
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpellBeeDashboard;
