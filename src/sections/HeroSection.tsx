import { Shield, ArrowRight, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import CyberBackground from "../components/CyberBackground";

export default function HeroSection() {
  const [, setLocation] = useLocation();

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    },
  };

  return (
    <section 
      id="hero" 
      className="min-h-screen flex items-center justify-center pt-20 pb-16 px-6 bg-bg relative overflow-hidden transition-colors duration-300"
    >
      {/* Background Animated Cyber Background */}
      <CyberBackground opacity={0.8} />

      {/* Background radial glow overlay */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="hero-radial-glow absolute inset-0 z-0" 
      />

      <motion.div 
        className="max-w-5xl mx-auto text-center relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Pill Badge */}
        <motion.div 
          variants={itemVariants}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 mb-8"
        >
          <Zap size={14} className="text-primary shadow-[0_0_10px_rgba(16,185,129,0.3)] dark:shadow-[0_0_10px_rgba(0,255,159,0.5)]" />
          <span className="text-primary text-[10px] font-black tracking-[0.2em] uppercase">
            AI CYBER SECURITY SYSTEM
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.div variants={itemVariants} className="mb-6 md:mb-8">
          <h1 className="flex flex-col items-center leading-[1.1] sm:leading-[0.9] md:leading-[0.85]">
            <span className="text-2xl sm:text-4xl md:text-7xl font-black text-foreground tracking-tight sm:tracking-tighter uppercase mb-1 sm:mb-2 px-4">
              AI-POWERED
            </span>
            <span className="text-3xl sm:text-5xl md:text-8xl font-black tracking-tight sm:tracking-tighter uppercase text-gradient-neon text-glow-neon pb-2 animate-gradient-slow bg-[length:200%_auto] px-2">
              AI GUARDIAN SYSTEM
            </span>
          </h1>
        </motion.div>

        {/* Subtext */}
        <motion.div variants={itemVariants} className="mb-10 md:mb-12 px-4">
          <p className="text-foreground/60 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed font-medium">
            Transforming digital safety using AI-powered threat detection 
            and real-time analysis through neural-active defense layers.
          </p>
        </motion.div>

        {/* Buttons */}
        <motion.div 
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 sm:gap-6 px-10 sm:px-0"
        >
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setLocation("/demo")}
            className="btn-primary py-3 sm:py-4"
          >
            Explore System <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </motion.button>
          
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => scrollTo("architecture-flow")}
            className="btn-secondary py-3 sm:py-4"
          >
            View Architecture
          </motion.button>
        </motion.div>

        {/* Security Visual */}
        <motion.div 
          variants={itemVariants}
          className="mt-16 sm:mt-20 flex flex-wrap justify-center gap-6 sm:gap-10 opacity-20 px-4"
        >
           {["NEURAL ENGINE", "ACTIVE MITIGATION", "THREAT INTEL"].map(label => (
             <div key={label} className="flex items-center gap-2">
                <Shield size={12} className="text-primary" />
                <span className="text-[8px] sm:text-[9px] font-bold tracking-[0.2em] sm:tracking-[0.3em] text-foreground/40 uppercase whitespace-nowrap">{label}</span>
             </div>
           ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
