"use client";

import { motion } from "framer-motion";

const cards = [
  {
    symbol: "?",
    symbolBg: "bg-[#6366F1]/20",
    symbolColor: "text-[#A78BFA]",
    title: "What is Xinity Hub?",
    text: "Xinity Hub is the ultimate ecosystem for hackathons. It's more than just a website—it's a centralized platform where creators, developers, and designers connect to build the future.",
    glowColor: "from-[#6366F1]/20",
  },
  {
    symbol: "!",
    symbolBg: "bg-[#22D3EE]/20",
    symbolColor: "text-[#22D3EE]",
    title: "Why it exists?",
    text: "We believe that the best products are built collaboratively. Xinity Hub exists to remove the friction of finding teammates, brainstorming ideas, and registering for events.",
    glowColor: "from-[#22D3EE]/20",
    featured: true,
  },
  {
    symbol: "@",
    symbolBg: "bg-[#A78BFA]/20",
    symbolColor: "text-[#A78BFA]",
    title: "Who it's for?",
    text: "Whether you are a seasoned AI engineer, an expert UI/UX designer, or a student stepping into your first hackathon, Xinity Hub is built for everyone who wants to create.",
    glowColor: "from-[#A78BFA]/20",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export function AboutChallenge() {
  return (
    <section id="about" className="py-28 px-4 relative bg-[#050810]">
      <motion.div
        className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        {cards.map((card, i) => (
          <motion.div
            key={card.title}
            variants={cardVariants}
            whileHover={{ y: -10, scale: 1.02 }}
            className={`space-y-6 glass-card p-8 group relative overflow-hidden ${
              card.featured ? "border-[#6366F1]/30" : ""
            }`}
          >
            {/* Hover glow blob */}
            <div className={`absolute -top-12 -right-12 w-40 h-40 bg-gradient-to-br ${card.glowColor} to-transparent rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-700`}></div>
            
            <motion.div
              className={`w-14 h-14 rounded-2xl ${card.symbolBg} flex items-center justify-center ${card.symbolColor} font-black text-xl relative z-10`}
              whileHover={{ rotate: [0, -10, 10, 0], scale: 1.15 }}
              transition={{ duration: 0.5 }}
            >
              {card.symbol}
            </motion.div>
            <h2 className="text-2xl font-bold text-white relative z-10">{card.title}</h2>
            <p className="text-zinc-400 leading-relaxed relative z-10">{card.text}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
