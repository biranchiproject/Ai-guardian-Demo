import { motion } from "framer-motion";
import { Shield, Brain, Zap, Globe } from "lucide-react";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section id="about" className="py-24 px-6 bg-bg relative transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.span variants={itemVariants} className="section-subtitle">The Vision</motion.span>
            <motion.h2 variants={itemVariants} className="section-title text-left mb-8">
              PIONEERING THE FUTURE OF <br />
              <span className="text-gradient-neon">DIGITAL DEFENSE</span>
            </motion.h2>
            
            <motion.div variants={itemVariants} className="space-y-6 text-foreground/50 text-sm leading-relaxed">
              <p>
                In an era where information travels at light speed, the mechanisms for protection 
                must evolve beyond traditional rule-based systems. AI Guardian represents the 
                next generation of cyber safety, where neural networks anticipate and neutralize 
                threats before they reach the user.
              </p>
              <p>
                Our mission is to create a transparent, secure, and respectful digital 
                environment for everyone. By leveraging cutting-edge machine learning 
                architectures, we provide enterprise-grade security tailored for individual communication.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-6 mt-12">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20">
                  <Brain size={20} className="text-primary" />
                </div>
                <div>
                  <div className="text-foreground font-bold text-[10px] tracking-widest uppercase mb-1">Neural Core</div>
                  <div className="text-foreground/45 text-[8px] uppercase tracking-wider">Advanced NLP</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20">
                  <Zap size={20} className="text-primary" />
                </div>
                <div>
                  <div className="text-foreground font-bold text-[10px] tracking-widest uppercase mb-1">Instant Response</div>
                  <div className="text-foreground/45 text-[8px] uppercase tracking-wider">Low Latency</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Experience / Visual Wrapper */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="glass-card p-10 border-primary/10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                 <Globe size={300} className="text-primary" />
              </div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
                     <Shield size={24} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="text-foreground font-black tracking-[0.2em] font-['Orbitron']">LEAD ARCHITECT</h4>
                    <span className="text-primary text-[10px] font-bold tracking-widest uppercase italic">AI SECURITY DIVison</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="text-foreground/70 text-sm font-medium leading-relaxed italic">
                    "We didn't just build a filter; we built a guardian. An autonomous system 
                    that understands intent, context, and risk within milliseconds."
                  </div>
                  <div className="pt-6 border-t border-border/10 flex justify-between items-center">
                    <span className="text-[9px] text-foreground/45 font-bold tracking-widest uppercase">System Integrity</span>
                    <span className="text-primary text-[10px] font-black tracking-widest">CERTIFIED 2024</span>
                  </div>
                </div>
              </div>
              
              <motion.div 
                animate={{ 
                  left: ["-100%", "100%"],
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity, 
                  ease: "linear",
                  repeatDelay: 2
                }}
                className="absolute top-0 h-[1px] w-32 bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-40" 
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
