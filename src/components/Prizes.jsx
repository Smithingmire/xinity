"use client";

import { motion } from "framer-motion";
import { Award, Briefcase, Globe, Star } from "lucide-react";

export function Prizes() {
  const prizes = [
    {
      title: "Tech Team Core Member",
      desc: "An official spot as an Xinity Hackathon Community Tech Team Member.",
      icon: <Briefcase className="w-8 h-8 text-orange-400" />
    },
    {
      title: "Live Feature",
      desc: "Your work featured live on the official Xinity website.",
      icon: <Globe className="w-8 h-8 text-orange-400" />
    },
    {
      title: "Community Recognition",
      desc: "Recognition across the vast Xinity community.",
      icon: <Star className="w-8 h-8 text-orange-400" />
    },
    {
      title: "Certificate",
      desc: "Official Certificate of Achievement for winning the challenge.",
      icon: <Award className="w-8 h-8 text-orange-400" />
    }
  ];

  return (
    <section id="prizes" className="py-24 px-4 relative flex items-center justify-center">
      <div className="max-w-6xl w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 via-orange-500 to-red-600 inline-block mb-4">
            WHAT WINNERS GET
          </h2>
          <p className="text-zinc-400 text-lg">The rewards for the ultimate redesign champion.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {prizes.map((prize, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative bg-black/40 border border-white/10 p-8 rounded-[2rem] backdrop-blur-md overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="p-4 bg-white/5 rounded-2xl w-fit mb-6 border border-white/5 group-hover:border-orange-500/50 transition-colors">
                  {prize.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{prize.title}</h3>
                <p className="text-zinc-400 leading-relaxed text-sm">{prize.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
