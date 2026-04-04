"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const rules = [
  "Participation is open to solo individuals or teams of maximum 3 members.",
  "All participants must be currently enrolled college students.",
  "Inter-college and inter-specialization teams are allowed.",
  "One member must be designated as the Team Lead for all communication.",
  "A participant cannot register in more than one team.",
  "Team composition cannot be changed after registration is confirmed.",
  "Round 1: Submit your redesign concept using the official XINITY PPT Template in PDF format before the deadline.",
  "Round 2: Selected teams must present a fully functional, working webpage to the judges offline.",
  "All team members must be present on the day of Round 2.",
  "Late submissions will not be accepted under any circumstances.",
  "AI tools are officially allowed for design, ideation, and development.",
  "All submitted work must be 100% original plagiarism will result in immediate disqualification.",
  "Judges' decisions are final and binding.",
  "Respectful behaviour toward all judges, organizers, and participants is mandatory at all times."
];

export function Rules() {
  return (
    <section id="rules" className="py-24 px-4 relative">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center">
          <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-red-500 inline-block">
            RULES & GUIDELINES
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl bg-zinc-900/50 backdrop-blur-md border border-zinc-800"
          >
            <h3 className="text-2xl font-bold mb-2">ROUND 1</h3>
            <p className="text-orange-400 font-semibold mb-4">[ONLINE] 2-3 APRIL 2026</p>
            <p className="text-zinc-400">Submit your idea in the official Xinity Template presentation provided.</p>
            <a 
              href="https://webxchallenge.xinity-officall.workers.dev/ppt-temp-WEB-X-CHALLENGE.pptx"
              className="inline-block mt-6 px-6 py-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors text-sm"
              target="_blank" rel="noopener noreferrer"
            >
              DOWNLOAD TEMPLATE
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-8 rounded-3xl bg-orange-900/10 backdrop-blur-md border border-orange-500/20"
          >
            <h3 className="text-2xl font-bold mb-2">ROUND 2</h3>
            <p className="text-orange-400 font-semibold mb-4">[OFFLINE] 4 APRIL 2026</p>
            <p className="text-zinc-400">Present your creative fully functional webpage to the judging panel.</p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-black/40 p-8 md:p-12 rounded-[2rem] border border-white/5 backdrop-blur-xl"
        >
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
            {rules.map((rule, idx) => (
              <li key={idx} className="flex gap-3 items-start">
                <CheckCircle2 className="w-5 h-5 text-orange-500 mt-1 flex-shrink-0" />
                <span className="text-zinc-300 text-sm leading-relaxed">{rule}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
