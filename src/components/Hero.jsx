"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Terminal, ChevronDown, Zap } from "lucide-react";

const floatingParticles = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  size: Math.random() * 3 + 1.5,
  x: Math.random() * 100,
  y: Math.random() * 100,
  duration: Math.random() * 8 + 10,
  delay: Math.random() * 5,
  color: ["#B66DFF", "#00FFFF", "#FF6EC7", "#00FFAB"][i % 4],
}));

export function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050810] px-4">
      {/* Neon Grid + Dark Background */}
      <div className="absolute inset-0">
        {/* Grid lines with neon tint */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(182,109,255,0.015)_1px,transparent_1px)] bg-[size:60px_60px]"></div>

        {/* Neon glow orbs */}
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-[#B66DFF] blur-[180px]"
        />
        <motion.div
          animate={{ scale: [1, 1.4, 1], opacity: [0.1, 0.25, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute right-[-5%] bottom-[10%] h-[400px] w-[400px] rounded-full bg-[#00FFFF] blur-[160px]"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.08, 0.2, 0.08] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 6 }}
          className="absolute left-[10%] bottom-[20%] h-[350px] w-[350px] rounded-full bg-[#FF6EC7] blur-[150px]"
        />
        <motion.div
          animate={{ scale: [1, 1.25, 1], opacity: [0.05, 0.15, 0.05] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute left-[60%] top-[15%] h-[250px] w-[250px] rounded-full bg-[#00FFAB] blur-[130px]"
        />
      </div>

      {/* Floating neon particles */}
      {mounted && floatingParticles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{ width: p.size, height: p.size, left: `${p.x}%`, top: `${p.y}%`, backgroundColor: p.color, boxShadow: `0 0 ${p.size * 3}px ${p.color}50` }}
          animate={{
            y: [0, -50, 0],
            x: [0, 25, -15, 0],
            opacity: [0.2, 0.7, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
        />
      ))}

      <div className="z-10 text-center space-y-8 max-w-4xl mx-auto mt-20">
        <motion.div
          initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Top badge */}
          <motion.div
            className="flex items-center justify-center mb-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <span className="flex items-center gap-2 py-2 px-5 rounded-full bg-[#B66DFF]/8 border border-[#B66DFF]/20 text-[#B66DFF] text-sm font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(182,109,255,0.15)] animate-glow-pulse">
              <Zap className="w-3.5 h-3.5" />Official Xinity Platform
            </span>
          </motion.div>

          {/* Main heading */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-6 text-white leading-tight">
            <motion.span
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="block"
            >
              Build.
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="block"
            >
              Learn.
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="block gradient-text"
              style={{ textShadow: "0 0 60px rgba(182,109,255,0.15)" }}
            >
              Grow.
            </motion.span>
          </h1>

          {/* Subtitle */}
          <motion.p
            className="text-lg md:text-xl text-zinc-500 max-w-2xl mx-auto font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            Join Xinity's official hackathon community to collaborate, learn, and win. Discover events, find teammates, and showcase your best projects.
          </motion.p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-8 pt-6"
        >
          <motion.a
            href="#register"
            className="group relative inline-flex items-center gap-2 px-8 py-4 bg-[#B66DFF] hover:bg-[#9945FF] text-white font-bold rounded-xl overflow-hidden transition-all duration-300 shadow-[0_0_25px_rgba(182,109,255,0.4)] hover:shadow-[0_0_40px_rgba(182,109,255,0.6)]"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
            Join Community
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.a>
          <motion.a
            href="#hackathons"
            className="px-8 py-4 bg-[#00FFFF]/5 hover:bg-[#00FFFF]/10 text-[#00FFFF] font-bold rounded-xl backdrop-blur-sm border border-[#00FFFF]/15 hover:border-[#00FFFF]/30 transition-all duration-300 shadow-[0_0_15px_rgba(0,255,255,0.05)] hover:shadow-[0_0_30px_rgba(0,255,255,0.15)]"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            Explore Hackathons
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown className="w-5 h-5 text-zinc-700" />
      </motion.div>
    </section>
  );
}
