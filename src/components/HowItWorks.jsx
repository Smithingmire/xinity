"use client";

import { motion } from "framer-motion";
import { UserPlus, Link2, Code, Zap, Star } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    title: "1. Join",
    description: "Sign up and create your developer profile.",
    color: "#6366F1",
  },
  {
    icon: Link2,
    title: "2. Connect",
    description: "Find the perfect team based on your skills.",
    color: "#22D3EE",
  },
  {
    icon: Code,
    title: "3. Build",
    description: "Work on world-changing ideas together.",
    color: "#A78BFA",
  },
  {
    icon: Zap,
    title: "4. Compete",
    description: "Join official Xinity ecosystem hackathons.",
    color: "#F59E0B",
  },
  {
    icon: Star,
    title: "5. Showcase",
    description: "Share your projects with the global community.",
    color: "#10B981",
  },
];

export function HowItWorks() {
  return (
    <section className="py-28 bg-[#050810] relative overflow-hidden">
      {/* Center timeline line */}
      <div className="absolute left-1/2 top-0 w-[1px] h-full bg-gradient-to-b from-transparent via-[#6366F1]/30 to-transparent hidden md:block"></div>
      
      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            How It <span className="gradient-text">Works</span>
          </h2>
        </motion.div>

        <div className="space-y-16">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className={`flex flex-col md:flex-row items-center gap-8 ${
                i % 2 === 0 ? "md:flex-row-reverse text-center md:text-left" : "text-center md:text-right"
              }`}
            >
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-zinc-400">{step.description}</p>
              </div>
              
              <motion.div
                className="w-18 h-18 rounded-full bg-[#050810] border-2 flex items-center justify-center relative z-10"
                style={{
                  borderColor: step.color,
                  boxShadow: `0 0 25px ${step.color}50, 0 0 50px ${step.color}20`,
                }}
                whileHover={{ scale: 1.2, rotate: 15 }}
                whileInView={{
                  boxShadow: [
                    `0 0 15px ${step.color}30`,
                    `0 0 35px ${step.color}60`,
                    `0 0 15px ${step.color}30`,
                  ],
                }}
                transition={{ boxShadow: { duration: 2, repeat: Infinity }, scale: { type: "spring" } }}
                viewport={{ once: true }}
              >
                <step.icon className="w-8 h-8" style={{ color: step.color }} />
              </motion.div>
              
              <div className="flex-1 md:block hidden"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
