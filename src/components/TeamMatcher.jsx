"use client";

import { motion } from "framer-motion";
import { Users, Code, Layout, Lock } from "lucide-react";

export function TeamMatcher() {
  return (
    <section id="team-matcher" className="py-28 relative">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-zinc-400 text-xs font-bold tracking-wider mb-5">
            <Users className="w-3 h-3 text-[#38BDF8]" /> FIND YOUR SQUAD
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Team <span className="gradient-text">Finder</span>
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
            Connect with participants, match with complementary skills, and build your dream team.
            Our smart matching algorithm is currently in development.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card p-10 md:p-16 text-center relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#6366F1] rounded-full blur-[150px] opacity-[0.08]"></div>
            
            <div className="relative z-10 flex flex-col items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center mb-6 shadow-xl">
                <Lock className="w-8 h-8 text-zinc-400" />
              </div>
              
              <h3 className="text-3xl font-bold text-white mb-4">Coming Soon</h3>
              <p className="text-zinc-400 max-w-lg mb-8 leading-relaxed">
                We&apos;re currently polishing the Team Matcher to ensure the best possible experience. 
                Register for the community now, and you&apos;ll be the first to know when it goes live!
              </p>
              
              <a href="#register" className="px-8 py-3.5 rounded-full bg-white/[0.05] hover:bg-white/[0.08] border border-white/10 text-white font-medium transition-all hover:border-[#38BDF8]/30 flex items-center gap-2">
                Register to stay updated
              </a>
            </div>
            
            {/* Background floating icons */}
            <Users className="absolute top-10 left-10 w-16 h-16 text-white/[0.01] animate-float rotate-12" />
            <Code className="absolute bottom-10 right-10 w-24 h-24 text-white/[0.02] animate-float-delay -rotate-12" />
            <Layout className="absolute bottom-20 left-20 w-12 h-12 text-[#38BDF8]/[0.02] animate-float-slow" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
