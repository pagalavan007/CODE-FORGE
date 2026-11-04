import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Lock, CheckCircle2, Circle, Code2, Globe, Server, Layers, Zap, Trophy, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const pathData: Record<string, {
  title: string; subtitle: string; color: string; icon: any;
  missions: { title: string; xp: number; status: "completed" | "active" | "locked"; type: string }[];
  skills: { name: string; level: number; maxLevel: number }[];
}> = {
  "software-developer": {
    title: "Software Developer", subtitle: "Full Application Engineering", color: "180 100% 50%", icon: Code2,
    missions: [
      { title: "Set Up a Professional Dev Environment", xp: 100, status: "completed", type: "Setup" },
      { title: "Build a CLI Task Manager", xp: 200, status: "completed", type: "Project" },
      { title: "Implement Sorting Algorithms from Scratch", xp: 250, status: "completed", type: "Challenge" },
      { title: "Debug a Production Memory Leak", xp: 300, status: "active", type: "Scenario" },
      { title: "Design a REST API for E-Commerce", xp: 350, status: "locked", type: "Project" },
      { title: "Write Unit Tests for Legacy Code", xp: 200, status: "locked", type: "Challenge" },
      { title: "Conduct a Code Review Session", xp: 150, status: "locked", type: "Collaboration" },
      { title: "Deploy with CI/CD Pipeline", xp: 400, status: "locked", type: "DevOps" },
    ],
    skills: [
      { name: "Problem Solving", level: 4, maxLevel: 5 },
      { name: "Data Structures", level: 3, maxLevel: 5 },
      { name: "System Design", level: 2, maxLevel: 5 },
      { name: "Testing", level: 2, maxLevel: 5 },
      { name: "Version Control", level: 4, maxLevel: 5 },
      { name: "CI/CD", level: 1, maxLevel: 5 },
    ],
  },
  "frontend-developer": {
    title: "Frontend Developer", subtitle: "UI/UX Engineering", color: "270 80% 60%", icon: Globe,
    missions: [
      { title: "Build a Responsive Portfolio Site", xp: 150, status: "completed", type: "Project" },
      { title: "Create an Accessible Form System", xp: 200, status: "completed", type: "Challenge" },
      { title: "Implement a Design System in React", xp: 300, status: "active", type: "Project" },
      { title: "Optimize Core Web Vitals", xp: 250, status: "locked", type: "Performance" },
      { title: "Build a Real-Time Dashboard", xp: 350, status: "locked", type: "Project" },
      { title: "Micro-Frontend Architecture", xp: 400, status: "locked", type: "Architecture" },
    ],
    skills: [
      { name: "HTML & Semantics", level: 5, maxLevel: 5 },
      { name: "CSS Architecture", level: 3, maxLevel: 5 },
      { name: "React", level: 3, maxLevel: 5 },
      { name: "TypeScript", level: 2, maxLevel: 5 },
      { name: "Performance", level: 1, maxLevel: 5 },
      { name: "Accessibility", level: 3, maxLevel: 5 },
    ],
  },
  "backend-developer": {
    title: "Backend Developer", subtitle: "Server & Infrastructure", color: "120 70% 50%", icon: Server,
    missions: [
      { title: "Build a REST API with Authentication", xp: 200, status: "completed", type: "Project" },
      { title: "Design a Database Schema", xp: 250, status: "active", type: "Challenge" },
      { title: "Implement Rate Limiting & Caching", xp: 300, status: "locked", type: "Security" },
      { title: "Build a Message Queue System", xp: 350, status: "locked", type: "Architecture" },
      { title: "Deploy Microservices with Docker", xp: 400, status: "locked", type: "DevOps" },
    ],
    skills: [
      { name: "API Design", level: 3, maxLevel: 5 },
      { name: "Databases", level: 2, maxLevel: 5 },
      { name: "Security", level: 2, maxLevel: 5 },
      { name: "Caching", level: 1, maxLevel: 5 },
      { name: "DevOps", level: 1, maxLevel: 5 },
    ],
  },
  "fullstack-developer": {
    title: "Full Stack Developer", subtitle: "End-to-End Mastery", color: "45 100% 55%", icon: Layers,
    missions: [
      { title: "Build a Full-Stack CRUD App", xp: 250, status: "completed", type: "Project" },
      { title: "Implement OAuth & Session Management", xp: 300, status: "active", type: "Auth" },
      { title: "Real-Time Features with WebSockets", xp: 350, status: "locked", type: "Project" },
      { title: "Build & Deploy a SaaS MVP", xp: 500, status: "locked", type: "Capstone" },
    ],
    skills: [
      { name: "Frontend", level: 3, maxLevel: 5 },
      { name: "Backend", level: 2, maxLevel: 5 },
      { name: "Database", level: 3, maxLevel: 5 },
      { name: "DevOps", level: 1, maxLevel: 5 },
      { name: "Architecture", level: 1, maxLevel: 5 },
    ],
  },
};

const CareerPathPage = () => {
  const { pathId } = useParams<{ pathId: string }>();
  const data = pathData[pathId || ""];

  if (!data) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground">Path not found</h1>
          <Link to="/" className="text-primary mt-4 inline-block">← Back home</Link>
        </div>
      </div>
    );
  }

  const completedMissions = data.missions.filter(m => m.status === "completed").length;
  const totalXP = data.missions.filter(m => m.status === "completed").reduce((s, m) => s + m.xp, 0);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-6xl px-6 pt-28 pb-20">
        {/* Header */}
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8">
          <ArrowLeft className="h-4 w-4" /> All Paths
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <div
              className="flex h-14 w-14 items-center justify-center rounded-xl"
              style={{ backgroundColor: `hsl(${data.color} / 0.1)`, border: `1px solid hsl(${data.color} / 0.3)` }}
            >
              <data.icon className="h-7 w-7" style={{ color: `hsl(${data.color})` }} />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-foreground">{data.title}</h1>
              <p className="text-sm text-muted-foreground font-mono">{data.subtitle}</p>
            </div>
          </div>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5"><Trophy className="h-4 w-4 text-xp" />{totalXP} XP earned</span>
            <span className="flex items-center gap-1.5"><Star className="h-4 w-4" style={{ color: `hsl(${data.color})` }} />{completedMissions}/{data.missions.length} missions</span>
          </div>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-3">
          {/* Missions */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
              <Zap className="h-5 w-5 text-primary" /> Mission Board
            </h2>
            {data.missions.map((m, i) => (
              <motion.div
                key={m.title}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`flex items-center gap-4 rounded-lg border p-4 transition-colors ${
                  m.status === "completed"
                    ? "border-border bg-card/50 opacity-70"
                    : m.status === "active"
                    ? "border-primary/30 bg-primary/5 glow-cyan"
                    : "border-border bg-card/30 opacity-50"
                }`}
              >
                <div className="flex-shrink-0">
                  {m.status === "completed" ? (
                    <CheckCircle2 className="h-6 w-6 text-level" />
                  ) : m.status === "active" ? (
                    <Circle className="h-6 w-6 text-primary animate-pulse-glow" />
                  ) : (
                    <Lock className="h-5 w-5 text-muted-foreground" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-foreground truncate">{m.title}</h3>
                    <span className="flex-shrink-0 rounded-md bg-secondary px-2 py-0.5 text-[10px] font-mono text-secondary-foreground">
                      {m.type}
                    </span>
                  </div>
                </div>
                <span className="flex-shrink-0 text-xs font-mono text-xp">+{m.xp} XP</span>
                {m.status === "active" && (
                  <Button size="sm" className="flex-shrink-0 bg-primary text-primary-foreground hover:bg-primary/90 text-xs">
                    Start
                  </Button>
                )}
              </motion.div>
            ))}
          </div>

          {/* Skill Tree */}
          <div>
            <h2 className="text-lg font-bold text-foreground mb-4">Skill Tree</h2>
            <div className="rounded-xl border border-border bg-card p-5 space-y-5">
              {data.skills.map((s) => (
                <div key={s.name}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-foreground font-medium">{s.name}</span>
                    <span className="text-muted-foreground font-mono text-xs">Lv.{s.level}/{s.maxLevel}</span>
                  </div>
                  <div className="flex gap-1">
                    {Array.from({ length: s.maxLevel }).map((_, i) => (
                      <div
                        key={i}
                        className="h-2 flex-1 rounded-sm"
                        style={{
                          backgroundColor: i < s.level ? `hsl(${data.color})` : `hsl(${data.color} / 0.1)`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default CareerPathPage;
