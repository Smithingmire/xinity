"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { BrainCircuit, Sparkles, Lightbulb } from "lucide-react";

const ideas = [
  "An AI-powered app that translates sign language into text in real-time.",
  "A decentralized marketplace for computing power.",
  "A habit-tracking RPG where your daily tasks are quests.",
  "An extension that verifies the credibility of news articles using blockchain.",
  "An AR app indicating wheelchair accessible routes on city streets.",
  "A collaborative code editor that uses AI to suggest improvements in real-time.",
  "A platform that gamifies learning cybersecurity through interactive CTF challenges.",
];

export function AIIdeaGenerator() {
  const [idea, setIdea] = useState(null);
  const [loading, setLoading] = useState(false);
  const [ideaKey, setIdeaKey] = useState(0);

  const generateIdea = () => {
    setLoading(true);
    setIdea(null);
    setTimeout(() => {
      const randomIdea = ideas[Math.floor(Math.random() * ideas.length)];
      setIdea(randomIdea);
      setIdeaKey(prev => prev + 1);
      setLoading(false);
    }, 1500);
  };

  return (
    <section className="py-28 bg-[#050810] relative">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#A78BFA]/10 border border-[#A78BFA]/30 text-[#A78BFA] text-xs font-bold tracking-wider mb-6"
            animate={{ boxShadow: ["0 0 10px rgba(167,139,250,0.2)", "0 0 25px rgba(167,139,250,0.4)", "0 0 10px rgba(167,139,250,0.2)"] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Lightbulb className="w-3 h-3" /> AI-POWERED
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            AI Idea <span className="gradient-text">Generator</span>
          </h2>
          <p className="text-zinc-400 mb-12 max-w-2xl mx-auto text-lg">
            Stuck on what to build? Let our AI suggest a winning hackathon project idea for you.
          </p>
        </motion.div>

        <motion.button 
          onClick={generateIdea}
          disabled={loading}
          className="relative inline-flex h-16 active:scale-95 overflow-hidden rounded-full p-[2px] focus:outline-none focus:ring-2 focus:ring-[#6366F1]/50 focus:ring-offset-2 focus:ring-offset-[#050810] mb-12"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#A78BFA_0%,#6366F1_25%,#22D3EE_50%,#6366F1_75%,#A78BFA_100%)]" />
          <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-[#0F1629] px-10 font-bold text-white backdrop-blur-3xl gap-3 text-lg">
            {loading ? (
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                <BrainCircuit className="w-5 h-5 text-[#A78BFA]" />
              </motion.div>
            ) : (
              <Sparkles className="w-5 h-5 text-[#22D3EE]" />
            )}
            {loading ? "Generating..." : "Generate Idea"}
          </span>
        </motion.button>

        <div className="min-h-[140px]">
          <AnimatePresence mode="wait">
            {idea && (
              <motion.div 
                key={ideaKey}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="glass-card p-8 md:p-10 border border-[#22D3EE]/30 relative overflow-hidden"
              >
                <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#A78BFA] rounded-full blur-[80px] opacity-15"></div>
                <div className="relative z-10">
                  <div className="text-2xl font-bold text-white mb-4 flex items-center justify-center gap-3">
                    <BrainCircuit className="text-[#A78BFA]" />
                    Your Project Idea
                  </div>
                  <p className="text-xl text-[#22D3EE] leading-relaxed font-medium">
                    &quot;{idea}&quot;
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
