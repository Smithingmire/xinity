"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { X, Send, Loader2, MessageCircle } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { db } from "@/lib/firebase";
import {
  collection,
  addDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
  or,
} from "firebase/firestore";

export function ChatModal({ chatPartner, onClose }) {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [newMsg, setNewMsg] = useState("");
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(true);
  const bottomRef = useRef(null);

  // Generate a consistent chat room ID from 2 user emails
  const getChatId = (email1, email2) => {
    return [email1, email2].sort().join("_").replace(/[^a-zA-Z0-9_]/g, "-");
  };

  const chatId = user?.email && chatPartner?.email
    ? getChatId(user.email, chatPartner.email)
    : null;

  // Listen for real-time messages
  useEffect(() => {
    if (!chatId) return;

    const messagesRef = collection(db, "chats", chatId, "messages");
    const q = query(messagesRef, orderBy("createdAt", "asc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setMessages(msgs);
      setLoading(false);
    }, (error) => {
      console.error("Chat listener error:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [chatId]);

  // Auto-scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!newMsg.trim() || !chatId || !user) return;

    setSending(true);
    const msgText = newMsg.trim();
    setNewMsg("");

    try {
      const messagesRef = collection(db, "chats", chatId, "messages");
      await addDoc(messagesRef, {
        text: msgText,
        senderEmail: user.email,
        senderName: user.displayName || user.email.split("@")[0],
        createdAt: serverTimestamp(),
      });
    } catch (err) {
      console.error("Send message error:", err);
      setNewMsg(msgText);
    }
    setSending(false);
  };

  const formatTime = (timestamp) => {
    if (!timestamp?.toDate) return "";
    const d = timestamp.toDate();
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  if (!chatPartner) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="w-full max-w-lg h-[600px] flex flex-col glass-card overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center gap-3 p-4 border-b border-white/10 bg-black/30">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6366F1] to-[#22D3EE] flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
            {chatPartner.name?.charAt(0) || "?"}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white font-bold text-sm truncate">{chatPartner.name}</p>
            <p className="text-zinc-500 text-xs truncate">{chatPartner.role} · {chatPartner.skills}</p>
          </div>
          <button onClick={onClose} className="text-zinc-400 hover:text-white transition-colors p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin">
          {loading ? (
            <div className="flex items-center justify-center h-full">
              <Loader2 className="w-6 h-6 text-[#6366F1] animate-spin" />
            </div>
          ) : messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-16 h-16 rounded-full bg-[#6366F1]/10 flex items-center justify-center mb-4">
                <MessageCircle className="w-8 h-8 text-[#6366F1]" />
              </div>
              <p className="text-zinc-400 text-sm font-medium">No messages yet</p>
              <p className="text-zinc-600 text-xs mt-1">Say hello to {chatPartner.name}! 👋</p>
            </div>
          ) : (
            messages.map((msg) => {
              const isMe = msg.senderEmail === user?.email;
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={`flex ${isMe ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm ${
                      isMe
                        ? "bg-[#6366F1] text-white rounded-br-md"
                        : "bg-white/10 text-white rounded-bl-md"
                    }`}
                  >
                    {!isMe && (
                      <p className="text-[#22D3EE] text-xs font-semibold mb-1">{msg.senderName}</p>
                    )}
                    <p className="leading-relaxed">{msg.text}</p>
                    <p className={`text-[10px] mt-1 ${isMe ? "text-white/50" : "text-zinc-500"}`}>
                      {formatTime(msg.createdAt)}
                    </p>
                  </div>
                </motion.div>
              );
            })
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSend} className="p-3 border-t border-white/10 bg-black/30 flex gap-2">
          <input
            type="text"
            value={newMsg}
            onChange={(e) => setNewMsg(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#6366F1]/50 placeholder:text-zinc-600"
            autoFocus
          />
          <motion.button
            type="submit"
            disabled={!newMsg.trim() || sending}
            className="px-4 py-2.5 bg-[#6366F1] hover:bg-[#4F46E5] text-white rounded-xl disabled:opacity-30 transition-all flex items-center justify-center"
            whileTap={{ scale: 0.95 }}
          >
            {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </motion.button>
        </form>
      </motion.div>
    </motion.div>
  );
}
