import { Terminal, Database, Cpu, Globe, Layout, Code2, AppWindow, Cloud } from "lucide-react";
import { motion } from "framer-motion";

const techStack = [
  {
    icon: <Terminal className="text-primary" size={24} />,
    name: "Python",
    category: "Language",
    description: "Core language for ML and NLP backend processing.",
  },
  {
    icon: <Database className="text-primary" size={24} />,
    name: "Database",
    category: "Storage",
    description: "Stores logs, threat data, and analysis history",
  },
  {
    icon: <Cpu className="text-primary" size={24} />,
    name: "NLTK",
    category: "NLP Engine",
    description: "Advanced text normalization and semantic processing.",
  },
  {
    icon: <Globe className="text-primary" size={24} />,
    name: "FastAPI",
    category: "Backend",
    description: "High-performance REST API architecture for real-time serving.",
  },
  {
    icon: <Code2 className="text-primary" size={24} />,
    name: "TypeScript",
    category: "Development",
    description: "Strictly typed logic for robust frontend security simulation.",
  },
  {
    icon: <Layout className="text-primary" size={24} />,
    name: "Tailwind CSS",
    category: "Styling",
    description: "Modern, minimalist utility-first design system.",
  },
  {
    icon: <AppWindow className="text-primary" size={24} />,
    name: "React",
    category: "Frontend",
    description: "High-performance component-driven security interface.",
  },
  {
    icon: <Cloud className="text-primary" size={24} />,
    name: "Vite",
    category: "Tooling",
    description: "Next-gen frontend tooling for instant development and builds.",
  },
];

export default function TechStack() {
  return (
    <section id="tech-stack" className="py-24 px-6 bg-bg relative transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="section-subtitle">System Engineering</span>
          <h2 className="section-title">TOOLS & TECHNOLOGIES</h2>
          <p className="mt-4 max-w-lg mx-auto text-foreground/50 text-sm leading-relaxed">
            A carefully curated, performance-optimized tech stack designed 
            to deliver high-accuracy threat intelligence.
          </p>
        </motion.div>

        {/* Tech Grid */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            visible: { transition: { staggerChildren: 0.15 } }
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {techStack.map((tech) => (
            <motion.div
              key={tech.name}
              variants={{
                hidden: { opacity: 0, x: -40 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } }
              }}
              whileHover={{ y: -5 }}
              className="glass-card p-8 group border border-border/10 hover:border-primary/20 transition-all"
            >
              <div className="mb-6 p-4 bg-primary/5 border border-primary/10 rounded-xl w-fit group-hover:border-primary/40 transition-colors">
                 {tech.icon}
              </div>
              <h3 className="text-foreground font-bold tracking-wide text-sm mb-1 uppercase font-['Orbitron'] group-hover:text-primary transition-colors">
                {tech.name}
              </h3>
              <span className="text-primary/80 text-[9px] font-black tracking-widest uppercase block mb-4 border-b border-border/5 pb-2">
                {tech.category}
              </span>
              <p className="text-foreground/50 text-[11px] leading-relaxed">
                {tech.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Version tags */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-12 flex flex-wrap justify-center gap-4"
        >
          {["PYTHON 3.11", "SCIKIT-LEARN 1.4", "FASTAPI 0.110", "REACT 19", "TYPESCRIPT 5.x", "STORAGE ENGINE"].map(
            (v) => (
              <span
                key={v}
                className="text-[9px] px-3 py-1 bg-foreground/5 border border-border/10 text-foreground/40 font-bold tracking-widest rounded-full uppercase"
              >
                {v}
              </span>
            )
          )}
        </motion.div>
      </div>
    </section>
  );
}
