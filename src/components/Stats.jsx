"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";

const stats = [
  { label: "Developers", value: 1000, suffix: "+" },
  { label: "Hackathons", value: 50, suffix: "+" },
  { label: "Projects", value: 200, suffix: "+" },
  { label: "Winners", value: 75, suffix: "+" },
];

function CountUp({ target, suffix }) {
  const ref = useRef(null);
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));

  useEffect(() => {
    const controls = animate(count, target, {
      duration: 2.5,
      ease: "easeOut",
    });
    const unsubscribe = rounded.on("change", (v) => {
      if (ref.current) {
        ref.current.textContent = v + suffix;
      }
    });
    return () => { controls.stop(); unsubscribe(); };
  }, [count, target, rounded, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

export function Stats() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.08)_0%,transparent_70%)]"></div>
      <div className="section-divider absolute top-0 left-0 right-0"></div>
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8, scale: 1.03 }}
              className="text-center p-8 glass-card relative group cursor-default"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 rounded-[1.25rem] bg-gradient-to-br from-[#6366F1]/10 to-[#22D3EE]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <div className="text-4xl md:text-5xl font-black gradient-text mb-3 tracking-tight">
                  <CountUp target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-zinc-400 font-semibold tracking-widest uppercase text-xs">
                  {stat.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="section-divider absolute bottom-0 left-0 right-0"></div>
    </section>
  );
}
