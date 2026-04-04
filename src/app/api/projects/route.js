import { NextResponse } from "next/server";
import { db } from "@/lib/firebase";
import { collection, getDocs, addDoc, serverTimestamp } from "firebase/firestore";

export async function GET() {
  try {
    const snapshot = await getDocs(collection(db, "projects"));
    const projects = snapshot.docs.map((doc) => ({
      _id: doc.id,
      ...doc.data(),
    }));

    if (!projects.length) {
      return NextResponse.json([
        {
          _id: "1",
          name: "Nexus Core",
          team: "Cyber Ninjas",
          description: "An AI-powered decentralized analytics platform built during WebX 2025.",
          image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
          github: "https://github.com",
          demo: "https://example.com",
        },
        {
          _id: "2",
          name: "SynthFlow AI",
          team: "Byte Builders",
          description: "Generative workflow automation for developers.",
          image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
          github: "https://github.com",
          demo: "https://example.com",
        }
      ]);
    }

    return NextResponse.json(projects);
  } catch (error) {
    console.error("Projects fetch error:", error);
    return NextResponse.json([
      {
        _id: "1",
        name: "Nexus Core",
        team: "Cyber Ninjas",
        description: "An AI-powered decentralized analytics platform built during WebX 2025.",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
        github: "https://github.com",
        demo: "https://example.com",
      },
      {
        _id: "2",
        name: "SynthFlow AI",
        team: "Byte Builders",
        description: "Generative workflow automation for developers.",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
        github: "https://github.com",
        demo: "https://example.com",
      }
    ]);
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, team, description, image, github, demo } = body;

    if (!name || !team || !description) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const docRef = await addDoc(collection(db, "projects"), {
      name,
      team,
      description,
      image: image || "",
      github: github || "",
      demo: demo || "",
      createdAt: serverTimestamp(),
    });

    return NextResponse.json({ success: true, id: docRef.id }, { status: 201 });
  } catch (error) {
    console.error("Project create error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
