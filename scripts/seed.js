// Seed script — populates Firestore with initial hackathons, projects, and team members
// Usage: node scripts/seed.js
// Requires: .env.local to have valid Firebase config

import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, getDocs, deleteDoc } from "firebase/firestore";
import { readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

// Load .env.local manually
const envPath = resolve(__dirname, "../.env.local");
const envContent = readFileSync(envPath, "utf-8");
const env = {};
envContent.split("\n").forEach((line) => {
  if (line.startsWith("#") || !line.includes("=")) return;
  const [key, ...vals] = line.split("=");
  env[key.trim()] = vals.join("=").trim();
});

const firebaseConfig = {
  apiKey: env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

if (!firebaseConfig.projectId || firebaseConfig.projectId === "your-project-id") {
  console.error("❌ Firebase config not set! Update .env.local with your Firebase project values.");
  process.exit(1);
}

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ── Data to seed ──────────────────────────────────────────

const hackathons = [
  {
    name: "WebX Challenge 2026",
    date: "April 15-17, 2026",
    description: "Build the ultimate web application in 48 hours. Compete with top developers worldwide.",
    registeredCount: 0,
  },
  {
    name: "AI Nexus Hack",
    date: "May 10-12, 2026",
    description: "Push the limits of generative AI and prompt engineering. Cash prizes for top 3 teams.",
    registeredCount: 0,
  },
  {
    name: "CyberSec Sprint",
    date: "June 5-7, 2026",
    description: "Find vulnerabilities and build secure systems from scratch. CTF + Build challenge.",
    registeredCount: 0,
  },
];

const projects = [
  {
    name: "Nexus Core",
    team: "Cyber Ninjas",
    description: "An AI-powered decentralized analytics platform built during WebX 2025.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
    github: "https://github.com",
    demo: "https://example.com",
  },
  {
    name: "SynthFlow AI",
    team: "Byte Builders",
    description: "Generative workflow automation for developers. Won Best AI Hack 2025.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
    github: "https://github.com",
    demo: "https://example.com",
  },
  {
    name: "EcoTrack",
    team: "Green Code",
    description: "A sustainability dashboard tracking carbon footprints with real-time IoT data.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
    github: "https://github.com",
    demo: "https://example.com",
  },
];

const teamMembers = [
  { name: "Alex Chen", skills: "React, Next.js, Node.js", role: "Frontend Dev", email: "alex@example.com", available: true },
  { name: "Sarah Smith", skills: "UI/UX, Figma, Adobe XD", role: "Designer", email: "sarah@example.com", available: true },
  { name: "Mike Johnson", skills: "Python, TensorFlow, ML", role: "AI Engineer", email: "mike@example.com", available: true },
  { name: "Priya Patel", skills: "Go, Docker, Kubernetes", role: "Backend Dev", email: "priya@example.com", available: true },
  { name: "David Kim", skills: "Solidity, Web3, Rust", role: "Blockchain Dev", email: "david@example.com", available: true },
  { name: "Elena Rodriguez", skills: "Java, Spring Boot, AWS", role: "Full Stack Dev", email: "elena@example.com", available: true },
];

// ── Helpers ────────────────────────────────────────────────

async function clearCollection(name) {
  const snap = await getDocs(collection(db, name));
  const deletes = snap.docs.map((doc) => deleteDoc(doc.ref));
  await Promise.all(deletes);
  console.log(`  🗑  Cleared '${name}' (${snap.size} docs)`);
}

async function seedCollection(name, data) {
  for (const item of data) {
    await addDoc(collection(db, name), { ...item, createdAt: new Date().toISOString() });
  }
  console.log(`  ✅ Seeded '${name}' with ${data.length} docs`);
}

// ── Main ───────────────────────────────────────────────────

async function main() {
  console.log("\n🔥 Seeding Firestore...\n");
  console.log(`   Project: ${firebaseConfig.projectId}\n`);

  await clearCollection("hackathons");
  await seedCollection("hackathons", hackathons);

  await clearCollection("projects");
  await seedCollection("projects", projects);

  await clearCollection("team_members");
  await seedCollection("team_members", teamMembers);

  console.log("\n✨ Seeding complete!\n");
  process.exit(0);
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
