import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";

interface ThemeToggleProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export default function ThemeToggle({ theme, toggleTheme }: ThemeToggleProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={toggleTheme}
      className={`relative p-2 rounded-lg border flex items-center justify-center transition-all ${
        theme === 'dark' 
          ? 'bg-primary/10 border-primary/20 text-primary shadow-[0_0_15px_rgba(0,255,159,0.1)]' 
          : 'bg-secondary border-border text-foreground hover:bg-secondary/80'
      }`}
      aria-label="Toggle Theme"
    >
      <div className="relative w-5 h-5 overflow-hidden">
        <motion.div
          animate={{ y: theme === 'dark' ? 0 : -30 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 flex flex-col gap-[10px]"
        >
          <Moon size={20} />
          <Sun size={20} />
        </motion.div>
      </div>
      <span className="ml-2 text-[9px] font-black tracking-widest uppercase hidden sm:inline">
        {theme === 'dark' ? 'Dark' : 'Light'}
      </span>
    </motion.button>
  );
}
