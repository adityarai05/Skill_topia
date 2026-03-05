import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { useRegistration } from "@/contexts/RegistrationContext";
import { getWordsForRound, saveLeaderboardEntry } from "@/lib/storage";
import { generateId } from "@/lib/storage";
import GameTopBar from "@/components/game/GameTopBar";
import CircularTimer from "@/components/game/CircularTimer";
import BeeMascot from "@/components/game/BeeMascot";
import PointsPopup from "@/components/game/PointsPopup";
import { AnimatePresence, motion } from "framer-motion";

const gradeToLevel = (grade: number) => {
  if (grade <= 2) return "1-2";
  if (grade <= 5) return "3-5";
  return "6-7";
};

const timeLimitForGrade = (grade: number) => {
  if (grade <= 2) return 25;
  if (grade <= 5) return 18;
  return 12;
};

const SpellBeeGame: React.FC = () => {
  const { getRegistrationForCompetition, getProgressForCompetition, saveCompetitionProgress } = useRegistration();
  const registration = getRegistrationForCompetition("1");
  const progress = getProgressForCompetition("1");
  const navigate = useNavigate();

  const gradeNum = registration ? parseInt(registration.grade || "1", 10) : 1;
  const gradeLevel = gradeToLevel(gradeNum);
  const timeLimit = timeLimitForGrade(gradeNum);

  const WORD_COUNT = 10;

  const [words, setWords] = useState<any[]>([]);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(timeLimit);
  const [replays, setReplays] = useState<Record<string, number>>({});
  const [score, setScore] = useState(0);
  const [answersMap, setAnswersMap] = useState<Record<string, any>>({});
  const [lastGained, setLastGained] = useState(0);
  const [showBuzz, setShowBuzz] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const w = getWordsForRound(gradeLevel, WORD_COUNT);
    setWords(w);
  }, [gradeLevel]);

  useEffect(() => {
    setSecondsLeft(timeLimit);
    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          // auto-submit current
          window.clearInterval(timerRef.current!);
          handleSubmit(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => { if (timerRef.current) window.clearInterval(timerRef.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, words]);

  const playWord = (w: any) => {
    // If audio exists, play it
    if (w.pronunciationAudioURL) {
      const audio = new Audio(w.pronunciationAudioURL);
      audio.play();
      return;
    }

    // Use Web Speech API
    const synth = window.speechSynthesis;
    if (!synth) return;
    const utter = new SpeechSynthesisUtterance(`${w.word}.`);
    utter.rate = 0.9;
    // child friendly voice attempt
    const voices = synth.getVoices();
    const childVoice = voices.find(v => /child|kid|young/i.test(v.name)) || voices[0];
    if (childVoice) utter.voice = childVoice;
    // Repeat twice with slight pause
    synth.cancel();
    synth.speak(utter);
    setTimeout(() => {
      const utter2 = new SpeechSynthesisUtterance(`${w.word}.`);
      utter2.rate = 0.95;
      if (childVoice) utter2.voice = childVoice;
      synth.speak(utter2);
    }, 700);
  };

  const handleReplay = (w: any) => {
    const used = replays[w.id] || 0;
    if (used >= 3) return alert("Replay limit reached for this word.");
    setReplays((r) => ({ ...r, [w.id]: used + 1 }));
    playWord(w);
  };

  const handleSubmit = (auto = false) => {
    if (!words[index]) return;
    const w = words[index];
    const cleaned = (answer || "").toLowerCase().trim();
    const correct = w.word.toLowerCase().trim();

    let gained = 0;
    const halfTime = timeLimit / 2;
    const usedTime = timeLimit - secondsLeft;

    if (!auto && cleaned && cleaned === correct) {
      gained += 10;
      if (usedTime < halfTime) gained += 5;
    } else if (cleaned === correct) {
      gained += 10;
    }

    // store answer
    setAnswersMap((a) => ({ ...a, [w.id]: { answer: cleaned, correct: cleaned === correct, gained, usedTime } }));
    setScore((s) => s + gained);
    if (gained > 0) {
      setLastGained(gained);
      setShowBuzz(true);
      setTimeout(() => setShowBuzz(false), 1200);
    }

    // small delay before next
    setTimeout(() => {
      if (index < words.length - 1) {
        setIndex((i) => i + 1);
        setAnswer("");
      } else {
        finishGame();
      }
    }, 800);
  };

  const finishGame = () => {
    // save progress using registration progress structure
    const now = new Date().toISOString();
    const progressObj = {
      id: `progress-${Date.now()}`,
      competitionId: "1",
      userId: registration?.userId || "user-1",
      taskIndex: index,
      answers: answersMap,
      completed: true,
      score,
      startedAt: now,
      lastUpdatedAt: now,
      completedAt: now
    };

    try { saveCompetitionProgress(progressObj as any); } catch (e) { /* ignore */ }

    // Save leaderboard entry
    try {
      saveLeaderboardEntry({
        id: generateId(),
        competitionId: "1",
        userId: registration?.userId || "user-1",
        studentName: registration?.studentName || "Anonymous",
        grade: registration?.grade || "-",
        score,
        completionTimeMs: 0,
        recordedAt: now
      });
    } catch (e) {}

    navigate(`/competitions/spell-bee-bangalore/results`, { state: { score, total: words.length, answers: answersMap } });
  };

  if (!registration) {
    return <div className="py-24 container text-center">Please register first to access Spell Bee.</div>;
  }

  const current = words[index];

  return (
    <section className="py-12">
      <div className="container max-w-3xl">
        <div className="relative rounded-2xl bg-[hsl(var(--background))]/80 p-6 text-center overflow-hidden">
          <BeeMascot happy={showBuzz} />
          <GameTopBar index={index} total={WORD_COUNT} />

          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-white/80 px-4 py-2 shadow-sm">
                <p className="text-sm font-semibold">Grade: {registration.grade}</p>
              </div>
              <div className="rounded-xl bg-white/80 px-4 py-2 shadow-sm flex items-center gap-2">
                <CircularTimer secondsLeft={secondsLeft} totalSeconds={timeLimit} />
              </div>
            </div>
            <div>
              <div className="text-lg font-bold text-accent">Score: {score}</div>
            </div>
          </div>

          <div className="mt-2">
            <Progress value={((index + 1) / WORD_COUNT) * 100} className="h-3 rounded-full" />
          </div>

          {current ? (
            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-center gap-4">
                <Button size="lg" onClick={() => playWord(current)}>🔊 Hear the Word</Button>
                <Button size="lg" variant="outline" onClick={() => handleReplay(current)}>Replay ({replays[current.id] || 0})</Button>
              </div>

              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-xl rounded-2xl bg-white p-6 text-left shadow-md">
                <div className="flex items-start gap-4">
                  <div className="rounded-full bg-yellow-50 p-3">🐝</div>
                  <div>
                    <div className="rounded-xl bg-[hsl(var(--secondary))/6] p-3 text-sm font-semibold">Meaning</div>
                    <p className="mt-2 text-lg font-semibold">{current.meaning || "—"}</p>
                    <p className="mt-1 text-sm text-muted-foreground">Example: {current.exampleSentence || "—"}</p>
                  </div>
                </div>
              </motion.div>

              <div className="space-y-2">
                <Input value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder="Type the spelling here" />
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">Time left: {secondsLeft}s</p>
                  <div className="flex gap-2">
                    <Button size="lg" onClick={() => handleSubmit(false)}>Submit</Button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <p className="mt-6 text-muted-foreground">Loading words...</p>
          )}

          <AnimatePresence>{showBuzz && <PointsPopup points={lastGained} />}</AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default SpellBeeGame;
