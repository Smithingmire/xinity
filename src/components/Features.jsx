"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Users, Crosshair, BookOpen, Trophy, MessageSquare, X, ExternalLink, Medal, Award } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Team Finder",
    description: "Find the perfect teammates based on skills and complementary strengths.",
    gradient: "from-[#6366F1] to-[#A78BFA]",
    action: "scroll",
    target: "#team-matcher",
  },
  {
    icon: Crosshair,
    title: "Hackathon Tracker",
    description: "Stay updated on upcoming hackathons and easily manage your registrations.",
    gradient: "from-[#22D3EE] to-[#6366F1]",
    action: "scroll",
    target: "#hackathons",
  },
  {
    icon: BookOpen,
    title: "Learning Resources",
    description: "Access curated tutorials and tools to level up your development skills.",
    gradient: "from-[#A78BFA] to-[#EC4899]",
    action: "modal",
    modalType: "resources",
  },
  {
    icon: Trophy,
    title: "Leaderboard",
    description: "Earn points by participating in events and climb the global ranks.",
    gradient: "from-[#F59E0B] to-[#EF4444]",
    action: "modal",
    modalType: "leaderboard",
  },
  {
    icon: MessageSquare,
    title: "Community Chat",
    description: "Connect with like-minded builders, mentors, and past winners.",
    gradient: "from-[#10B981] to-[#22D3EE]",
    action: "scroll",
    target: "#team-matcher",
  },
];

const resources = [
  { category: "Frontend", items: [
    { name: "React Documentation", url: "https://react.dev", desc: "Official React docs" },
    { name: "Next.js Learn", url: "https://nextjs.org/learn", desc: "Interactive Next.js tutorial" },
    { name: "CSS Tricks", url: "https://css-tricks.com", desc: "Tips and tricks for modern CSS" },
  ]},
  { category: "Backend", items: [
    { name: "Node.js Guide", url: "https://nodejs.org/en/docs/guides", desc: "Official Node.js guides" },
    { name: "Firebase Docs", url: "https://firebase.google.com/docs", desc: "Firebase documentation" },
    { name: "REST API Design", url: "https://restfulapi.net", desc: "Best practices for REST APIs" },
  ]},
  { category: "AI / ML", items: [
    { name: "Hugging Face", url: "https://huggingface.co", desc: "Open-source AI models & datasets" },
    { name: "TensorFlow.js", url: "https://www.tensorflow.org/js", desc: "ML in the browser" },
    { name: "OpenAI Cookbook", url: "https://cookbook.openai.com", desc: "Example code and guides" },
  ]},
  { category: "Tools", items: [
    { name: "Figma", url: "https://figma.com", desc: "Collaborative design tool" },
    { name: "GitHub", url: "https://github.com", desc: "Code hosting & collaboration" },
    { name: "Vercel", url: "https://vercel.com", desc: "Deploy your frontend instantly" },
  ]},
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Features() {
  const [activeModal, setActiveModal] = useState(null);
  const [winners, setWinners] = useState([]);

  useEffect(() => {
    if (activeModal === "leaderboard") {
      fetch("/api/projects")
        .then((r) => r.json())
        .then((data) => setWinners(data))
        .catch(() => {});
    }
  }, [activeModal]);

  const handleFeatureClick = (feature) => {
    if (feature.action === "scroll") {
      const el = document.querySelector(feature.target);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else if (feature.action === "modal") {
      setActiveModal(feature.modalType);
    }
  };

  const medalColors = ["#FFD700", "#C0C0C0", "#CD7F32"];
  const medalIcons = [Trophy, Medal, Award];

  return (
    <section id="features" className="py-28 bg-[#050810] relative">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-black mb-5">
            Everything You Need to <span className="gradient-text">Win</span>
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Xinity Hub provides a comprehensive ecosystem built specifically to help you discover events, build teams, and showcase your best work.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              onClick={() => handleFeatureClick(feature)}
              className="glass-card p-8 group relative overflow-hidden cursor-pointer"
            >
              <div className={`absolute inset-0 rounded-[1.25rem] bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-[0.08] transition-opacity duration-500`}></div>
              
              <motion.div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} bg-opacity-20 flex items-center justify-center mb-6 relative z-10`}
                style={{ background: `linear-gradient(135deg, rgba(99,102,241,0.15), rgba(34,211,238,0.15))` }}
                whileHover={{ rotate: 5, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <feature.icon className="w-7 h-7 text-[#22D3EE] group-hover:text-white transition-colors duration-300" />
              </motion.div>
              <h3 className="text-2xl font-bold text-white mb-3 relative z-10">{feature.title}</h3>
              <p className="text-zinc-400 leading-relaxed relative z-10">{feature.description}</p>

              <div className={`absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-60 transition-opacity duration-500`}></div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Leaderboard Modal */}
      <AnimatePresence>
        {activeModal === "leaderboard" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setActiveModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="glass-card p-8 max-w-lg w-full relative max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={() => setActiveModal(null)} className="absolute top-4 right-4 text-zinc-400 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F59E0B] to-[#EF4444] flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-white">Leaderboard</h3>
                  <p className="text-zinc-500 text-sm">Past hackathon winners</p>
                </div>
              </div>

              <div className="space-y-4">
                {winners.map((project, i) => {
                  const MedalIcon = medalIcons[i] || Award;
                  return (
                    <motion.div
                      key={project.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-4 p-4 bg-white/[0.03] rounded-xl border border-white/10 hover:border-yellow-500/30 transition-all"
                    >
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 font-black text-lg"
                        style={{
                          backgroundColor: `${medalColors[i] || "#6366F1"}15`,
                          color: medalColors[i] || "#6366F1",
                        }}
                      >
                        <MedalIcon className="w-6 h-6" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white font-bold text-sm">{project.name}</p>
                        <p className="text-zinc-500 text-xs">{project.team}</p>
                        <p className="text-zinc-400 text-xs mt-1 truncate">{project.description}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <span
                          className="text-xs px-2 py-1 rounded-full font-bold"
                          style={{
                            backgroundColor: `${medalColors[i] || "#6366F1"}20`,
                            color: medalColors[i] || "#6366F1",
                          }}
                        >
                          #{i + 1}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Resources Modal */}
      <AnimatePresence>
        {activeModal === "resources" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setActiveModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="glass-card p-8 max-w-2xl w-full relative max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={() => setActiveModal(null)} className="absolute top-4 right-4 text-zinc-400 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#A78BFA] to-[#EC4899] flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-white">Learning Resources</h3>
                  <p className="text-zinc-500 text-sm">Curated tools and tutorials</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {resources.map((cat) => (
                  <div key={cat.category}>
                    <h4 className="text-sm font-bold text-[#22D3EE] mb-3 tracking-wider uppercase">{cat.category}</h4>
                    <div className="space-y-2">
                      {cat.items.map((item) => (
                        <a
                          key={item.name}
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 p-3 bg-white/[0.03] rounded-xl border border-white/5 hover:border-[#6366F1]/30 hover:bg-white/[0.06] transition-all group"
                        >
                          <div className="flex-1 min-w-0">
                            <p className="text-white text-sm font-semibold group-hover:text-[#22D3EE] transition-colors">{item.name}</p>
                            <p className="text-zinc-500 text-xs">{item.desc}</p>
                          </div>
                          <ExternalLink className="w-3.5 h-3.5 text-zinc-600 group-hover:text-[#6366F1] transition-colors flex-shrink-0" />
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
