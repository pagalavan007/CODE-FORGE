import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Code2, Globe, Server, Layers, ArrowRight, Star } from "lucide-react";

const paths = [
  {
    id: "software-developer",
    title: "Software Developer",
    subtitle: "Full Application Engineering",
    icon: Code2,
    color: "180 100% 50%",
    missions: 48,
    skills: 24,
    level: "Beginner → Senior",
    tags: ["Data Structures", "System Design", "Testing", "CI/CD"],
    description: "Master the complete software development lifecycle — from algorithms to deployment pipelines.",
  },
  {
    id: "frontend-developer",
    title: "Frontend Developer",
    subtitle: "UI/UX Engineering",
    icon: Globe,
    color: "270 80% 60%",
    missions: 42,
    skills: 20,
    level: "Beginner → Lead",
    tags: ["React", "TypeScript", "CSS Architecture", "Performance"],
    description: "Build stunning, accessible, and performant user interfaces used by millions.",
  },
  {
    id: "backend-developer",
    title: "Backend Developer",
    subtitle: "Server & Infrastructure",
    icon: Server,
    color: "120 70% 50%",
    missions: 45,
    skills: 22,
    level: "Beginner → Architect",
    tags: ["APIs", "Databases", "Security", "Microservices"],
    description: "Design and scale robust server systems that power enterprise applications.",
  },
  {
    id: "fullstack-developer",
    title: "Full Stack Developer",
    subtitle: "End-to-End Mastery",
    icon: Layers,
    color: "45 100% 55%",
    missions: 56,
    skills: 30,
    level: "Beginner → CTO Track",
    tags: ["Full Pipeline", "DevOps", "Architecture", "Leadership"],
    description: "Command both frontend and backend — the most versatile engineering path.",
  },
];

const CareerPaths = () => {
  return (
    <section id="career-paths" className="relative py-24 px-6">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-mono text-xs text-primary tracking-widest uppercase">Choose Your Specialization</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-extrabold text-foreground tracking-tight">
            Career Paths
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Each path mirrors real industry roles with scenario-based missions, skill progression, and portfolio-building challenges.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {paths.map((path, i) => (
            <motion.div
              key={path.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link to={`/path/${path.id}`} className="group block">
                <div
                  className="relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-opacity-60 hover:bg-card/80"
                  style={{ 
                    borderColor: `hsl(${path.color} / 0.15)`,
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = `hsl(${path.color} / 0.4)`;
                    (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 30px hsl(${path.color} / 0.08)`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = `hsl(${path.color} / 0.15)`;
                    (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
                  }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-lg"
                        style={{ backgroundColor: `hsl(${path.color} / 0.1)`, border: `1px solid hsl(${path.color} / 0.2)` }}
                      >
                        <path.icon className="h-6 w-6" style={{ color: `hsl(${path.color})` }} />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-foreground">{path.title}</h3>
                        <p className="text-xs text-muted-foreground font-mono">{path.subtitle}</p>
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                  </div>

                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{path.description}</p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {path.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md px-2.5 py-1 text-xs font-mono"
                        style={{ backgroundColor: `hsl(${path.color} / 0.08)`, color: `hsl(${path.color})` }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-6 text-xs text-muted-foreground border-t border-border pt-4">
                    <span className="flex items-center gap-1.5">
                      <Star className="h-3.5 w-3.5" style={{ color: `hsl(${path.color})` }} />
                      {path.missions} Missions
                    </span>
                    <span>{path.skills} Skills</span>
                    <span className="font-mono">{path.level}</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CareerPaths;
