"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Calendar, ArrowUpRight, X, Loader2, CheckCircle, Lock, Users, User, Plus, Trash2 } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";

export function UpcomingHackathons() {
  const { user, openAuthModal } = useAuth();
  const [hackathons, setHackathons] = useState([]);
  const [modalHackathon, setModalHackathon] = useState(null);
  const [regType, setRegType] = useState("solo");
  const [regForm, setRegForm] = useState({ name: "", email: "", teamName: "" });
  const [teamMembers, setTeamMembers] = useState([{ name: "", email: "" }]);
  const [regStatus, setRegStatus] = useState("idle");
  const [regMsg, setRegMsg] = useState("");

  useEffect(() => {
    fetch("/api/hackathons")
      .then((res) => res.json())
      .then((data) => setHackathons(data))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    if (user && modalHackathon) {
      setRegForm((prev) => ({
        ...prev,
        name: user.displayName || "",
        email: user.email || "",
      }));
    }
  }, [user, modalHackathon]);

  const cardColors = [
    { border: "hover:border-[#6366F1]/50", glow: "from-[#6366F1]/15" },
    { border: "hover:border-[#22D3EE]/50", glow: "from-[#22D3EE]/15" },
    { border: "hover:border-[#A78BFA]/50", glow: "from-[#A78BFA]/15" },
  ];

  const handleRegisterClick = (h) => {
    if (!user) { openAuthModal(); return; }
    setModalHackathon(h);
    setRegType("solo");
    setRegStatus("idle");
    setRegMsg("");
    setTeamMembers([{ name: "", email: "" }]);
  };

  const closeModal = () => {
    setModalHackathon(null);
    setRegStatus("idle");
    setRegMsg("");
  };

  const addTeamMember = () => {
    if (teamMembers.length < 4) {
      setTeamMembers([...teamMembers, { name: "", email: "" }]);
    }
  };

  const removeTeamMember = (index) => {
    setTeamMembers(teamMembers.filter((_, i) => i !== index));
  };

  const updateTeamMember = (index, field, value) => {
    const updated = [...teamMembers];
    updated[index][field] = value;
    setTeamMembers(updated);
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setRegStatus("loading");
    setRegMsg("");

    try {
      const payload = {
        name: regForm.name,
        email: regForm.email,
        hackathonId: modalHackathon._id,
        hackathonName: modalHackathon.name,
        registrationType: regType,
      };

      if (regType === "team") {
        const validMembers = teamMembers.filter((m) => m.name && m.email);
        if (validMembers.length === 0) throw new Error("Add at least one team member");
        payload.teamName = regForm.teamName || `${regForm.name}'s Team`;
        payload.teamMembers = validMembers;
      }

      const res = await fetch("/api/hackathons/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Registration failed");

      setRegStatus("success");
      setRegMsg(data.message || "Registered successfully!");
      setTimeout(() => { closeModal(); }, 2000);
    } catch (error) {
      setRegStatus("error");
      setRegMsg(error.message || "Something went wrong");
      setTimeout(() => setRegStatus("idle"), 3000);
    }
  };

  return (
    <section id="hackathons" className="py-28 bg-[#050810] relative">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Upcoming <span className="gradient-text">Hackathons</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {hackathons.map((h, i) => {
            const colorSet = cardColors[i % cardColors.length];
            return (
              <motion.div
                key={h._id}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -8 }}
                className={`glass-card p-8 flex flex-col justify-between group relative overflow-hidden ${colorSet.border} transition-all duration-400`}
              >
                <div className={`absolute -top-20 -right-20 w-48 h-48 bg-gradient-to-br ${colorSet.glow} to-transparent rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-700`}></div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-white mb-3">{h.name}</h3>
                  <div className="flex items-center text-[#22D3EE] mb-4 text-sm font-semibold">
                    <Calendar className="w-4 h-4 mr-2" />
                    {h.date}
                  </div>
                  <p className="text-zinc-400 mb-6 leading-relaxed">{h.description}</p>
                  {h.registeredCount > 0 && (
                    <p className="text-xs text-zinc-500 mb-4">{h.registeredCount} registered</p>
                  )}
                </div>
                <motion.button
                  onClick={() => handleRegisterClick(h)}
                  className="w-full py-3.5 rounded-xl bg-[#6366F1]/15 border border-[#6366F1]/40 text-white font-bold hover:bg-[#6366F1] transition-all duration-300 flex items-center justify-center gap-2 relative z-10"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {user ? (
                    <>Register Now <ArrowUpRight className="w-4 h-4" /></>
                  ) : (
                    <>Login to Register <Lock className="w-4 h-4" /></>
                  )}
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Registration Modal */}
      <AnimatePresence>
        {modalHackathon && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={closeModal}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="glass-card p-8 max-w-lg w-full relative max-h-[85vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={closeModal} className="absolute top-4 right-4 text-zinc-400 hover:text-white transition-colors z-10">
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-2xl font-black text-white mb-2">Register for</h3>
              <p className="text-[#22D3EE] font-semibold mb-1">{modalHackathon.name}</p>
              <p className="text-zinc-500 text-sm mb-6">{modalHackathon.date}</p>

              {/* Solo / Team Toggle */}
              <div className="flex gap-1 bg-white/5 rounded-xl p-1 mb-6">
                <button
                  type="button"
                  onClick={() => setRegType("solo")}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all ${
                    regType === "solo"
                      ? "bg-[#6366F1] text-white shadow-lg shadow-[#6366F1]/30"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <User className="w-4 h-4" /> Solo
                </button>
                <button
                  type="button"
                  onClick={() => setRegType("team")}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all ${
                    regType === "team"
                      ? "bg-[#6366F1] text-white shadow-lg shadow-[#6366F1]/30"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <Users className="w-4 h-4" /> Team
                </button>
              </div>

              <form onSubmit={handleRegister} className="space-y-4">
                {/* Leader info */}
                <div>
                  <label className="text-sm font-medium text-zinc-300 mb-1 block">
                    {regType === "team" ? "Team Leader Name" : "Full Name"}
                  </label>
                  <input
                    required
                    type="text"
                    value={regForm.name}
                    onChange={(e) => setRegForm({ ...regForm, name: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#6366F1]/50 placeholder:text-zinc-600"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-zinc-300 mb-1 block">Email</label>
                  <input
                    required
                    type="email"
                    value={regForm.email}
                    readOnly={!!user}
                    onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                    className={`w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#6366F1]/50 placeholder:text-zinc-600 ${user ? "opacity-60 cursor-not-allowed" : ""}`}
                    placeholder="you@example.com"
                  />
                  {user && <p className="text-xs text-zinc-500 mt-1">Auto-filled from your account</p>}
                </div>

                {/* Team fields */}
                <AnimatePresence>
                  {regType === "team" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4 overflow-hidden"
                    >
                      <div>
                        <label className="text-sm font-medium text-zinc-300 mb-1 block">Team Name</label>
                        <input
                          type="text"
                          value={regForm.teamName}
                          onChange={(e) => setRegForm({ ...regForm, teamName: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#22D3EE]/50 placeholder:text-zinc-600"
                          placeholder="e.g. Code Ninjas"
                        />
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <label className="text-sm font-medium text-zinc-300">Team Members</label>
                          <span className="text-xs text-zinc-500">{teamMembers.length}/4 members</span>
                        </div>
                        {teamMembers.map((member, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex gap-2 items-start"
                          >
                            <div className="flex-1 grid grid-cols-2 gap-2">
                              <input
                                type="text"
                                value={member.name}
                                onChange={(e) => updateTeamMember(index, "name", e.target.value)}
                                className="bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#22D3EE]/50 placeholder:text-zinc-600"
                                placeholder="Member name"
                              />
                              <input
                                type="email"
                                value={member.email}
                                onChange={(e) => updateTeamMember(index, "email", e.target.value)}
                                className="bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#22D3EE]/50 placeholder:text-zinc-600"
                                placeholder="Member email"
                              />
                            </div>
                            {teamMembers.length > 1 && (
                              <button
                                type="button"
                                onClick={() => removeTeamMember(index)}
                                className="p-2.5 text-red-400 hover:bg-red-400/10 rounded-lg transition-colors flex-shrink-0"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </motion.div>
                        ))}
                        {teamMembers.length < 4 && (
                          <button
                            type="button"
                            onClick={addTeamMember}
                            className="w-full py-2 border border-dashed border-white/10 rounded-lg text-zinc-500 text-sm hover:border-[#22D3EE]/40 hover:text-[#22D3EE] transition-all flex items-center justify-center gap-1"
                          >
                            <Plus className="w-3.5 h-3.5" /> Add Member
                          </button>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.button
                  type="submit"
                  disabled={regStatus === "loading" || regStatus === "success"}
                  className="w-full py-3.5 bg-[#6366F1] hover:bg-[#4F46E5] text-white font-bold rounded-xl disabled:opacity-50 flex items-center justify-center gap-2 transition-all glow-btn"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  {regStatus === "loading" && <Loader2 className="w-4 h-4 animate-spin" />}
                  {regStatus === "success" && <CheckCircle className="w-4 h-4" />}
                  {regStatus === "loading"
                    ? "Registering..."
                    : regStatus === "success"
                    ? "Registered! 🎉"
                    : regType === "team"
                    ? "Register Team"
                    : "Confirm Registration"}
                </motion.button>

                {regMsg && (
                  <p className={`text-sm text-center ${regStatus === "error" ? "text-red-400" : "text-emerald-400"}`}>
                    {regMsg}
                  </p>
                )}
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
