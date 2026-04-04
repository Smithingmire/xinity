"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useAuth } from "@/components/AuthProvider";
import { X, Mail, Lock, User, Loader2, Eye, EyeOff } from "lucide-react";

export function AuthModal() {
  const { showAuthModal, closeAuthModal, login, signup } = useAuth();
  const [tab, setTab] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [showPw, setShowPw] = useState(false);

  const resetForm = () => {
    setForm({ name: "", email: "", password: "" });
    setStatus("idle");
    setErrorMsg("");
  };

  const switchTab = (t) => {
    setTab(t);
    resetForm();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      if (tab === "signup") {
        if (!form.name) throw new Error("Name is required");
        await signup(form.email, form.password, form.name);
      } else {
        await login(form.email, form.password);
      }
      setStatus("success");
      resetForm();
      setTimeout(() => closeAuthModal(), 500);
    } catch (error) {
      setStatus("error");
      // Clean up Firebase error messages
      const msg = error.message || "Something went wrong";
      if (msg.includes("email-already-in-use")) setErrorMsg("This email is already registered. Try logging in.");
      else if (msg.includes("wrong-password") || msg.includes("invalid-credential")) setErrorMsg("Incorrect email or password.");
      else if (msg.includes("user-not-found")) setErrorMsg("No account found. Sign up first.");
      else if (msg.includes("weak-password")) setErrorMsg("Password must be at least 6 characters.");
      else if (msg.includes("invalid-email")) setErrorMsg("Please enter a valid email address.");
      else setErrorMsg(msg);
    }
  };

  return (
    <AnimatePresence>
      {showAuthModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={closeAuthModal}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="glass-card p-8 max-w-md w-full relative overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Glow */}
            <div className="absolute -top-20 -right-20 w-56 h-56 bg-[#6366F1] rounded-full blur-[100px] opacity-15"></div>

            <button
              onClick={closeAuthModal}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Tabs */}
            <div className="flex gap-1 bg-white/5 rounded-xl p-1 mb-8 relative z-10">
              {["login", "signup"].map((t) => (
                <button
                  key={t}
                  onClick={() => switchTab(t)}
                  className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all duration-300 ${
                    tab === t
                      ? "bg-[#6366F1] text-white shadow-lg shadow-[#6366F1]/30"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {t === "login" ? "Login" : "Sign Up"}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
              <AnimatePresence mode="wait">
                {tab === "signup" && (
                  <motion.div
                    key="name-field"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <label className="text-xs font-medium text-zinc-400 mb-1.5 block">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#6366F1]/50 placeholder:text-zinc-600 transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div>
                <label className="text-xs font-medium text-zinc-400 mb-1.5 block">Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#6366F1]/50 placeholder:text-zinc-600 transition-all"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-zinc-400 mb-1.5 block">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <input
                    required
                    type={showPw ? "text" : "password"}
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-12 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#6366F1]/50 placeholder:text-zinc-600 transition-all"
                    placeholder="••••••••"
                    minLength={6}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw(!showPw)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors"
                  >
                    {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <motion.button
                type="submit"
                disabled={status === "loading"}
                className="w-full py-3.5 bg-[#6366F1] hover:bg-[#4F46E5] text-white font-bold rounded-xl disabled:opacity-50 flex items-center justify-center gap-2 transition-all glow-btn text-sm"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                {status === "loading" && <Loader2 className="w-4 h-4 animate-spin" />}
                {status === "loading"
                  ? "Please wait..."
                  : tab === "login"
                  ? "Login"
                  : "Create Account"}
              </motion.button>

              <AnimatePresence>
                {errorMsg && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-red-400 text-sm text-center"
                  >
                    {errorMsg}
                  </motion.p>
                )}
                {status === "success" && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-emerald-400 text-sm text-center"
                  >
                    {tab === "login" ? "Welcome back! 🎉" : "Account created! 🎉"}
                  </motion.p>
                )}
              </AnimatePresence>
            </form>

            <p className="text-center text-zinc-500 text-xs mt-6 relative z-10">
              {tab === "login" ? (
                <>Don&apos;t have an account? <button onClick={() => switchTab("signup")} className="text-[#6366F1] hover:underline font-semibold">Sign Up</button></>
              ) : (
                <>Already have an account? <button onClick={() => switchTab("login")} className="text-[#6366F1] hover:underline font-semibold">Login</button></>
              )}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
