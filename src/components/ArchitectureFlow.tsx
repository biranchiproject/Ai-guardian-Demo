import React from "react";
import { 
  Download, 
  Settings2, 
  Fingerprint, 
  Cpu, 
  Scale, 
  Send,
  ArrowRight,
  ArrowDown
} from "lucide-react";
import { motion } from "framer-motion";

interface FlowStepProps {
  icon: React.ReactNode;
  title: string;
  label: string;
}

const FlowCard: React.FC<FlowStepProps> = ({ icon, title, label }) => {
  return (
    <motion.div 
      variants={{
        hidden: { opacity: 0, x: -40 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } }
      }}
      className="group relative flex flex-col items-center transition-all duration-500 hover:scale-105"
    >
      {/* Glow Effect Background */}
      <div className="absolute inset-0 bg-primary/5 rounded-[12px] blur-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Card Body */}
      <div className="relative z-10 w-full sm:w-[280px] md:w-[200px] h-full p-6 bg-bg-card border border-primary/20 rounded-[12px] flex flex-col items-center text-center shadow-main group-hover:border-primary/60 transition-colors">
        <div className="mb-4 text-primary p-3 bg-primary/5 rounded-lg border border-primary/10 group-hover:shadow-[0_0_15px_rgba(0,255,159,0.4)] transition-all">
          {icon}
        </div>
        <h4 className="text-foreground font-bold text-sm tracking-widest uppercase mb-1 font-['Orbitron']">
          {title}
        </h4>
        <p className="text-foreground/40 text-[10px] font-bold tracking-[0.2em] uppercase">
          {label}
        </p>
      </div>
    </motion.div>
  );
};

const ArchitectureFlow: React.FC = () => {
  const steps = [
    { icon: <Download size={24} />, title: "Input", label: "Data Source" },
    { icon: <Settings2 size={24} />, title: "Preprocessing", label: "Normalization" },
    { icon: <Fingerprint size={24} />, title: "Feature Extraction", label: "Semantics" },
    { icon: <Cpu size={24} />, title: "ML Model", label: "Neural Net" },
    { icon: <Scale size={24} />, title: "Risk Engine", label: "Assesment" },
    { icon: <Send size={24} />, title: "Output", label: "Final Report" },
  ];

  return (
    <section id="architecture-flow" className="py-24 px-6 bg-bg overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-block relative mb-4 px-6 md:px-0">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground tracking-[0.1em] sm:tracking-[0.2em] uppercase font-['Orbitron']">
              SYSTEM FLOW
            </h2>
            <motion.div 
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-[2px] mt-4 w-full bg-primary shadow-[0_0_10px_rgba(0,255,159,0.8)] origin-left" 
            />
          </div>
          <p className="text-foreground/50 text-sm md:text-md tracking-wider max-w-2xl mx-auto">
            AI Guardian processing pipeline for real-time threat detection
          </p>
        </motion.div>

        {/* Pipeline Body */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            visible: { transition: { staggerChildren: 0.15 } }
          }}
          className="flex flex-col md:flex-row items-center justify-center gap-0 md:gap-0"
        >
          {steps.map((step, index) => (
            <React.Fragment key={step.title}>
              {/* Flow Card */}
              <FlowCard {...step} />

              {/* Connector Line/Arrow */}
              {index < steps.length - 1 && (
                <motion.div 
                  variants={{
                    hidden: { opacity: 0, scaleX: 0 },
                    visible: { opacity: 1, scaleX: 1, transition: { duration: 0.4 } }
                  }}
                  className="flex flex-col md:flex-row items-center justify-center py-4 md:py-0 w-full md:w-[60px] relative z-0 origin-left"
                >
                  {/* Desktop Horizontal Line */}
                  <div className="hidden md:block w-full h-[1px] bg-primary/20 relative">
                     <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                        <ArrowRight size={14} className="text-primary/40" />
                     </div>
                  </div>
                  
                  {/* Mobile Vertical Line */}
                  <div className="md:hidden flex flex-col items-center">
                    <div className="h-8 w-[1px] bg-primary/20" />
                    <ArrowDown size={14} className="text-primary/40" />
                  </div>
                </motion.div>
              )}
            </React.Fragment>
          ))}
        </motion.div>

        {/* Bonus Label */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-16 text-center"
        >
          <span className="text-[10px] text-primary font-black tracking-[0.4em] uppercase border border-primary/20 px-6 py-2 rounded-full bg-primary/5">
            Real-time Processing Pipeline
          </span>
        </motion.div>
      </div>
    </section>
  );
};

export default ArchitectureFlow;
