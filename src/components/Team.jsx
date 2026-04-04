"use client";

import { motion } from "framer-motion";
import { UserCheck } from "lucide-react";

export function Team() {
  const team = [
    { name: "Kiran Patil", role: "Managing Head" },
    { name: "Shivam Pandey", role: "Tech Head" },
    { name: "Samim Mondal", role: "Design Head" },
    { name: "Kishan M Patil", role: "Organising Head" },
  ];

  return (
    <section id="team" className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-white mb-4">ORGANIZING TEAM</h2>
          <p className="text-zinc-400">Meet the minds behind the WebX Challenge.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="group bg-white/5 border border-white/10 p-6 rounded-3xl backdrop-blur-sm text-center hover:bg-orange-950/20 transition-all duration-300"
            >
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-orange-400 to-red-600 rounded-full flex items-center justify-center mb-4 shadow-lg shadow-orange-500/20">
                <UserCheck className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-1 group-hover:text-orange-400 transition-colors">{member.name}</h3>
              <p className="text-zinc-400 text-sm">{member.role}</p>
              <p className="text-zinc-600 text-xs mt-2">Xinity Hackathon Community</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
