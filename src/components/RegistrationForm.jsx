"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Send, Loader2, CheckCircle, XCircle, UserPlus, Lock } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";

export function RegistrationForm() {
  const { user, openAuthModal } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    college: "",
    teamName: "",
    skills: "",
    role: "",
  });
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [joinTeam, setJoinTeam] = useState(false);

  // Auto-fill from auth user
  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        name: user.displayName || prev.name,
        email: user.email || prev.email,
      }));
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      openAuthModal();
      return;
    }

    setStatus("loading");
    setErrorMsg("");
    
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || "Failed to register");
      }

      if (joinTeam && formData.skills && formData.role) {
        await fetch("/api/team", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            skills: formData.skills,
            role: formData.role,
          }),
        });
      }
      
      setStatus("success");
      setFormData((prev) => ({ ...prev, college: "", teamName: "", skills: "", role: "" }));
      setTimeout(() => setStatus("idle"), 5000);
    } catch (error) {
      console.error(error);
      setErrorMsg(error.message || "Something went wrong");
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <section id="register" className="py-28 px-4 relative">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-card p-8 md:p-12 relative overflow-hidden"
        >
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#6366F1] rounded-full blur-[120px] opacity-15"></div>

          <div className="text-center mb-10 relative z-10">
            <motion.div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#6366F1]/10 border border-[#6366F1]/30 text-[#A78BFA] text-xs font-bold tracking-wider mb-5">
              <UserPlus className="w-3 h-3" /> JOIN THE COMMUNITY
            </motion.div>
            <h2 className="text-4xl font-black text-white mb-4">Register Now</h2>
            <p className="text-zinc-400">Join the Xinity Hackathon Community and showcase your skills.</p>
          </div>

          {!user && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-6 p-4 rounded-xl bg-[#6366F1]/5 border border-[#6366F1]/20 text-center relative z-10"
            >
              <Lock className="w-4 h-4 text-[#A78BFA] inline mr-2" />
              <span className="text-zinc-400 text-sm">
                <button onClick={openAuthModal} className="text-[#6366F1] hover:underline font-semibold">Login or Sign Up</button> to register for the community
              </span>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300">Full Name *</label>
                <input 
                  required 
                  type="text" 
                  value={formData.name} 
                  onChange={e => setFormData({...formData, name: e.target.value})} 
                  readOnly={!!user?.displayName}
                  className={`w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#6366F1]/50 transition-all placeholder:text-zinc-600 ${user?.displayName ? "opacity-60" : ""}`}
                  placeholder="Full Name" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300">Email Address *</label>
                <input 
                  required 
                  type="email" 
                  value={formData.email} 
                  onChange={e => setFormData({...formData, email: e.target.value})} 
                  readOnly={!!user}
                  className={`w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#6366F1]/50 transition-all placeholder:text-zinc-600 ${user ? "opacity-60" : ""}`}
                  placeholder="Email Address" 
                />
                {user && <p className="text-xs text-zinc-500">Auto-filled from your account</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300">College Name *</label>
                <input 
                  required 
                  type="text" 
                  value={formData.college} 
                  onChange={e => setFormData({...formData, college: e.target.value})} 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#6366F1]/50 transition-all placeholder:text-zinc-600" 
                  placeholder="College Name" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300">Team Name (Optional)</label>
                <input 
                  type="text" 
                  value={formData.teamName} 
                  onChange={e => setFormData({...formData, teamName: e.target.value})} 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#6366F1]/50 transition-all placeholder:text-zinc-600" 
                  placeholder="Team Name" 
                />
              </div>
            </div>

            <div className="glass-card p-5 border border-[#22D3EE]/20">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={joinTeam}
                  onChange={(e) => setJoinTeam(e.target.checked)}
                  className="w-5 h-5 rounded accent-[#6366F1]"
                />
                <div>
                  <span className="text-white font-semibold text-sm">Also join the Team Matcher</span>
                  <p className="text-zinc-500 text-xs mt-0.5">Let others find and connect with you for hackathons</p>
                </div>
              </label>
              
              <AnimatePresence>
                {joinTeam && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-zinc-300">Your Skills *</label>
                        <input 
                          type="text" 
                          required={joinTeam}
                          value={formData.skills} 
                          onChange={e => setFormData({...formData, skills: e.target.value})} 
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#22D3EE]/50 transition-all placeholder:text-zinc-600" 
                          placeholder="React, Python, UI/UX" 
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-zinc-300">Your Role *</label>
                        <select
                          required={joinTeam}
                          value={formData.role}
                          onChange={e => setFormData({...formData, role: e.target.value})}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#22D3EE]/50 transition-all appearance-none"
                        >
                          <option value="" className="bg-[#050810]">Select role...</option>
                          <option value="Frontend Dev" className="bg-[#050810]">Frontend Dev</option>
                          <option value="Backend Dev" className="bg-[#050810]">Backend Dev</option>
                          <option value="Full Stack Dev" className="bg-[#050810]">Full Stack Dev</option>
                          <option value="AI Engineer" className="bg-[#050810]">AI Engineer</option>
                          <option value="Designer" className="bg-[#050810]">Designer</option>
                          <option value="Blockchain Dev" className="bg-[#050810]">Blockchain Dev</option>
                          <option value="Other" className="bg-[#050810]">Other</option>
                        </select>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <motion.button 
              type="submit" 
              disabled={status === "loading" || status === "success"}
              className="w-full py-4 mt-4 bg-[#6366F1] hover:bg-[#4F46E5] text-white font-bold rounded-xl disabled:opacity-50 flex items-center justify-center gap-2 transition-all glow-btn text-lg"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              {status === "loading" && <Loader2 className="animate-spin w-5 h-5" />}
              {status === "success" && <CheckCircle className="w-5 h-5" />}
              {status === "error" && <XCircle className="w-5 h-5" />}
              {status === "idle" && (user ? <Send className="w-5 h-5" /> : <Lock className="w-5 h-5" />)}
              {status === "loading" ? "Registering..." : 
               status === "success" ? "Registration Successful! 🎉" : 
               status === "error" ? "Failed — Try Again" :
               user ? "Submit Registration" : "Login to Register"}
            </motion.button>
            
            <AnimatePresence>
              {status === "error" && (
                <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-red-400 text-sm text-center">
                  {errorMsg || "Something went wrong. Please try again."}
                </motion.p>
              )}
              {status === "success" && (
                <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-emerald-400 text-sm text-center">
                  Welcome to the Xinity Hackathon Community!
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
