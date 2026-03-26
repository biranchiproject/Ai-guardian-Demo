import { motion } from "framer-motion";
import CyberBackground from "./CyberBackground";

// Team Members Data
const teamMembers = [
  {
    name: "BIRANCHI NARAYAN SAHOO",
    role: "Backend Developer",
    desc: "Handles server logic, APIs, and system architecture to ensure smooth and secure processing.",
    image: "/team/biranchi.jpeg",
  },
  {
    name: "SUBHAM BISOI",
    role: "Frontend Developer",
    desc: "Designs and develops the user interface to deliver a clean and interactive user experience.",
    image: "/team/subham.jpeg",
  },
  {
    name: "TANUSHREE PATRA",
    role: "Database Manager",
    desc: "Manages data storage, structure, and optimization for efficient and reliable system performance.",
    image: "/team/tanushree.jpeg",
  },
];

export default function TeamSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: "easeOut" } 
    },
  };

  return (
    <section id="team" className="py-24 px-6 bg-bg relative overflow-hidden transition-colors duration-300">
      {/* Animated Cyber Background */}
      <CyberBackground opacity={0.1} />

      {/* Static Glow Overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 blur-[150px] rounded-full pointer-events-none z-0" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="section-subtitle">The Experts</span>
          <h2 className="text-3xl sm:text-4xl font-black text-foreground tracking-[0.1em] sm:tracking-[0.2em] mb-4 uppercase font-['Orbitron']">MEET OUR TEAM</h2>
          <div className="w-16 sm:w-20 h-1 bg-primary mx-auto mb-6 opacity-40" />
          <p className="max-w-xl mx-auto text-foreground/50 text-[11px] sm:text-[13px] leading-relaxed px-4">
            A dedicated team working together to build intelligent and secure 
            AI systems for real-world cybersecurity challenges.
          </p>
        </motion.div>

        {/* Team Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {teamMembers.map((member) => (
            <motion.div
              key={member.name}
              variants={cardVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative group glass-card p-6 sm:p-10 flex flex-col items-center text-center overflow-hidden"
            >
              {/* Card Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* 1. PROFILE IMAGE */}
              <div className="relative mb-6 sm:mb-8 z-10">
                <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-primary/20 p-1 group-hover:border-primary transition-all duration-500 bg-foreground/5">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full rounded-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale-[30%] group-hover:grayscale-0"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${member.name}&backgroundColor=0a0a0a`;
                    }}
                  />
                </div>
              </div>

              {/* 2. ROLE BADGE */}
              <div className="mb-4 sm:mb-6 z-10">
                <span className="text-primary text-[8px] sm:text-[9px] font-black tracking-[.2em] sm:tracking-[.3em] uppercase bg-primary/10 border border-primary/30 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full group-hover:bg-primary/20 transition-all">
                  {member.role}
                </span>
              </div>

              {/* 3. NAME */}
              <h3 className="text-base sm:text-lg font-black text-foreground tracking-[0.1em] sm:tracking-[0.15em] mb-3 sm:mb-4 font-['Orbitron'] uppercase group-hover:text-primary transition-colors z-10">
                {member.name}
              </h3>

              {/* 4. DESCRIPTION */}
              <p className="text-foreground/50 text-[11px] leading-relaxed max-w-[240px] z-10 group-hover:text-foreground/80 transition-colors">
                {member.desc}
              </p>

              {/* Interactive Decoration */}
              <div className="relative w-full h-[1px] bg-white/10 mt-10 overflow-hidden z-10">
                <motion.div 
                  initial={{ left: "-100%" }}
                  whileHover={{ left: "100%" }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="absolute top-0 w-1/2 h-full bg-gradient-to-r from-transparent via-primary to-transparent"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
