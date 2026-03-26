import { Download, Cpu, Search, Bell } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
  {
    step: "01",
    title: "Input Analysis",
    description: "User input is captured and prepared for processing",
    icon: <Download className="text-primary" size={28} />,
  },
  {
    step: "02",
    title: "AI Detection",
    description: "ML models detect scams, toxicity, and threats",
    icon: <Cpu className="text-primary" size={28} />,
  },
  {
    step: "03",
    title: "Risk Scoring",
    description: "System assigns Low, Medium, High risk levels",
    icon: <Search className="text-primary" size={28} />,
  },
  {
    step: "04",
    title: "Real-Time Alert",
    description: "Instant alerts help users stay safe",
    icon: <Bell className="text-accent-secondary" size={28} />,
  },
];

export default function SolutionSection() {
  return (
    <section id="solution" className="py-24 px-6 bg-bg relative overflow-hidden transition-colors duration-300">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 blur-[100px] rounded-full -mr-20 -mt-20" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="section-subtitle">System Overview</span>
          <h2 className="section-title">AI-POWERED SOLUTION</h2>
          <p className="mt-4 max-w-xl mx-auto text-foreground/50 text-sm leading-relaxed">
            AI Guardian acts as a real-time intelligent security layer that detects 
            cyber threats, scams, and harmful content before they impact users.
          </p>
        </motion.div>

        {/* Steps Grid */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            visible: { transition: { staggerChildren: 0.15 } }
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {steps.map((step) => (
            <motion.div 
              key={step.step}
              variants={{
                hidden: { opacity: 0, scale: 0.95 },
                visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } }
              }}
              whileHover={{ y: -5 }}
              className="relative group glass-card p-8 h-full border border-border/10 hover:border-primary/20 transition-all"
            >
              <div className="flex justify-between items-start mb-6">
                <div className={`p-4 rounded-xl border transition-all ${step.step === "04" ? "bg-accent-secondary/5 border-accent-secondary/10" : "bg-primary/5 border-primary/10"}`}>
                  {step.icon}
                </div>
                <span className={`text-foreground/[0.05] text-4xl font-black font-['Orbitron'] group-hover:opacity-100 transition-colors ${step.step === "04" ? "group-hover:text-accent-secondary/10" : "group-hover:text-primary/10"}`}>
                  {step.step}
                </span>
              </div>
              <h3 className={`text-lg font-bold mb-3 tracking-wide text-foreground transition-colors uppercase font-['Orbitron'] ${step.step === "04" ? "group-hover:text-accent-secondary" : "group-hover:text-primary"}`}>
                {step.title}
              </h3>
              <p className="text-foreground/45 text-[11px] leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
