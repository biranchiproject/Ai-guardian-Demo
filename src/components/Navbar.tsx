import { useState, useEffect } from "react";
import { Shield, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import { useTheme } from "../hooks/useTheme";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { name: "Problem", id: "problem" },
  { name: "Solution", id: "solution" },
  { name: "Flow", id: "architecture-flow" },
  { name: "Features", id: "features" },
  { name: "Tools", id: "tech-stack" },
  { name: "Demo", id: "demo" },
  { name: "Dashboard", id: "dashboard" },
  { name: "About", id: "about" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const [, setLocation] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-bg/80 backdrop-blur-md border-b border-border/10 py-4 shadow-main" 
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Brand */}
        <div 
          className="flex items-center gap-2 cursor-pointer group shrink-0"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <motion.div 
            whileHover={{ rotate: 180 }}
            transition={{ duration: 0.5 }}
            className="w-7 h-7 sm:w-8 sm:h-8 border border-primary/40 bg-primary/5 flex items-center justify-center rounded"
          >
            <Shield size={14} className="text-primary" />
          </motion.div>
          <span className="text-sm sm:text-lg font-black text-foreground tracking-[0.1em] sm:tracking-[0.2em] font-['Orbitron'] group-hover:text-primary transition-colors truncate">
            AI GUARDIAN
          </span>
        </div>

        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="px-3 py-2 text-[10px] font-black text-foreground/50 hover:text-primary tracking-[0.2em] uppercase transition-all relative group"
            >
              <span className="relative z-10">{link.name}</span>
              <motion.div 
                className="absolute bottom-0 left-3 right-3 h-px bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
              />
            </button>
          ))}
          <div className="flex items-center gap-4 ml-4 border-l border-border/10 pl-4">
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
            <button 
              onClick={() => setLocation("/demo")}
              className="btn-primary py-2 px-6 !text-[10px]"
            >
              LIVE DEMO
            </button>
          </div>
        </div>

        {/* Desktop Mini (Tablet) */}
        <div className="hidden md:flex lg:hidden items-center gap-4">
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          <button 
            onClick={() => setLocation("/demo")}
            className="btn-primary py-2 px-6 !text-[10px]"
          >
            LIVE DEMO
          </button>
          <button className="text-foreground p-2" onClick={() => setIsOpen(!isOpen)}>
            <Menu size={24} />
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex md:hidden items-center gap-3">
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          <button className="text-foreground" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-bg border-t border-border/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="text-left text-sm font-black text-foreground/50 hover:text-primary tracking-[0.2em] uppercase py-2"
                >
                  {link.name}
                </button>
              ))}
              <div className="flex flex-col gap-4">
                <div className="flex justify-between items-center py-2 border-b border-border/10">
                  <span className="text-[9px] font-bold text-foreground/40 tracking-widest uppercase">System Theme</span>
                  <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
                </div>
                <button 
                  onClick={() => {
                    setIsOpen(false);
                    setLocation("/demo");
                  }}
                  className="btn-primary w-full py-4 text-xs"
                >
                  LIVE DEMO
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
