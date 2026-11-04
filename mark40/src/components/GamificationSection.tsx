import { motion } from "framer-motion";
import { Flame, Trophy, Swords, GitBranch, Medal, TrendingUp } from "lucide-react";

const features = [
  {
    icon: Swords,
    title: "Scenario-Based Missions",
    description: "Tackle real workplace challenges — debug production code, design APIs, or ship a feature under a deadline.",
    color: "180 100% 50%",
  },
  {
    icon: GitBranch,
    title: "Skill Trees",
    description: "Unlock abilities in branching paths. Specialize in what excites you while building a complete skillset.",
    color: "270 80% 60%",
  },
  {
    icon: Trophy,
    title: "XP & Leveling",
    description: "Earn experience for every mission. Level up from Junior to Staff Engineer across your career path.",
    color: "45 100% 55%",
  },
  {
    icon: Flame,
    title: "Daily Streaks",
    description: "Maintain your coding streak for bonus XP multipliers. Consistency builds mastery.",
    color: "15 95% 55%",
  },
  {
    icon: Medal,
    title: "Portfolio Generation",
    description: "Completed missions become portfolio pieces — proof of applied skills for employers.",
    color: "120 70% 50%",
  },
  {
    icon: TrendingUp,
    title: "Industry Benchmarks",
    description: "Compare your skills against real job requirements. Know exactly where you stand.",
    color: "280 80% 55%",
  },
];

const GamificationSection = () => {
  return (
    <section className="py-24 px-6 gradient-mesh">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-mono text-xs text-primary tracking-widest uppercase">How It Works</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-extrabold text-foreground tracking-tight">
            Learn Like You'll Work
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            No passive tutorials. Every mission simulates real industry scenarios with immediate, auto-generated feedback.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-xl border border-border bg-card/60 p-6 backdrop-blur-sm transition-colors hover:border-primary/20"
            >
              <div
                className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg"
                style={{ backgroundColor: `hsl(${f.color} / 0.1)` }}
              >
                <f.icon className="h-5 w-5" style={{ color: `hsl(${f.color})` }} />
              </div>
              <h3 className="text-base font-bold text-foreground mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GamificationSection;
