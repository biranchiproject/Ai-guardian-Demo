import { useReveal } from "../hooks/useReveal";
import { MessageSquare, Settings, Fingerprint, Cpu, Scale, AlertCircle } from "lucide-react";

const flowSteps = [
  {
    label: "User Input",
    sublabel: "Message / URL / Content",
    icon: <MessageSquare size={20} />,
  },
  {
    label: "Preprocessing",
    sublabel: "Normalization • Tokenization",
    icon: <Settings size={20} />,
  },
  {
    label: "Feature Extraction",
    sublabel: "Semantic Analysis • TF-IDF",
    icon: <Fingerprint size={20} />,
  },
  {
    label: "ML Models",
    sublabel: "Neural Network Classification",
    icon: <Cpu size={20} />,
  },
  {
    label: "Risk Engine",
    sublabel: "Vector Analysis • Severity",
    icon: <Scale size={20} />,
  },
  {
    label: "Final Alert",
    sublabel: "Threat Report • Mitigation",
    icon: <AlertCircle size={20} />,
  },
];

export default function FlowchartSection() {
  const { ref, isVisible } = useReveal(0.1);

  return (
    <section id="flowchart" className="py-24 px-6 bg-black relative">
      <div className="max-w-3xl mx-auto" ref={ref}>
        {/* Header */}
        <div className={`text-center mb-16 reveal ${isVisible ? "visible" : ""}`}>
          <span className="section-subtitle">System Pipeline</span>
          <h2 className="section-title">DETECTION FLOW</h2>
          <p className="mt-4 max-w-md mx-auto text-white/50 text-sm leading-relaxed">
            A step-by-step technical pipeline from raw input to 
            real-time threat classification and automated response.
          </p>
        </div>

        {/* Flow Steps */}
        <div className="flex flex-col items-center">
          {flowSteps.map((step, i) => (
            <div key={step.label} className="w-full flex flex-col items-center">
              {/* Step Box */}
              <div
                className={`w-full max-w-lg glass-card p-5 flex items-center gap-6 reveal ${isVisible ? "visible" : ""}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                {/* Number */}
                <span className="text-white/10 text-3xl font-black font-['Orbitron'] w-12 text-center">
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* Icon */}
                <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg text-primary">
                  {step.icon}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h4 className="text-white font-bold tracking-wide text-sm mb-1 uppercase font-['Orbitron']">
                    {step.label}
                  </h4>
                  <p className="text-white/30 text-[10px] tracking-widest uppercase font-bold">
                    {step.sublabel}
                  </p>
                </div>

                {/* Status Indicator */}
                <div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(0,255,159,0.8)]" />
              </div>

              {/* Connector Arrow */}
              {i < flowSteps.length - 1 && (
                <div className={`h-8 w-[1px] bg-primary/20 my-2 reveal ${isVisible ? "visible" : ""}`} style={{ transitionDelay: `${i * 100 + 50}ms` }} />
              )}
            </div>
          ))}
        </div>

        {/* Final output box */}
        <div
          className={`mt-12 p-6 text-center border border-primary/20 bg-primary/5 reveal ${isVisible ? "visible" : ""}`}
          style={{ transitionDelay: "600ms" }}
        >
          <div className="text-primary text-[10px] font-black tracking-[0.3em] uppercase">
            ⚡ Threat Report Generated Successfully
          </div>
        </div>
      </div>
    </section>
  );
}
