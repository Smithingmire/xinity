"use client";

import { motion } from "framer-motion";
import { Sparkles, Rocket } from "lucide-react";

export function TeamMatcher() {
  return (
    <section id="team-matcher" className="py-28 relative">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          className="glass-card p-12 md:p-16 relative overflow-hidden text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="absolute top-[-80px] right-[-80px] w-72 h-72 bg-[#7C3AED] rounded-full blur-[140px] opacity-10"></div>
          <div className="absolute bottom-[-60px] left-[-60px] w-56 h-56 bg-[#06B6D4] rounded-full blur-[120px] opacity-8"></div>

          <motion.div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#7C3AED]/8 border border-[#7C3AED]/15 text-[#7C3AED] text-xs font-bold tracking-wider mb-6"
            animate={{ boxShadow: ["0 0 8px rgba(124,58,237,0.1)", "0 0 16px rgba(124,58,237,0.2)", "0 0 8px rgba(124,58,237,0.1)"] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Sparkles className="w-3 h-3" /> COMING SOON
          </motion.div>

          <div className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-[#7C3AED]/10 to-[#06B6D4]/10 border border-white/[0.04] flex items-center justify-center">
            <Rocket className="w-10 h-10 text-[#7C3AED]/60" />
          </div>

          <h2 className="text-3xl md:text-4xl font-black mb-4">
            Team <span className="gradient-text">Matcher</span>
          </h2>
          <p className="text-zinc-500 max-w-md mx-auto mb-8 leading-relaxed">
            Our smart team matching system is being built. Soon you'll be able to find the perfect teammates, connect, and chat — all in one place.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {["Smart Matching", "Real-time Chat", "Connection Requests", "Skill-based Search"].map((feature) => (
              <span key={feature} className="px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.05] text-zinc-500 text-xs font-medium">
                {feature}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
