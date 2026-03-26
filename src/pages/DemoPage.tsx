import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STARS_COUNT = 50;

export default function DemoPage() {
  const [phase, setPhase] = useState<"coming-soon" | "thank-you">("coming-soon");

  useEffect(() => {
    const timer = setTimeout(() => {
      setPhase("thank-you");
    }, 10000); // 10 seconds

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 bg-black z-[100] flex flex-col items-center justify-center overflow-hidden font-['Orbitron']">
      {/* BACKGROUND PARTICLES FOR BOTH PHASES */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(STARS_COUNT)].map((_, i) => (
          <div
            key={i}
            className="star-particle"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 3}px`,
              height: `${Math.random() * 3}px`,
              // @ts-ignore
              "--duration": `${2 + Math.random() * 4}s`,
              "--delay": `${Math.random() * 5}s`,
              opacity: phase === "coming-soon" ? 0.3 : 0.8,
              transition: "opacity 2s ease",
            }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {phase === "coming-soon" ? (
          <motion.div
            key="coming-soon"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 1 }}
            className="text-center relative z-10"
          >
            <motion.h1 
              initial={{ y: 20 }}
              animate={{ y: 0 }}
              className="text-3xl sm:text-5xl md:text-7xl font-black text-white tracking-[0.2em] sm:tracking-[0.3em] mb-4 drop-shadow-[0_0_15px_rgba(0,255,159,0.5)] px-6"
            >
              COMING SOON
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ delay: 0.5 }}
              className="text-white text-[10px] sm:text-sm md:text-base tracking-[0.1em] sm:tracking-[0.2em] uppercase font-bold px-8"
            >
              AI Guardian Demo will be available shortly
            </motion.p>
            
            {/* PROGRESS BAR (Visual only) */}
            <div className="mt-12 w-48 sm:w-64 h-1 bg-white/10 mx-auto rounded-full overflow-hidden">
               <motion.div 
                 initial={{ width: 0 }}
                 animate={{ width: "100%" }}
                 transition={{ duration: 10, ease: "linear" }}
                 className="h-full bg-primary shadow-[0_0_10px_#00ff9f]"
               />
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="thank-you"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
                duration: 1.5, 
                ease: "easeOut",
                scale: { duration: 4, ease: "linear" } 
            }}
            className="text-center relative z-10"
          >
            {/* GLOWING AURA */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-gradient-to-r from-primary/20 via-blue-500/20 to-purple-500/20 blur-[100px] rounded-full -z-10 animate-pulse" />

            <motion.h1 
              className="text-3xl sm:text-4xl md:text-7xl font-black tracking-[0.1em] sm:tracking-[0.2em] leading-tight text-rainbow-animated drop-shadow-[0_0_30px_rgba(255,255,255,0.2)] px-4"
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              THANK YOU <br /> FOR WATCHING
            </motion.h1>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2, duration: 1 }}
              className="mt-12"
            >
                <a 
                  href="/" 
                  className="text-white/40 hover:text-white text-xs tracking-[0.4em] uppercase transition-colors border-b border-white/10 pb-1"
                >
                  Return to Dashboard
                </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FOOTER WATERMARK ON DEMO PAGE */}
      <div className="absolute bottom-10 left-0 right-0 text-center opacity-30">
          <span className="text-white/40 text-[9px] tracking-[0.5em] uppercase font-bold">
            Project AI Guardian // Initialized
          </span>
      </div>
    </div>
  );
}
