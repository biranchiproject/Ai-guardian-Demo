import React from "react";
import { 
  BarChart3, 
  CircleUser,
  Activity,
  ShieldAlert,
  Send,
  Zap
} from "lucide-react";
import { motion } from "framer-motion";

const MobileFrame: React.FC<{ 
  children: React.ReactNode; 
  title: string; 
  className?: string; 
  isCenter?: boolean;
  delay?: number;
}> = ({ children, title, className = "", isCenter = false, delay = 0 }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50, scale: isCenter ? 1 : 0.8 }}
      whileInView={{ opacity: 1, y: 0, scale: isCenter ? 1.1 : 0.9 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`relative ${className} ${isCenter ? 'z-20' : 'z-10 opacity-70'}`}
    >
      {/* Floating Animation Wrapper */}
      <motion.div 
        animate={{ 
          y: [0, -15, 0],
        }}
        transition={{ 
          duration: 5, 
          repeat: Infinity, 
          ease: "easeInOut",
          delay: delay * 0.5 
        }}
        className={`w-[200px] h-[400px] sm:w-[240px] sm:h-[480px] bg-[#0a0a0a] border border-primary/20 rounded-[35px] overflow-hidden relative shadow-2xl ${isCenter ? 'border-primary/40' : ''}`}
      >
        {/* Glow Pulse for center */}
        {isCenter && (
          <motion.div 
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute inset-0 shadow-[inset_0_0_30px_rgba(0,255,159,0.2)] pointer-events-none z-10"
          />
        )}

        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-black rounded-b-xl z-20" />
        
        {/* Screen Content */}
        <div className="h-full w-full p-4 pt-8 flex flex-col bg-[#050505]">
          <div className="flex justify-between items-center mb-6">
            <span className="text-white/60 text-[10px] font-black tracking-widest font-['Orbitron']">{title}</span>
            <Activity size={12} className="text-primary" />
          </div>
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function MobileShowcase() {
  return (
    <section id="mobile-showcase" className="py-24 px-6 bg-black relative overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-20 px-6"
        >
           <span className="section-subtitle">Mobile Ecosystem</span>
           <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-[0.1em] sm:tracking-[0.2em] mb-4 uppercase font-['Orbitron']">
             AI GUARDIAN <br className="sm:hidden" /> ON-THE-GO
           </h2>
           <p className="mt-4 max-w-lg mx-auto text-white/50 text-xs sm:text-sm leading-relaxed">
             Full spectrum protection in the palm of your hand. 
             Experience real-time AI safety across all mobile communication channels.
           </p>
        </motion.div>

        {/* Phones Container */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-4">
          
          {/* LEFT: Analytics */}
          <MobileFrame title="ANALYTICS" className="md:order-1" delay={0.2}>
            <div className="space-y-4">
              <div className="p-3 bg-white/5 border border-white/10 rounded-xl">
                 <div className="flex items-center gap-2 mb-2">
                    <BarChart3 size={14} className="text-primary" />
                    <span className="text-[9px] text-white font-bold opacity-60">ACCURACY</span>
                 </div>
                 <div className="text-xl font-black text-primary font-['Orbitron']">98.2%</div>
              </div>
              
              <div className="p-3 bg-white/5 border border-white/10 rounded-xl">
                 <div className="text-[8px] text-white/40 mb-2 font-bold uppercase tracking-widest">Threat Vector Distribution</div>
                 <div className="space-y-2">
                    {[65, 40, 55].map((val, i) => (
                      <div key={i} className="h-1 bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${val}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.5 + (i * 0.1) }}
                          className="h-full bg-primary/40" 
                        />
                      </div>
                    ))}
                 </div>
              </div>

              <div className="flex-1" />
              <div className="text-center p-2 opacity-30">
                 <Activity size={24} className="mx-auto text-primary" />
                 <span className="text-[7px] block mt-1 tracking-[0.3em]">SYSTEM INTEGRITY STABLE</span>
              </div>
            </div>
          </MobileFrame>

          {/* CENTER: AI Chat */}
          <MobileFrame title="AI GUARDIAN" isCenter={true} className="md:order-2" delay={0}>
            <div className="flex flex-col h-full space-y-4">
              {/* Messages */}
              <div className="flex-1 space-y-4">
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 }}
                  className="flex items-start gap-2"
                >
                  <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center border border-white/10">
                     <CircleUser size={12} className="text-white/60" />
                  </div>
                  <div className="p-3 bg-white/5 text-white/70 text-[10px] rounded-2xl rounded-tl-none border border-white/5 max-w-[80%] leading-relaxed">
                    Hey, is this message link safe? "win.com/prize"
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.2 }}
                  className="flex items-start gap-2 flex-row-reverse"
                >
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
                     <Zap size={10} className="text-primary" />
                  </div>
                  <div className="p-3 bg-primary/10 text-primary text-[10px] rounded-2xl rounded-tr-none border border-primary/20 max-w-[80%] leading-relaxed font-bold">
                    ⚠️ HIGH RISK DETECTED
                    <span className="block text-white/40 font-normal mt-1 border-t border-white/5 pt-1 uppercase text-[7px] tracking-widest">Category: Phishing</span>
                  </div>
                </motion.div>
              </div>

              {/* Chat Input */}
              <div className="mt-auto flex items-center gap-2 p-2 bg-white/5 border border-white/10 rounded-full">
                 <div className="flex-1 px-2 text-[9px] text-white/30">Ask guardian...</div>
                 <div className="p-1.5 bg-primary rounded-full">
                    <Send size={10} className="text-black" />
                 </div>
              </div>
            </div>
          </MobileFrame>

          {/* RIGHT: Scanning */}
          <MobileFrame title="ACTIVE SCAN" className="md:order-3" delay={0.4}>
            <div className="flex flex-col h-full">
               <div className="text-center py-8">
                  <div className="relative inline-block">
                     <ShieldAlert size={48} className="text-primary/60 mb-2 opacity-50" />
                     <motion.div 
                        animate={{ opacity: [0.1, 0.4, 0.1], scale: [1, 1.1, 1] }} 
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute inset-0 bg-primary/20 blur-[15px] rounded-full" 
                     />
                  </div>
                  <div className="text-xs font-black text-white tracking-widest uppercase mb-1 font-['Orbitron']">Scanning...</div>
               </div>

               <div className="space-y-6">
                  <div>
                    <div className="flex justify-between text-[8px] text-white/40 mb-2 uppercase font-bold tracking-widest">
                       <span>Extraction</span>
                       <span className="text-primary animate-pulse">Running</span>
                    </div>
                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                       <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: "75%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 4, ease: "linear" }}
                        className="h-full bg-primary shadow-[0_0_10px_rgba(0,255,159,0.5)]" 
                       />
                    </div>
                  </div>

                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 2 }}
                    className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-center"
                  >
                     <span className="text-red-500 text-[10px] font-black tracking-widest uppercase block mb-1">Threat Detected</span>
                     <span className="text-white/40 text-[7px] font-black tracking-tighter uppercase">Severity Level: Critical</span>
                  </motion.div>
               </div>
            </div>
          </MobileFrame>

        </div>
      </div>
    </section>
  );
}
