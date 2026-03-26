import { AlertTriangle, ShieldAlert, XCircle } from "lucide-react";
import { motion } from "framer-motion";

const problems = [
  {
    icon: <XCircle className="text-primary" size={32} />,
    title: "Cyberbullying",
    description: "Toxic messages and harassment spreading across social platforms, causing psychological harm to millions.",
    example: {
      sender: "Unknown_User",
      message: "You're worthless. Nobody wants you here. Just disappear.",
      time: "14:23",
      status: "TOXIC DETECTED",
      risk: "HIGH",
    },
  },
  {
    icon: <ShieldAlert className="text-primary" size={32} />,
    title: "Phishing Scams",
    description: "Deceptive emails and messages designed to steal sensitive credentials and financial information.",
    example: {
      sender: "security@b4nk-secure.com",
      message: "URGENT: Your account has been suspended! Click here to verify: http://fake-bank.xyz/login",
      time: "09:41",
      status: "PHISHING DETECTED",
      risk: "HIGH",
    },
  },
  {
    icon: <AlertTriangle className="text-primary" size={32} />,
    title: "Fraud Messages",
    description: "Financial scams promising fake rewards to trick victims into sending money or personal details.",
    example: {
      sender: "Prize_Center",
      message: "Congratulations! You've won $5,000! Send your bank details to claim your prize now!",
      time: "11:05",
      status: "FRAUD DETECTED",
      risk: "HIGH",
    },
  },
];

function MessageCard({ example }: { example: typeof problems[0]["example"] }) {
  return (
    <div className="mt-6 p-4 rounded-lg bg-foreground/5 border border-border/10">
      <div className="flex justify-between mb-2 text-[10px] tracking-widest text-foreground/30 font-medium">
        <span>FROM: {example.sender}</span>
        <span>{example.time}</span>
      </div>
      <p className="text-foreground/70 text-sm mb-4 leading-relaxed italic">
        "{example.message}"
      </p>
      <div className="flex items-center justify-between border-t border-foreground/5 pt-3">
        <span className="text-primary font-bold text-[10px] tracking-widest flex items-center gap-1">
          <ShieldAlert size={12} /> {example.status}
        </span>
        <span className="px-2 py-0.5 bg-primary/10 border border-primary/30 text-primary text-[9px] font-black tracking-[.2em] rounded-sm">
          {example.risk} RISK
        </span>
      </div>
    </div>
  );
}

export default function ProblemSection() {
  return (
    <section id="problem" className="py-24 px-6 bg-bg transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="section-subtitle">Risk Assessment</span>
          <h2 className="section-title">THE DIGITAL THREAT LANDSCAPE</h2>
          <p className="mt-4 max-w-xl mx-auto text-foreground/50 text-sm leading-relaxed">
            In an increasingly connected world, digital threats are becoming more sophisticated, 
            targeted, and pervasive. AI Guardian identifies and neutralizes these risks in real-time.
          </p>
        </motion.div>

        {/* Problem Cards */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            visible: { transition: { staggerChildren: 0.15 } }
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {problems.map((problem, i) => (
            <motion.div
              key={problem.title}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
              }}
              whileHover={{ y: -5 }}
              className="glass-card p-8 group transition-all"
            >
              <motion.div 
                whileHover={{ rotate: [0, -10, 10, 0] }}
                className="mb-6"
              >
                {problem.icon}
              </motion.div>
              <h3 className="text-xl font-bold mb-3 tracking-wide text-foreground font-['Orbitron'] uppercase">
                {problem.title}
              </h3>
              <p className="text-foreground/45 text-sm leading-relaxed mb-6">
                {problem.description}
              </p>
              <MessageCard example={problem.example} />
            </motion.div>
          ))}
        </motion.div>

        {/* Stats bar */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {[
            { stat: "4.1B", label: "PHISHING ATTACKS / YEAR" },
            { stat: "13s", label: "NEW THREAT FREQUENCY" },
            { stat: "$8T", label: "CYBERCRIME COST 2024" },
            { stat: "95%", label: "HUMAN ERROR VULNERABILITY" },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 + (i * 0.1) }}
              className="text-center p-6 border border-border/10 bg-foreground/[0.02] rounded-xl hover:border-primary/20 transition-colors"
            >
              <div className="text-foreground text-3xl font-black mb-1 font-['Orbitron']">
                {item.stat}
              </div>
              <div className="text-foreground/30 text-[9px] font-bold tracking-[0.2em] uppercase">
                {item.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
