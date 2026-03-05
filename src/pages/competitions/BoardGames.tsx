import { Link } from "react-router-dom";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const highlights = ["Strategic thinking & logical reasoning", "Supervised, structured play", "Multiple game categories", "Fair matchmaking by grade", "Trophies & certificates for winners"];

const BoardGames = () => (
  <>
    <section className="bg-primary py-16">
      <div className="container">
        <Link to="/competitions" className="mb-4 inline-flex items-center gap-1 text-sm text-primary-foreground/70 hover:text-primary-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to Competitions
        </Link>
        <h1 className="text-3xl font-bold text-primary-foreground md:text-5xl">
          Board Games <span className="text-accent">Championship</span>
        </h1>
        <p className="mt-4 max-w-xl text-primary-foreground/70">
          Strategic board game competitions testing logical thinking, patience, and decision-making for Grades 3–8.
        </p>
      </div>
    </section>

    <section className="py-16">
      <div className="container max-w-2xl">
        <h2 className="mb-6 text-2xl font-bold font-display">Overview</h2>
        <ul className="space-y-3">
          {highlights.map((h, i) => (
            <li key={i} className="flex items-start gap-2 text-sm"><CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {h}</li>
          ))}
        </ul>
        <div className="mt-8 rounded-lg bg-muted p-6">
          <h3 className="mb-2 font-semibold font-display">Structure</h3>
          <p className="text-sm text-muted-foreground">Participants are grouped by grade. Each group plays multiple rounds in a Swiss-style or knockout format, depending on attendance. Games include Chess, Othello, and other strategic board games.</p>
        </div>
        <Button size="lg" asChild className="mt-8 w-full">
          <Link to="/register?event=3">Register for Board Games</Link>
        </Button>
      </div>
    </section>
  </>
);

export default BoardGames;
