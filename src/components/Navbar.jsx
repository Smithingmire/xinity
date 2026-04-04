"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/components/AuthProvider";
import { ChatModal } from "@/components/ChatModal";
import { LogOut, Menu, X, ChevronDown, Bell, MessageCircle, Check, XIcon } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Features", href: "#features" },
  { label: "Hackathons", href: "#hackathons" },
  { label: "Register", href: "#register" },
];

export function Navbar() {
  const { user, loading, logout, openAuthModal } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // "noti" | "msg" | "profile" | null
  const [connections, setConnections] = useState([]);
  const [chatPartner, setChatPartner] = useState(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Single global click handler to close any open dropdown
  useEffect(() => {
    if (!openDropdown) return;
    const close = () => setOpenDropdown(null);
    // Use setTimeout so the current click event doesn't immediately close
    const id = setTimeout(() => {
      window.addEventListener("click", close, { once: true });
    }, 0);
    return () => {
      clearTimeout(id);
      window.removeEventListener("click", close);
    };
  }, [openDropdown]);

  const toggleDropdown = (name) => {
    setOpenDropdown((prev) => (prev === name ? null : name));
  };

  const fetchConnections = useCallback(() => {
    if (!user?.email) return;
    fetch(`/api/connections?email=${encodeURIComponent(user.email)}`)
      .then((r) => r.json())
      .then((data) => setConnections(Array.isArray(data) ? data : []))
      .catch(() => {});
  }, [user?.email]);

  useEffect(() => {
    fetchConnections();
    if (user?.email) {
      const interval = setInterval(fetchConnections, 8000);
      return () => clearInterval(interval);
    }
  }, [fetchConnections, user?.email]);

  const pendingIncoming = connections.filter((c) => c.status === "pending" && c.toEmail === user?.email);
  const acceptedConnections = connections.filter((c) => c.status === "accepted");

  const handleAction = async (connectionId, action) => {
    try {
      await fetch("/api/connections", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ connectionId, action }),
      });
      fetchConnections();
    } catch (err) { console.error(err); }
  };

  const openChat = (conn) => {
    const isFrom = conn.fromEmail === user?.email;
    setChatPartner({
      name: isFrom ? conn.toName : conn.fromName,
      email: isFrom ? conn.toEmail : conn.fromEmail,
      role: "", skills: "",
    });
    setOpenDropdown(null);
  };

  const handleLogout = async () => {
    await logout();
    setOpenDropdown(null);
    setConnections([]);
  };

  const panelClass = "absolute right-0 top-14 w-[320px] rounded-2xl border border-white/[0.06] bg-[#080C18]/95 backdrop-blur-2xl shadow-[0_8px_40px_rgba(0,0,0,0.5)] max-h-[400px] overflow-y-auto";

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#050810]/85 backdrop-blur-2xl border-b border-white/[0.04] shadow-[0_4px_30px_rgba(0,0,0,0.3)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#06B6D4] flex items-center justify-center text-white font-black text-sm shadow-[0_0_14px_rgba(124,58,237,0.2)] group-hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all">
              X
            </div>
            <span className="text-white font-bold text-lg tracking-tight hidden sm:block">
              Xinity <span className="text-[#06B6D4]">Hub</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href}
                className="text-zinc-500 hover:text-zinc-200 text-sm font-medium transition-all duration-300 relative group">
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            {loading ? (
              <div className="w-8 h-8 rounded-full bg-white/5 animate-pulse"></div>
            ) : user ? (
              <>
                {/* NOTIFICATION BELL */}
                <div className="relative">
                  <motion.button
                    onClick={(e) => { e.stopPropagation(); toggleDropdown("noti"); }}
                    className="relative p-2.5 rounded-xl hover:bg-white/[0.04] text-zinc-500 hover:text-zinc-300 transition-all"
                    whileTap={{ scale: 0.92 }}
                  >
                    <Bell className="w-[18px] h-[18px]" />
                    {pendingIncoming.length > 0 && (
                      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}
                        className="absolute top-1 right-1 w-4 h-4 bg-rose-500 rounded-full text-[9px] text-white font-black flex items-center justify-center">
                        {pendingIncoming.length}
                      </motion.span>
                    )}
                  </motion.button>

                  <AnimatePresence>
                    {openDropdown === "noti" && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ type: "spring", damping: 20, stiffness: 300 }}
                        className={panelClass}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="sticky top-0 z-10 px-4 pt-4 pb-3 border-b border-white/[0.04] bg-[#080C18]/95 backdrop-blur-xl">
                          <div className="flex items-center justify-between">
                            <h3 className="text-white font-bold text-sm">Notifications</h3>
                            {pendingIncoming.length > 0 && (
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-400 font-bold">
                                {pendingIncoming.length} new
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="p-2">
                          {pendingIncoming.length === 0 ? (
                            <div className="flex flex-col items-center py-8">
                              <Bell className="w-5 h-5 text-zinc-700 mb-2" />
                              <p className="text-zinc-600 text-sm">No pending requests</p>
                            </div>
                          ) : (
                            pendingIncoming.map((conn) => (
                              <div key={conn.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/[0.03] transition-all">
                                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#06B6D4] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                                  {conn.fromName?.charAt(0) || "?"}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-white text-sm font-semibold truncate">{conn.fromName}</p>
                                  <p className="text-zinc-600 text-xs">Wants to connect</p>
                                </div>
                                <div className="flex gap-1.5 flex-shrink-0">
                                  <motion.button onClick={() => handleAction(conn.id, "accepted")}
                                    className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 transition-all"
                                    whileTap={{ scale: 0.9 }}>
                                    <Check className="w-3.5 h-3.5" />
                                  </motion.button>
                                  <motion.button onClick={() => handleAction(conn.id, "rejected")}
                                    className="p-2 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition-all"
                                    whileTap={{ scale: 0.9 }}>
                                    <XIcon className="w-3.5 h-3.5" />
                                  </motion.button>
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* MESSENGER */}
                <div className="relative">
                  <motion.button
                    onClick={(e) => { e.stopPropagation(); toggleDropdown("msg"); }}
                    className="relative p-2.5 rounded-xl hover:bg-white/[0.04] text-zinc-500 hover:text-zinc-300 transition-all"
                    whileTap={{ scale: 0.92 }}
                  >
                    <MessageCircle className="w-[18px] h-[18px]" />
                    {acceptedConnections.length > 0 && (
                      <span className="absolute top-1 right-1 w-4 h-4 bg-[#06B6D4] rounded-full text-[9px] text-black font-black flex items-center justify-center">
                        {acceptedConnections.length}
                      </span>
                    )}
                  </motion.button>

                  <AnimatePresence>
                    {openDropdown === "msg" && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ type: "spring", damping: 20, stiffness: 300 }}
                        className={panelClass}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="sticky top-0 z-10 px-4 pt-4 pb-3 border-b border-white/[0.04] bg-[#080C18]/95 backdrop-blur-xl">
                          <h3 className="text-white font-bold text-sm">Messages</h3>
                        </div>
                        <div className="p-2">
                          {acceptedConnections.length === 0 ? (
                            <div className="flex flex-col items-center py-8">
                              <MessageCircle className="w-5 h-5 text-zinc-700 mb-2" />
                              <p className="text-zinc-600 text-sm">No connections yet</p>
                            </div>
                          ) : (
                            acceptedConnections.map((conn, i) => {
                              const isFrom = conn.fromEmail === user?.email;
                              const partnerName = isFrom ? conn.toName : conn.fromName;
                              return (
                                <motion.button key={conn.id} onClick={() => openChat(conn)}
                                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                  transition={{ delay: i * 0.05 }}
                                  className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white/[0.03] transition-all text-left group"
                                >
                                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#06B6D4] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                                    {partnerName?.charAt(0) || "?"}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <p className="text-white text-sm font-semibold truncate">{partnerName}</p>
                                    <p className="text-zinc-600 text-xs">Tap to chat</p>
                                  </div>
                                  <MessageCircle className="w-4 h-4 text-zinc-700 group-hover:text-[#06B6D4] transition-colors flex-shrink-0" />
                                </motion.button>
                              );
                            })
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* PROFILE */}
                <div className="relative ml-1">
                  <motion.button
                    onClick={(e) => { e.stopPropagation(); toggleDropdown("profile"); }}
                    className={`flex items-center gap-2 pl-1.5 pr-3 py-1.5 rounded-xl border transition-all ${
                      openDropdown === "profile" ? "bg-white/[0.04] border-white/[0.08]" : "bg-white/[0.02] border-white/[0.04] hover:bg-white/[0.04]"
                    }`}
                    whileTap={{ scale: 0.97 }}
                  >
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#7C3AED] to-[#06B6D4] flex items-center justify-center text-white text-xs font-bold">
                      {user.displayName?.charAt(0) || user.email?.charAt(0) || "U"}
                    </div>
                    <span className="text-zinc-300 text-sm font-medium hidden sm:block max-w-[80px] truncate">
                      {user.displayName || user.email?.split("@")[0]}
                    </span>
                    <ChevronDown className={`w-3 h-3 text-zinc-600 transition-transform duration-300 ${openDropdown === "profile" ? "rotate-180" : ""}`} />
                  </motion.button>

                  <AnimatePresence>
                    {openDropdown === "profile" && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ type: "spring", damping: 20, stiffness: 300 }}
                        className="absolute right-0 top-14 w-60 rounded-2xl border border-white/[0.06] bg-[#080C18]/95 backdrop-blur-2xl shadow-[0_8px_40px_rgba(0,0,0,0.5)]"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="p-4 border-b border-white/[0.04]">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#06B6D4] flex items-center justify-center text-white font-bold">
                              {user.displayName?.charAt(0) || user.email?.charAt(0) || "U"}
                            </div>
                            <div className="min-w-0">
                              <p className="text-white text-sm font-bold truncate">{user.displayName || "User"}</p>
                              <p className="text-zinc-600 text-xs truncate">{user.email}</p>
                            </div>
                          </div>
                        </div>
                        <div className="px-4 py-3 border-b border-white/[0.04]">
                          <div className="grid grid-cols-2 gap-2">
                            <div className="text-center py-2 rounded-lg bg-white/[0.02]">
                              <p className="text-zinc-200 text-sm font-bold">{acceptedConnections.length}</p>
                              <p className="text-zinc-600 text-[10px]">Connections</p>
                            </div>
                            <div className="text-center py-2 rounded-lg bg-white/[0.02]">
                              <p className="text-zinc-200 text-sm font-bold">{pendingIncoming.length}</p>
                              <p className="text-zinc-600 text-[10px]">Pending</p>
                            </div>
                          </div>
                        </div>
                        <div className="p-2">
                          <motion.button onClick={handleLogout}
                            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-rose-400 hover:bg-rose-400/5 text-sm font-semibold transition-all"
                            whileTap={{ scale: 0.97 }}>
                            <LogOut className="w-4 h-4" /> Sign Out
                          </motion.button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <motion.button onClick={openAuthModal}
                  className="px-5 py-2 text-sm font-semibold text-zinc-400 hover:text-zinc-200 transition-all"
                  whileTap={{ scale: 0.97 }}>
                  Login
                </motion.button>
                <motion.button onClick={openAuthModal}
                  className="px-5 py-2 text-sm font-bold bg-[#7C3AED] hover:bg-[#6D28D9] text-white rounded-xl transition-all shadow-[0_0_15px_rgba(124,58,237,0.2)]"
                  whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  Sign Up
                </motion.button>
              </div>
            )}

            <button onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden text-zinc-500 hover:text-zinc-200 transition-colors ml-1">
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#050810]/95 backdrop-blur-2xl border-b border-white/[0.04] overflow-hidden">
              <div className="p-4 space-y-1">
                {navLinks.map((link) => (
                  <a key={link.label} href={link.href} onClick={() => setMobileOpen(false)}
                    className="block px-4 py-3 text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.03] rounded-xl text-sm font-medium transition-all">
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <AnimatePresence>
        {chatPartner && <ChatModal chatPartner={chatPartner} onClose={() => setChatPartner(null)} />}
      </AnimatePresence>
    </>
  );
}
