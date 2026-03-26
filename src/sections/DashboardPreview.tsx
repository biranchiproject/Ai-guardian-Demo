import { useEffect, useState } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import { BarChart3, PieChart, List } from "lucide-react";

interface BarData {
  label: string;
  value: number;
  max: number;
}

const threatData: BarData[] = [
  { label: "Phishing", value: 4821, max: 6000 },
  { label: "Scam", value: 3156, max: 6000 },
  { label: "Toxic", value: 2743, max: 6000 },
  { label: "Malware", value: 1892, max: 6000 },
  { label: "Fraud", value: 2234, max: 6000 },
];

const recentAlerts = [
  { time: "14:42:01", type: "PHISHING", ip: "192.168.1.24", risk: "HIGH" },
  { time: "14:41:33", type: "SCAM", ip: "10.0.0.15", risk: "HIGH" },
  { time: "14:40:18", type: "TOXIC", ip: "172.16.0.8", risk: "MEDIUM" },
  { time: "14:39:55", type: "NORMAL", ip: "192.168.2.50", risk: "LOW" },
  { time: "14:38:22", type: "FRAUD", ip: "10.1.0.33", risk: "HIGH" },
];

const pieData = [
  { label: "Phishing", percentage: 32 },
  { label: "Scam", percentage: 21 },
  { label: "Toxic", percentage: 18 },
  { label: "Malware", percentage: 13 },
  { label: "Fraud", percentage: 16 },
];

function CountUp({ value }: { value: number }) {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let start = 0;
    const end = value;
    const duration = 2000;
    const startTime = Date.now();
    
    const tick = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * end));
      if (progress < 1) requestAnimationFrame(tick);
    };
    
    requestAnimationFrame(tick);
  }, [value]);

  return <span>{count.toLocaleString()}</span>;
}

function AnimatedBar({ data }: { data: BarData }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between mb-2 text-[10px] font-bold tracking-widest text-foreground/50 uppercase">
        <span>{data.label}</span>
        <span className="text-primary">{data.value.toLocaleString()}</span>
      </div>
      <div className="h-1.5 bg-foreground/10 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${(data.value / data.max) * 100}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="h-full bg-primary shadow-[data-theme='dark'] ? shadow-[0_0_8px_rgba(0,255,159,0.3)] : none"
        />
      </div>
    </div>
  );
}

export default function DashboardPreview() {
  return (
    <section id="dashboard" className="py-24 px-6 bg-bg relative transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="section-subtitle">Real-Time Intelligence</span>
          <h2 className="section-title">THREAT DASHBOARD</h2>
          <p className="mt-4 max-w-lg mx-auto text-foreground/50 text-sm leading-relaxed">
            Live monitoring and visualization of global threat patterns, 
            risk distribution, and system mitigation performance.
          </p>
        </motion.div>

        {/* Top Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: "Threats Blocked", value: 14846, suffix: "" },
            { label: "Monitoring", value: 24, suffix: "/7 ACTIVE" },
            { label: "Accuracy", value: 99, suffix: ".8%" },
            { label: "Latency", value: 32, suffix: "MS" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card p-6 text-center border-border/10"
            >
              <div className="text-primary font-black text-2xl mb-1 font-['Orbitron']">
                <CountUp value={stat.value} />{stat.suffix}
              </div>
              <div className="text-foreground/40 text-[10px] font-bold tracking-[0.2em] uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Bar Chart */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-card p-8 lg:col-span-2"
          >
            <div className="flex items-center gap-2 text-primary font-bold text-[10px] tracking-widest uppercase mb-8">
              <BarChart3 size={14} /> Threat Categories (30D)
            </div>
            <div className="space-y-6">
              {threatData.map((d) => (
                <AnimatedBar key={d.label} data={d} />
              ))}
            </div>
          </motion.div>

          {/* Risk Pie */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-card p-8"
          >
            <div className="flex items-center gap-2 text-primary font-bold text-[10px] tracking-widest uppercase mb-8">
              <PieChart size={14} /> Risk Distribution
            </div>
            
            <div className="space-y-5">
               {pieData.map((d, i) => (
                 <div key={d.label}>
                    <div className="flex justify-between text-[10px] text-white/40 mb-1.5 uppercase font-bold tracking-widest">
                       <span>{d.label}</span>
                       <span className="text-primary">{d.percentage}%</span>
                    </div>
                    <div className="h-1 bg-foreground/5 rounded-full overflow-hidden">
                       <motion.div 
                         initial={{ width: 0 }}
                         whileInView={{ width: `${d.percentage}%` }}
                         viewport={{ once: true }}
                         transition={{ duration: 1.5, delay: 0.5 + (i * 0.1) }}
                         className="h-full bg-primary/40" 
                       />
                    </div>
                 </div>
               ))}
            </div>

            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.5 }}
              className="mt-10 p-4 border border-primary/20 bg-primary/5 rounded-lg text-center"
            >
               <span className="text-primary font-black text-xl font-['Orbitron']">99.8%</span>
               <span className="text-[8px] text-foreground/30 font-bold tracking-[0.2em] uppercase block">Overall Integrity</span>
            </motion.div>
          </motion.div>
        </div>

        {/* Recent Alerts Table */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-8 glass-card p-8"
        >
          <div className="flex items-center gap-2 text-primary font-bold text-[10px] tracking-widest uppercase mb-8">
            <List size={14} /> Recent Threat Log
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border/10 text-[9px] font-black tracking-widest text-foreground/20 uppercase">
                  <th className="pb-4 px-4 font-normal">Timestamp</th>
                  <th className="pb-4 px-4 font-normal">Classification</th>
                  <th className="pb-4 px-4 font-normal">Source Vector</th>
                  <th className="pb-4 px-4 font-normal">Severity</th>
                </tr>
              </thead>
              <tbody className="text-[11px] font-mono">
                 {recentAlerts.map((alert, i) => (
                  <motion.tr 
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + (i * 0.1) }}
                    className="border-b border-border/10 hover:bg-foreground/[0.02] transition-colors"
                  >
                    <td className="py-4 px-4 text-foreground/40">{alert.time}</td>
                    <td className="py-4 px-4 text-primary font-bold tracking-wider">{alert.type}</td>
                    <td className="py-4 px-4 text-foreground/40">{alert.ip}</td>
                    <td className="py-4 px-4">
                      <span className={`px-2 py-0.5 border text-[9px] font-black tracking-widest ${
                        alert.risk === "HIGH" ? "border-red-500/30 text-red-500 bg-red-500/5" : "border-primary/30 text-primary bg-primary/5"
                      }`}>
                        {alert.risk}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
