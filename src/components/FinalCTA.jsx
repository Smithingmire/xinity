"use client";

import { motion } from "framer-motion";
import { ArrowRight, Rocket } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="py-36 relative overflow-hidden bg-[#050810]">
      {/* Multi-layered background */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#6366F1]/10 via-transparent to-transparent"></div>
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#6366F1] rounded-full blur-[200px] opacity-15"
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card p-14 border border-[#6366F1]/30 relative overflow-hidden"
        >
          {/* Animated corner accents */}
          <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-[#6366F1]/40 rounded-tl-[1.25rem]"></div>
          <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-[#22D3EE]/40 rounded-br-[1.25rem]"></div>

          <motion.div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#6366F1]/10 border border-[#6366F1]/30 text-[#A78BFA] text-xs font-bold tracking-wider mb-8"
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <Rocket className="w-3 h-3" /> LAUNCH YOUR CAREER
          </motion.div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight">
            Ready to Build Your<br /><span className="gradient-text">Legacy?</span>
          </h2>
          <p className="text-xl text-zinc-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            Join the ultimate ecosystem for hackathon participants. Find your team, get inspired, and win the next big event.
          </p>
          
          <motion.a
            href="#register"
            className="px-12 py-5 bg-[#6366F1] hover:bg-[#4F46E5] text-white font-black text-xl rounded-full glow-btn transition-all duration-300 inline-flex items-center gap-3 relative overflow-hidden group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
            Join the Community <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
