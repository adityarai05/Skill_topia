import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const rounds = [
  { title: "Confidence Round", desc: "Simple words, 1 per student, no elimination — warm-up & confidence building.", all: true },
  { title: "Speed Round", desc: "Timed spelling, moderate difficulty. Incorrect answers lead to elimination.", all: false },
  { title: "Challenge Round", desc: "Advanced vocabulary. Progressive difficulty with structured elimination.", all: false },
  { title: "Championship Round", desc: "Top spellers compete head-to-head for the final ranking.", all: false },
];

const requirements = ["Word list sheets for each round", "Microphone & speaker system", "Trained supervisors & judges panel", "Scoreboard display", "Certificates & trophies"];

const SpellBee = () => (
  <>
    <section className="bg-primary py-16">
      <div className="container">
        <Link to="/competitions" className="mb-4 inline-flex items-center gap-1 text-sm text-primary-foreground/70 hover:text-primary-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to Competitions
        </Link>
        <h1 className="text-3xl font-bold text-primary-foreground md:text-5xl">
          Spell Bee <span className="text-accent">Championship</span>
        </h1>
        <p className="mt-4 max-w-xl text-primary-foreground/70">
          A structured spelling competition with progressive rounds designed to build vocabulary and confidence for Grades 1–5.
        </p>
      </div>
    </section>

    <section className="py-16">
      <div className="container grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className="mb-6 text-2xl font-bold font-display">Round <span className="text-accent">Structure</span></h2>
          <div className="space-y-4">
            {rounds.map((r, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="rounded-lg border border-border p-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold font-display">Round {i + 1} — {r.title}</h3>
                  {r.all && <span className="rounded bg-accent/10 px-2 py-0.5 text-xs font-semibold text-accent">All Students</span>}
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{r.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-6 text-2xl font-bold font-display">Requirements & <span className="text-accent">Rules</span></h2>
          <ul className="space-y-3">
            {requirements.map((r, i) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {r}
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-lg bg-muted p-6">
            <h3 className="mb-2 font-semibold font-display">Safety Measures</h3>
            <p className="text-sm text-muted-foreground">All rounds are supervised by trained staff. Parents may observe. Fair, rubric-based scoring ensures transparency.</p>
          </div>

          <Button size="lg" asChild className="mt-8 w-full">
            <Link to="/register?event=1">Register for Spell Bee</Link>
          </Button>
        </div>
      </div>
    </section>
  </>
);

export default SpellBee;
