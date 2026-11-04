import { motion } from "framer-motion";
import { Terminal, Coffee, Cpu, ArrowRight, BookOpen } from "lucide-react";

const languages = [
  {
    id: "python",
    title: "Python",
    subtitle: "Versatile & Beginner-Friendly",
    icon: Terminal,
    color: "50 80% 55%",
    modules: 36,
    projects: 12,
    level: "Zero → Advanced",
    tags: ["Data Science", "Automation", "Web Dev", "AI/ML"],
    description:
      "From scripting to machine learning — Python is the Swiss Army knife of programming languages.",
  },
  {
    id: "java",
    title: "Java",
    subtitle: "Enterprise & Android",
    icon: Coffee,
    color: "15 85% 55%",
    modules: 40,
    projects: 14,
    level: "Zero → Architect",
    tags: ["OOP", "Spring Boot", "Android", "Enterprise"],
    description:
      "Build scalable enterprise systems and Android apps with the language that powers billions of devices.",
  },
  {
    id: "c",
    title: "C",
    subtitle: "Systems & Foundations",
    icon: Cpu,
    color: "210 70% 55%",
    modules: 32,
    projects: 10,
    level: "Zero → Systems Dev",
    tags: ["Memory Management", "Pointers", "OS Fundamentals", "Embedded"],
    description:
      "Understand how computers truly work — master the language behind operating systems and hardware.",
  },
];

const ProgrammingLanguages = () => {
  return (
    <section id="programming-languages" className="relative py-24 px-6">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-mono text-xs text-primary tracking-widest uppercase">
            Master a Language
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-extrabold text-foreground tracking-tight">
            Programming Languages
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Deep-dive programs designed to take you from zero to production-ready
            in industry-standard languages.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {languages.map((lang, i) => (
            <motion.div
              key={lang.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div
                className="relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:bg-card/80 h-full flex flex-col"
                style={{
                  borderColor: `hsl(${lang.color} / 0.15)`,
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.borderColor = `hsl(${lang.color} / 0.4)`;
                  el.style.boxShadow = `0 0 30px hsl(${lang.color} / 0.08)`;
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.borderColor = `hsl(${lang.color} / 0.15)`;
                  el.style.boxShadow = "none";
                }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: `hsl(${lang.color} / 0.1)`,
                      border: `1px solid hsl(${lang.color} / 0.2)`,
                    }}
                  >
                    <lang.icon
                      className="h-6 w-6"
                      style={{ color: `hsl(${lang.color})` }}
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">
                      {lang.title}
                    </h3>
                    <p className="text-xs text-muted-foreground font-mono">
                      {lang.subtitle}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-4 leading-relaxed flex-1">
                  {lang.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {lang.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md px-2.5 py-1 text-xs font-mono"
                      style={{
                        backgroundColor: `hsl(${lang.color} / 0.08)`,
                        color: `hsl(${lang.color})`,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground border-t border-border pt-4">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1.5">
                      <BookOpen
                        className="h-3.5 w-3.5"
                        style={{ color: `hsl(${lang.color})` }}
                      />
                      {lang.modules} Modules
                    </span>
                    <span>{lang.projects} Projects</span>
                  </div>
                  <span className="font-mono">{lang.level}</span>
                </div>

                <div className="mt-4 flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  Start Learning <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgrammingLanguages;
