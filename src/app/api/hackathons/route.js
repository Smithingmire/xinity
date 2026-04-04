import { NextResponse } from "next/server";
import { db } from "@/lib/firebase";
import { collection, getDocs, addDoc, serverTimestamp } from "firebase/firestore";

export async function GET() {
  try {
    const snapshot = await getDocs(collection(db, "hackathons"));
    const hackathons = snapshot.docs.map((doc) => ({
      _id: doc.id,
      ...doc.data(),
    }));

    if (!hackathons.length) {
      return NextResponse.json([
        { _id: '1', name: 'WebX Challenge 2026', date: 'April 15-17, 2026', description: 'Build the ultimate web application in 48 hours.' },
        { _id: '2', name: 'AI Nexus Hack', date: 'May 10-12, 2026', description: 'Push the limits of generative AI and prompt engineering.' },
        { _id: '3', name: 'CyberSec Sprint', date: 'June 5-7, 2026', description: 'Find vulnerabilities and build secure systems from scratch.' }
      ]);
    }

    return NextResponse.json(hackathons);
  } catch (error) {
    console.error("Hackathons fetch error:", error);
    return NextResponse.json([
      { _id: '1', name: 'WebX Challenge 2026', date: 'April 15-17, 2026', description: 'Build the ultimate web application in 48 hours.' },
      { _id: '2', name: 'AI Nexus Hack', date: 'May 10-12, 2026', description: 'Push the limits of generative AI and prompt engineering.' },
      { _id: '3', name: 'CyberSec Sprint', date: 'June 5-7, 2026', description: 'Find vulnerabilities and build secure systems from scratch.' }
    ]);
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, date, description } = body;

    if (!name || !date || !description) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const docRef = await addDoc(collection(db, "hackathons"), {
      name,
      date,
      description,
      registeredCount: 0,
      createdAt: serverTimestamp(),
    });

    return NextResponse.json({ success: true, id: docRef.id }, { status: 201 });
  } catch (error) {
    console.error("Hackathon create error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
