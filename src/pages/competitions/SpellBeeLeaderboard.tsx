import React, { useEffect, useState } from "react";
import { getLeaderboardForGrade } from "@/lib/storage";
import { useRegistration } from "@/contexts/RegistrationContext";

const SpellBeeLeaderboard: React.FC = () => {
  const { getRegistrationForCompetition } = useRegistration();
  const registration = getRegistrationForCompetition("1");
  const grade = registration?.grade || "1";
  const [entries, setEntries] = useState<any[]>([]);

  useEffect(() => {
    const list = getLeaderboardForGrade("1", grade);
    setEntries(list);
  }, [grade]);

  return (
    <section className="py-12">
      <div className="container max-w-3xl">
        <h1 className="text-3xl font-bold">Leaderboard — Grade {grade}</h1>
        <div className="mt-6 space-y-3">
          {entries.length === 0 && <p className="text-muted-foreground">No entries yet. Be the first!</p>}
          {entries.map((e, i) => (
            <div key={e.id} className="rounded-lg border p-4 flex items-center justify-between">
              <div>
                <p className="font-semibold">{i + 1}. {e.studentName}</p>
                <p className="text-sm text-muted-foreground">Grade {e.grade}</p>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold">{e.score}</p>
                <p className="text-xs text-muted-foreground">{new Date(e.recordedAt).toLocaleDateString()}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpellBeeLeaderboard;
