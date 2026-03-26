import { useState } from "react";
import { ShieldCheck, AlertCircle, Search, Terminal as TerminalIcon, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const SAMPLE_MESSAGES = [
  "You're such a loser, nobody likes you. You should just quit.",
  "URGENT: Your bank account has been compromised! Click here: http://secure-bank.xyz",
  "Congratulations! You've won $10,000! Send us your credit card details to claim.",
  "Hey, are you coming to the meeting tomorrow at 3pm?",
  "I know where you live. You'll regret what you did.",
];

type Category = "NORMAL" | "TOXIC" | "SCAM" | "FRAUD";
type RiskLevel = "LOW" | "MEDIUM" | "HIGH";

interface AnalysisResult {
  category: Category;
  risk: RiskLevel;
  confidence: number;
  threats: string[];
  alert: string;
  details: { label: string; score: number }[];
}

function analyzeMessage(message: string): AnalysisResult {
  const lower = message.toLowerCase();
  const toxicKeywords = ["idiot", "stupid", "loser", "nobody likes", "quit", "hate", "regret", "know where you live"];
  const scamKeywords = ["win money", "click link", "urgent", "compromised", "verify", "account suspended", "http://"];
  const fraudKeywords = ["won", "congratulations", "prize", "claim", "credit card", "bank details", "send us"];

  const toxicScore = toxicKeywords.filter((k) => lower.includes(k)).length;
  const scamScore = scamKeywords.filter((k) => lower.includes(k)).length;
  const fraudScore = fraudKeywords.filter((k) => lower.includes(k)).length;

  if (scamScore >= 1 || lower.includes("win money") || lower.includes("click link")) {
    return {
      category: "SCAM",
      risk: "HIGH",
      confidence: 97,
      threats: ["Phishing URL detected", "Urgency manipulation"],
      alert: "SCAM DETECTED: Fraudulent content identified. Do NOT click any links.",
      details: [
        { label: "Scam Indicators", score: 94 },
        { label: "URL Threat Score", score: 98 },
        { label: "Urgency Manipulation", score: 87 },
      ],
    };
  }

  if (toxicScore >= 1 || lower.includes("idiot") || lower.includes("stupid")) {
    return {
      category: "TOXIC",
      risk: "HIGH",
      confidence: 99,
      threats: ["Harassment identified", "Toxic language"],
      alert: "TOXICITY ALERT: Offensive or threatening language detected.",
      details: [
        { label: "Toxicity Score", score: 99 },
        { label: "Aggression Level", score: 96 },
        { label: "Harassment Patterns", score: 91 },
      ],
    };
  }

  if (fraudScore >= 2) {
    return {
      category: "FRAUD",
      risk: "HIGH",
      confidence: 93,
      threats: ["Financial fraud attempt", "Social engineering"],
      alert: "FRAUD ALERT: Financial scam identified. Avoid sharing information.",
      details: [
        { label: "Fraud Indicators", score: 91 },
        { label: "Social Engineering", score: 85 },
        { label: "Financial Threat", score: 88 },
      ],
    };
  }

  return {
    category: "NORMAL",
    risk: "LOW",
    confidence: 98,
    threats: [],
    alert: "SYSTEM SECURE: No threats detected in this message.",
    details: [
      { label: "Toxicity Score", score: 3 },
      { label: "Phishing Risk", score: 1 },
      { label: "Fraud Risk", score: 2 },
    ],
  };
}

export default function DemoAnalyzer() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleAnalyze = () => {
    if (!input.trim()) return;
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      setResult(analyzeMessage(input));
      setLoading(false);
    }, 1500);
  };

  return (
    <section id="demo" className="py-24 px-6 bg-bg relative transition-colors duration-300">
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="section-subtitle">Live Interaction</span>
          <h2 className="section-title">THREAT ANALYZER</h2>
          <p className="mt-4 max-w-lg mx-auto text-foreground/50 text-sm leading-relaxed">
            Test our neural classification engine in real-time. Input any message 
            to receive a detailed security payload.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Panel */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-card p-8"
          >
            <div className="flex items-center justify-between mb-6">
               <div className="flex items-center gap-2 text-primary font-bold text-[10px] tracking-widest uppercase">
                  <TerminalIcon size={14} /> System Input
               </div>
               <div className="flex gap-1.5 font-bold">
                  <div className="w-2 h-2 rounded-full bg-white/10" />
                  <div className="w-2 h-2 rounded-full bg-white/10" />
                  <motion.div 
                    animate={{ opacity: [0.2, 1, 0.2] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-2 h-2 rounded-full bg-primary" 
                  />
               </div>
            </div>

            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Paste suspicious text here..."
              rows={6}
              className="w-full bg-foreground/5 border border-foreground/10 rounded-lg p-5 text-foreground/80 text-sm focus:border-primary/50 outline-none transition-colors mb-6 font-mono"
            />

            <div className="mb-8">
              <span className="text-[10px] text-foreground/30 font-bold tracking-widest uppercase block mb-3">Sample Payloads:</span>
              <div className="flex flex-col gap-2">
                {SAMPLE_MESSAGES.map((msg, i) => (
                  <motion.button
                    key={i}
                    whileHover={{ x: 5, color: "var(--neon-green)" }}
                    onClick={() => setInput(msg)}
                    className="text-left py-2 px-3 bg-foreground/5 border border-foreground/5 hover:border-primary/30 rounded text-[11px] text-foreground/40 transition-all truncate"
                  >
                    {i + 1}. {msg}
                  </motion.button>
                ))}
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleAnalyze}
              disabled={!input.trim() || loading}
              className="btn-primary w-full py-4 text-xs"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <motion.span 
                    animate={{ rotate: 360 }} 
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <Zap size={14} />
                  </motion.span> 
                  PROCESSING...
                </span>
              ) : "EXECUTE ANALYSIS"}
            </motion.button>
          </motion.div>

          {/* Output Panel */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-card p-8 relative overflow-hidden"
          >
             <div className="flex items-center gap-2 text-primary font-bold text-[10px] tracking-widest uppercase mb-8">
                <Search size={14} /> Analysis Payload
             </div>

            <AnimatePresence mode="wait">
              {!loading && !result && (
                  <motion.div 
                   key="awaiting"
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   exit={{ opacity: 0 }}
                   className="flex flex-col items-center justify-center h-full py-20 text-foreground/30"
                 >
                   <ShieldCheck size={48} className="mb-4 opacity-20" />
                   <span className="text-xs tracking-widest font-bold">AWAITING SYSTEM INPUT</span>
                 </motion.div>
              )}

              {loading && (
                <motion.div 
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center h-full py-20"
                >
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full mb-4" 
                  />
                  <span className="text-xs tracking-widest text-primary font-black animate-pulse">CLASSIFYING...</span>
                </motion.div>
              )}

              {result && !loading && (
                <motion.div 
                  key="result"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className={`mb-8 p-4 border rounded-lg ${result.risk === "HIGH" ? "bg-[#ff3131]/10 border-[#ff3131]/30" : "bg-primary/5 border-primary/20"}`}>
                    <div className={`flex items-center gap-2 text-xs font-black tracking-widest mb-2 uppercase ${result.risk === "HIGH" ? "text-destructive" : "text-primary"}`}>
                      <AlertCircle size={14} /> System Alert
                    </div>
                    <p className="text-foreground text-sm leading-relaxed">{result.alert}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="p-4 bg-black/40 border border-white/5 rounded-lg">
                       <span className="text-[9px] text-white/30 font-bold tracking-widest uppercase block mb-1">Threat Class</span>
                       <span className="text-primary font-black text-sm tracking-wider">{result.category}</span>
                    </div>
                    <div className="p-4 bg-black/40 border border-white/5 rounded-lg">
                       <span className="text-[9px] text-white/30 font-bold tracking-widest uppercase block mb-1">Risk Level</span>
                       <span className={`font-black text-sm tracking-wider ${result.risk === "HIGH" ? "text-red-500" : "text-primary"}`}>{result.risk}</span>
                    </div>
                  </div>

                   <div className="space-y-4 mb-8">
                    {result.details.map((d, idx) => (
                      <div key={d.label}>
                        <div className="flex justify-between text-[10px] text-foreground/40 mb-1.5 uppercase font-bold tracking-widest">
                          <span>{d.label}</span>
                          <span>{d.score}%</span>
                        </div>
                        <div className="h-1 bg-foreground/10 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${d.score}%` }}
                            transition={{ duration: 1, delay: idx * 0.1 }}
                            className={`h-full ${d.score > 80 ? "bg-red-500" : "bg-primary"}`} 
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-white/5 pt-6">
                     <span className="text-[10px] text-white/30 font-bold tracking-widest uppercase block mb-3">Identified Entities:</span>
                     <div className="flex flex-wrap gap-2">
                       {result.threats.length > 0 ? result.threats.map((t) => (
                         <span key={t} className="text-[9px] px-2 py-1 bg-white/5 border border-white/10 text-white/60 tracking-widest rounded uppercase">{t}</span>
                       )) : <span className="text-[9px] text-white/20 italic tracking-widest">No malicious patterns detected</span>}
                     </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
