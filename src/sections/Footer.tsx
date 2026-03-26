import { motion } from "framer-motion";
import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="py-24 px-6 bg-bg relative overflow-hidden transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        {/* LIVE DEMO CARD */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative rounded-3xl overflow-visible group"
        >
          {/* Animated Glow Backdrop */}
          <div className="animated-gradient-border-glow" />
          
          {/* Main Card */}
          <div className="animated-gradient-border p-8 sm:p-12 md:p-16 text-center relative z-10 rounded-3xl shadow-2xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-white tracking-[0.1em] sm:tracking-[0.2em] font-['Orbitron'] mb-6 uppercase">
                LIVE DEMO
              </h2>
              <p className="text-gray-400 text-xs sm:text-sm md:text-base leading-relaxed max-w-2xl mx-auto mb-10 px-4">
                Experience AI Guardian in action. Analyze messages, detect threats, and 
                explore real-time cyber security intelligence. Our autonomous defense 
                system is ready for your evaluation.
              </p>
              
              <Link href="/demo">
                <a
                  className="btn-primary w-full sm:w-auto px-8 sm:px-12 py-4 text-xs font-black tracking-[0.2em] inline-block uppercase"
                >
                  LIVE DEMO
                </a>
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* WATERMARK */}
        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           transition={{ delay: 0.8 }}
           className="mt-20 text-center"
        >
          <p className="text-[#6b7280] text-[10px] font-bold tracking-[0.3em] uppercase opacity-60">
            @biranchicreativity — All Rights Reserved
          </p>
        </motion.div>
      </div>

      {/* Subtle Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full pointer-events-none opacity-50" />
    </footer>
  );
}
