import { Link } from "react-router-dom";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = ["Timed MCQ & puzzle rounds", "Individual participation", "Whiteboard problem-solving segment", "Live scoreboard display", "Transparent, rubric-based evaluation"];
const requirements = ["Printed question papers (MCQs + puzzles)", "Whiteboard & markers", "Timer / stopwatch", "Calculator (optional, round-dependent)", "Judges panel & score sheets"];

const MathQuiz = () => (
  <>
    <section className="bg-primary py-16">
      <div className="container">
        <Link to="/competitions" className="mb-4 inline-flex items-center gap-1 text-sm text-primary-foreground/70 hover:text-primary-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to Competitions
        </Link>
        <h1 className="text-3xl font-bold text-primary-foreground md:text-5xl">
          Math Quiz <span className="text-accent">Challenge</span>
        </h1>
        <p className="mt-4 max-w-xl text-primary-foreground/70">
          A competitive, logic-driven quiz combining MCQs and puzzles for Grades 6–8.
        </p>
      </div>
    </section>

    <section className="py-16">
      <div className="container grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className="mb-6 text-2xl font-bold font-display">Format & <span className="text-accent">Features</span></h2>
          <ul className="space-y-3">
            {features.map((f, i) => (
              <li key={i} className="flex items-start gap-2 text-sm"><CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {f}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-6 text-2xl font-bold font-display">Requirements</h2>
          <ul className="space-y-3">
            {requirements.map((r, i) => (
              <li key={i} className="flex items-start gap-2 text-sm"><CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {r}</li>
            ))}
          </ul>
          <Button size="lg" asChild className="mt-8 w-full">
            <Link to="/register?event=2">Register for Math Quiz</Link>
          </Button>
        </div>
      </div>
    </section>
  </>
);

export default MathQuiz;
