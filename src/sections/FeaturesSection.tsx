import { Shield, Brain, Zap, Lock, Eye, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: <Brain className="text-primary" size={24} />,
    title: "Neural Text Analysis",
    description: "Multi-layered NLP engine identifies semantic patterns of toxicity and scams.",
  },
  {
    icon: <Shield className="text-primary" size={24} />,
    name: "Phishing Shield",
    description: "Real-time URL and content verification against global threat databases.",
  },
  {
    icon: <Zap className="text-primary" size={24} />,
    name: "Sub-50ms Latency",
    description: "High-performance inference pipeline ensures protection without delays.",
  },
  {
    icon: <Lock className="text-primary" size={24} />,
    name: "Privacy First",
    description: "Local processing and encrypted data-handling for maximum user privacy.",
  },
  {
    icon: <Eye className="text-primary" size={24} />,
    name: "Zero-Day Detection",
    description: "Heuristic analysis identifies emerging threats before they are blacklisted.",
  },
  {
    icon: <CheckCircle className="text-primary" size={24} />,
    name: "Enterprise Ready",
    description: "Scalable architecture designed for high-volume communication platforms.",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-6 bg-bg relative transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="section-subtitle">Core Capabilities</span>
          <h2 className="section-title">ADVANCED COUNTERMEASURES</h2>
        </motion.div>

        {/* Features Grid */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            visible: { transition: { staggerChildren: 0.1 } }
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, i) => (
            <motion.div
              key={feature.name || feature.title}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
              }}
              whileHover={{ y: -5, borderColor: "rgba(0,255,159,0.5)" }}
              className="glass-card p-8 group transition-colors"
            >
              <div className="mb-6 p-4 bg-primary/5 border border-primary/10 rounded-xl w-fit group-hover:shadow-[0_0_15px_rgba(0,255,159,0.2)] transition-all">
                {feature.icon || <Shield className="text-primary" size={24} />}
              </div>
              <h3 className="text-foreground font-bold tracking-wide text-sm mb-3 uppercase font-['Orbitron']">
                {feature.name || feature.title}
              </h3>
              <p className="text-foreground/40 text-[11px] leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
