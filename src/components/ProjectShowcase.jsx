"use client";

import { motion } from "framer-motion";
import { Code2, ExternalLink } from "lucide-react";
import { useState, useEffect } from "react";

export function ProjectShowcase() {
  const [projectsList, setProjectsList] = useState([]);

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => res.json())
      .then((data) => setProjectsList(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <section className="py-28 bg-[#050810] relative">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Project <span className="gradient-text">Showcase</span>
          </h2>
          <p className="text-zinc-400 text-lg">Winning projects from past hackathons.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projectsList.map((p, i) => (
            <motion.div
              key={p._id || p.name}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="glass-card overflow-hidden group"
            >
              <div className="relative h-52 overflow-hidden">
                <motion.img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-90 transition-opacity duration-700"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.7 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050810] via-[#050810]/40 to-transparent"></div>
                <div className="absolute top-4 right-4 px-3 py-1.5 bg-[#6366F1]/80 backdrop-blur-md rounded-full text-xs font-bold text-white shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Featured
                </div>
              </div>

              <div className="p-7 relative">
                <div className="text-[#22D3EE] font-semibold text-sm mb-2 tracking-wide">{p.team}</div>
                <h3 className="text-2xl font-bold text-white mb-3">{p.name}</h3>
                <p className="text-zinc-400 mb-6 leading-relaxed text-sm">{p.description}</p>

                <div className="flex gap-3">
                  <motion.a
                    href={p.github || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2 bg-[#6366F1]/15 rounded-xl text-white text-sm hover:bg-[#6366F1]/30 transition-colors border border-[#6366F1]/30"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Code2 className="w-4 h-4" /> Code
                  </motion.a>
                  <motion.a
                    href={p.demo || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2 rounded-xl text-white text-sm border border-[#22D3EE]/40 bg-[#22D3EE]/10 hover:bg-[#22D3EE]/20 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ExternalLink className="w-4 h-4" /> Demo
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
