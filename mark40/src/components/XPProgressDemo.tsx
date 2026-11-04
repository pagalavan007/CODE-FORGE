import { motion } from "framer-motion";
import { Zap, Flame, Award } from "lucide-react";

const XPProgressDemo = () => {
  return (
    <section className="py-24 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="font-mono text-xs text-primary tracking-widest uppercase">Your Progress</span>
            <h2 className="mt-3 text-4xl font-extrabold text-foreground tracking-tight">
              Track Every Skill You Build
            </h2>
            <p className="mt-4 text-muted-foreground max-w-md leading-relaxed">
              Watch your competency grow in real-time. Every mission contributes to 
              your professional profile and portfolio.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-xl border border-border bg-card p-6 space-y-6"
          >
            {/* Profile Header */}
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center text-xl font-bold text-primary font-mono">
                12
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-foreground">Level 12 — Mid Developer</h3>
                  <span className="flex items-center gap-1 text-xs text-streak font-mono">
                    <Flame className="h-3.5 w-3.5" /> 14 day streak
                  </span>
                </div>
                <div className="mt-2 h-2 w-full rounded-full bg-muted overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "68%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="h-full rounded-full xp-gradient"
                  />
                </div>
                <div className="mt-1 flex justify-between text-xs text-muted-foreground font-mono">
                  <span>6,800 XP</span>
                  <span>10,000 XP</span>
                </div>
              </div>
            </div>

            {/* Skill Bars */}
            <div className="space-y-4 pt-2 border-t border-border">
              <h4 className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Core Competencies</h4>
              {[
                { skill: "React & Component Architecture", pct: 85, color: "180 100% 50%" },
                { skill: "TypeScript & Type Safety", pct: 72, color: "270 80% 60%" },
                { skill: "API Design & Integration", pct: 58, color: "120 70% 50%" },
                { skill: "Testing & Quality Assurance", pct: 41, color: "45 100% 55%" },
              ].map((s) => (
                <div key={s.skill}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-foreground font-medium">{s.skill}</span>
                    <span className="text-muted-foreground font-mono text-xs">{s.pct}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: `hsl(${s.color})` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Badges */}
            <div className="flex items-center gap-3 pt-2 border-t border-border">
              <Award className="h-4 w-4 text-xp" />
              <span className="text-xs text-muted-foreground">Recently earned:</span>
              {["API Master", "Bug Hunter", "Code Reviewer"].map((badge) => (
                <span key={badge} className="rounded-md bg-primary/10 border border-primary/20 px-2 py-0.5 text-xs font-mono text-primary">
                  {badge}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default XPProgressDemo;
