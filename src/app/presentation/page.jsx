"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Users,
  Crosshair,
  BrainCircuit,
  MessageSquare,
  Trophy,
  Rocket,
  Target,
  Layers,
  Shield,
  Globe,
  Zap,
  ArrowRight,
  Home,
} from "lucide-react";

/* ─── slide data ─── */
const slides = [
  {
    id: "title",
    badge: "HACKATHON PROJECT PRESENTATION",
    heading: "Xinity Hub",
    subtitle: "The Ultimate Hackathon Ecosystem",
    body: "A centralized platform where developers, designers, and creators connect to collaborate, compete, and win hackathons together.",
    icon: Rocket,
    gradient: "from-[#B66DFF] to-[#00FFFF]",
    accentColor: "#B66DFF",
  },
  {
    id: "problem",
    badge: "THE PROBLEM",
    heading: "Why We Built This",
    subtitle: "Challenges in the Hackathon World",
    bullets: [
      "Finding the right teammates with complementary skills is difficult and time-consuming.",
      "Hackathon information is scattered across multiple platforms with no central hub.",
      "Beginners struggle to get started — no mentorship, resources, or community support.",
      "No platform exists that combines team-building, event tracking, and idea generation in one place.",
    ],
    icon: Target,
    gradient: "from-[#FF6EC7] to-[#B66DFF]",
    accentColor: "#FF6EC7",
  },
  {
    id: "solution",
    badge: "OUR SOLUTION",
    heading: "Xinity Hub Platform",
    subtitle: "Everything in One Place",
    bullets: [
      "Smart Team Matcher — find teammates based on complementary skills and interests.",
      "Hackathon Tracker — discover and track upcoming events across the globe.",
      "AI Idea Generator — get AI-powered project suggestions when you're stuck.",
      "Real-time Chat & Connections — network, collaborate, and communicate seamlessly.",
      "Leaderboard & Project Showcase — earn recognition and showcase your best work.",
    ],
    icon: Layers,
    gradient: "from-[#00FFFF] to-[#00FFAB]",
    accentColor: "#00FFFF",
  },
  {
    id: "features",
    badge: "KEY FEATURES",
    heading: "Platform Features",
    subtitle: "Built for Hackers, by Hackers",
    features: [
      { icon: Users, title: "Team Finder", desc: "Skill-based smart matching with connection requests" },
      { icon: Crosshair, title: "Hackathon Tracker", desc: "Live tracking of upcoming events & registrations" },
      { icon: BrainCircuit, title: "AI Idea Generator", desc: "AI-powered project idea suggestions" },
      { icon: MessageSquare, title: "Real-time Chat", desc: "Instant messaging with accepted connections" },
      { icon: Trophy, title: "Leaderboard", desc: "Rankings based on participation & wins" },
      { icon: Globe, title: "Community Hub", desc: "Resources, mentorship & collaboration tools" },
    ],
    icon: Zap,
    gradient: "from-[#B66DFF] to-[#FF6EC7]",
    accentColor: "#B66DFF",
  },
  {
    id: "tech",
    badge: "TECHNOLOGY STACK",
    heading: "Tech Stack",
    subtitle: "Modern, Scalable & Performant",
    techStack: [
      { category: "Frontend", items: ["Next.js (React)", "Framer Motion", "Tailwind CSS", "Lucide Icons"] },
      { category: "Backend", items: ["Next.js API Routes", "Firebase Admin SDK", "RESTful APIs"] },
      { category: "Database & Auth", items: ["Firebase Firestore", "Firebase Authentication", "Real-time Sync"] },
      { category: "Deployment", items: ["Vercel", "GitHub CI/CD", "Edge Functions"] },
    ],
    icon: Layers,
    gradient: "from-[#00FFAB] to-[#00FFFF]",
    accentColor: "#00FFAB",
  },
  {
    id: "architecture",
    badge: "SYSTEM DESIGN",
    heading: "Architecture",
    subtitle: "How It All Connects",
    archItems: [
      { label: "Client Layer", desc: "Next.js SSR + CSR with Framer Motion animations", color: "#B66DFF" },
      { label: "API Layer", desc: "Next.js API routes handling all business logic", color: "#00FFFF" },
      { label: "Auth Layer", desc: "Firebase Auth with session-based state management", color: "#FF6EC7" },
      { label: "Data Layer", desc: "Firestore collections: users, teams, connections, hackathons", color: "#00FFAB" },
      { label: "Real-time Layer", desc: "Firestore listeners for live chat & notifications", color: "#FFD600" },
    ],
    icon: Shield,
    gradient: "from-[#00FFFF] to-[#B66DFF]",
    accentColor: "#00FFFF",
  },
  {
    id: "impact",
    badge: "IMPACT & METRICS",
    heading: "By the Numbers",
    subtitle: "Building a Thriving Community",
    stats: [
      { value: "1000+", label: "Developers Registered" },
      { value: "50+", label: "Hackathons Tracked" },
      { value: "200+", label: "Projects Showcased" },
      { value: "75+", label: "Winners Celebrated" },
    ],
    impactPoints: [
      "Reduces team formation time from days to minutes.",
      "Provides equal access to hackathon opportunities globally.",
      "Bridges the gap between beginners and experienced developers.",
      "Creates a lasting portfolio showcase for all participants.",
    ],
    icon: Trophy,
    gradient: "from-[#FFD600] to-[#FF6EC7]",
    accentColor: "#FFD600",
  },
  {
    id: "future",
    badge: "FUTURE ROADMAP",
    heading: "What's Next",
    subtitle: "Upcoming Features & Vision",
    bullets: [
      "Advanced AI-powered team matching with ML-based compatibility scores.",
      "Integrated video conferencing for remote hackathon collaboration.",
      "Mentor matching system connecting beginners with industry experts.",
      "Hackathon organizer dashboard for creating and managing events.",
      "Mobile app for on-the-go hackathon management.",
      "Blockchain-based achievement certificates and NFT badges.",
    ],
    icon: Rocket,
    gradient: "from-[#B66DFF] to-[#00FFFF]",
    accentColor: "#B66DFF",
  },
  {
    id: "team",
    badge: "THE TEAM",
    heading: "Meet the Builders",
    subtitle: "Passionate Developers & Designers",
    teamMembers: [
      { name: "Smit Hingmire", role: "Full-Stack Developer & Team Lead" },
    ],
    body: "We are a passionate team of developers and designers dedicated to making the hackathon experience better for everyone. Our mission is to build the most comprehensive hackathon ecosystem in the world.",
    icon: Users,
    gradient: "from-[#00FFFF] to-[#00FFAB]",
    accentColor: "#00FFFF",
  },
  {
    id: "closing",
    badge: "THANK YOU",
    heading: "Let's Build Together",
    subtitle: "Join the Xinity Hub Community",
    body: "Xinity Hub is more than a platform — it's a movement. We're building the future of hackathon collaboration, one team at a time. Join us and be part of something extraordinary.",
    icon: Zap,
    gradient: "from-[#FF6EC7] to-[#B66DFF]",
    accentColor: "#FF6EC7",
    isCTA: true,
  },
];

/* ─── animation variants ─── */
const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? 600 : -600, opacity: 0, scale: 0.92 }),
  center: { x: 0, opacity: 1, scale: 1 },
  exit: (dir) => ({ x: dir < 0 ? 600 : -600, opacity: 0, scale: 0.92 }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

/* ─── component ─── */
export default function PresentationPage() {
  const [[page, direction], setPage] = useState([0, 0]);

  const paginate = (newDir) => {
    setPage(([prev]) => {
      const next = prev + newDir;
      if (next < 0 || next >= slides.length) return [prev, 0];
      return [next, newDir];
    });
  };

  const goTo = (index) => {
    setPage(([prev]) => [index, index > prev ? 1 : -1]);
  };

  const slide = slides[page];

  return (
    <div className="min-h-screen bg-[#050810] text-white flex flex-col relative overflow-hidden select-none">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,255,255,0.012)_1px,transparent_1px),linear-gradient(to_bottom,rgba(182,109,255,0.012)_1px,transparent_1px)] bg-[size:60px_60px]" />
        <motion.div
          key={slide.id + "-glow"}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.15 }}
          transition={{ duration: 1 }}
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full blur-[180px]"
          style={{ backgroundColor: slide.accentColor }}
        />
      </div>

      {/* Top bar */}
      <header className="relative z-30 flex items-center justify-between px-6 md:px-10 py-4 border-b border-white/[0.04] bg-[#050810]/80 backdrop-blur-2xl">
        <a href="/" className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors text-sm font-medium">
          <Home className="w-4 h-4" /> Back to Site
        </a>
        <span className="text-zinc-600 text-sm font-mono">
          {String(page + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
        </span>
      </header>

      {/* Main slide area */}
      <main className="flex-1 relative z-10 flex items-center justify-center px-4 md:px-12 py-8">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={page}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 200, damping: 28 }}
            className="w-full max-w-5xl"
          >
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="space-y-8"
            >
              {/* Badge */}
              <motion.div variants={fadeUp} className="flex items-center gap-3">
                <span
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-[0.2em] border"
                  style={{
                    backgroundColor: `${slide.accentColor}10`,
                    borderColor: `${slide.accentColor}30`,
                    color: slide.accentColor,
                  }}
                >
                  <slide.icon className="w-3.5 h-3.5" />
                  {slide.badge}
                </span>
              </motion.div>

              {/* Heading */}
              <motion.div variants={fadeUp}>
                <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.1] mb-3">
                  {slide.heading.split(" ").length > 1 ? (
                    <>
                      {slide.heading.split(" ").slice(0, -1).join(" ")}{" "}
                      <span className="gradient-text">
                        {slide.heading.split(" ").slice(-1)}
                      </span>
                    </>
                  ) : (
                    <span className="gradient-text">{slide.heading}</span>
                  )}
                </h1>
                <p className="text-xl md:text-2xl text-zinc-400 font-medium">{slide.subtitle}</p>
              </motion.div>

              {/* Body text */}
              {slide.body && (
                <motion.p variants={fadeUp} className="text-lg text-zinc-500 max-w-3xl leading-relaxed">
                  {slide.body}
                </motion.p>
              )}

              {/* Bullets */}
              {slide.bullets && (
                <motion.ul variants={fadeUp} className="space-y-3 max-w-3xl">
                  {slide.bullets.map((b, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + i * 0.08 }}
                      className="flex items-start gap-3 text-zinc-400"
                    >
                      <span
                        className="mt-2 w-2 h-2 rounded-full flex-shrink-0"
                        style={{ backgroundColor: slide.accentColor }}
                      />
                      <span className="text-base leading-relaxed">{b}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              )}

              {/* Features grid */}
              {slide.features && (
                <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {slide.features.map((f, i) => (
                    <motion.div
                      key={f.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 + i * 0.08 }}
                      className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:border-white/[0.1] transition-all group"
                    >
                      <f.icon className="w-6 h-6 mb-3 text-[#00FFFF] group-hover:text-white transition-colors" />
                      <h3 className="text-white font-bold text-sm mb-1">{f.title}</h3>
                      <p className="text-zinc-500 text-xs leading-relaxed">{f.desc}</p>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {/* Tech stack */}
              {slide.techStack && (
                <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {slide.techStack.map((cat, i) => (
                    <motion.div
                      key={cat.category}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 + i * 0.1 }}
                      className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.05]"
                    >
                      <h4 className="text-xs font-bold tracking-[0.2em] mb-3" style={{ color: slide.accentColor }}>
                        {cat.category.toUpperCase()}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {cat.items.map((item) => (
                          <span key={item} className="px-3 py-1 rounded-lg bg-white/[0.04] text-zinc-300 text-xs font-medium border border-white/[0.06]">
                            {item}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {/* Architecture */}
              {slide.archItems && (
                <motion.div variants={fadeUp} className="space-y-3 max-w-3xl">
                  {slide.archItems.map((item, i) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + i * 0.1 }}
                      className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.05]"
                    >
                      <div
                        className="w-3 h-3 rounded-full flex-shrink-0"
                        style={{ backgroundColor: item.color, boxShadow: `0 0 12px ${item.color}60` }}
                      />
                      <div>
                        <h4 className="text-white font-bold text-sm">{item.label}</h4>
                        <p className="text-zinc-500 text-xs">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {/* Stats + Impact */}
              {slide.stats && (
                <motion.div variants={fadeUp} className="space-y-8">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {slide.stats.map((s, i) => (
                      <motion.div
                        key={s.label}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.15 + i * 0.1 }}
                        className="text-center p-5 rounded-2xl bg-white/[0.02] border border-white/[0.05]"
                      >
                        <div className="text-3xl font-black gradient-text mb-1">{s.value}</div>
                        <div className="text-zinc-500 text-xs font-semibold tracking-wider uppercase">{s.label}</div>
                      </motion.div>
                    ))}
                  </div>
                  {slide.impactPoints && (
                    <ul className="space-y-2">
                      {slide.impactPoints.map((p, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.4 + i * 0.08 }}
                          className="flex items-start gap-3 text-zinc-400"
                        >
                          <span className="mt-2 w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: slide.accentColor }} />
                          <span className="text-base">{p}</span>
                        </motion.li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              )}

              {/* Team members */}
              {slide.teamMembers && (
                <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
                  {slide.teamMembers.map((m, i) => (
                    <motion.div
                      key={m.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 + i * 0.1 }}
                      className="flex items-center gap-4 p-5 rounded-2xl bg-white/[0.02] border border-white/[0.05] min-w-[260px]"
                    >
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#B66DFF] to-[#00FFFF] flex items-center justify-center text-white font-black text-lg">
                        {m.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="text-white font-bold">{m.name}</h4>
                        <p className="text-zinc-500 text-sm">{m.role}</p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {/* CTA */}
              {slide.isCTA && (
                <motion.div variants={fadeUp} className="pt-4">
                  <a
                    href="/"
                    className="inline-flex items-center gap-3 px-8 py-4 bg-[#B66DFF] hover:bg-[#9945FF] text-white font-bold rounded-xl transition-all duration-300 shadow-[0_0_25px_rgba(182,109,255,0.4)] hover:shadow-[0_0_40px_rgba(182,109,255,0.6)] text-lg"
                  >
                    Visit Xinity Hub <ArrowRight className="w-5 h-5" />
                  </a>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom controls */}
      <footer className="relative z-30 flex items-center justify-between px-6 md:px-10 py-4 border-t border-white/[0.04] bg-[#050810]/80 backdrop-blur-2xl">
        {/* Prev */}
        <button
          onClick={() => paginate(-1)}
          disabled={page === 0}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-all disabled:opacity-30 disabled:cursor-not-allowed text-sm font-medium"
        >
          <ChevronLeft className="w-4 h-4" /> Previous
        </button>

        {/* Dot nav */}
        <div className="hidden md:flex items-center gap-2">
          {slides.map((s, i) => (
            <button
              key={s.id}
              onClick={() => goTo(i)}
              className="group relative p-1"
              title={s.heading}
            >
              <div
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  i === page
                    ? "scale-125"
                    : "bg-white/10 hover:bg-white/20"
                }`}
                style={i === page ? { backgroundColor: slide.accentColor, boxShadow: `0 0 10px ${slide.accentColor}60` } : {}}
              />
            </button>
          ))}
        </div>

        {/* Next */}
        <button
          onClick={() => paginate(1)}
          disabled={page === slides.length - 1}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-all disabled:opacity-30 disabled:cursor-not-allowed text-sm font-medium"
        >
          Next <ChevronRight className="w-4 h-4" />
        </button>
      </footer>

      {/* Keyboard navigation */}
      <KeyboardNav paginate={paginate} />
    </div>
  );
}

/* keyboard arrow keys support */
function KeyboardNav({ paginate }) {
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "ArrowRight" || e.key === " ") paginate(1);
      if (e.key === "ArrowLeft") paginate(-1);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [paginate]);
  return null;
}
