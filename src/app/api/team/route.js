import { NextResponse } from "next/server";
import { db } from "@/lib/firebase";
import { collection, getDocs, addDoc, serverTimestamp } from "firebase/firestore";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const snapshot = await getDocs(collection(db, "team_members"));
    const members = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    return NextResponse.json(members);
  } catch (error) {
    console.error("Team fetch error:", error);
    return NextResponse.json([], { status: 200 });
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, skills, role, email } = body;

    if (!name || !skills || !role || !email) {
      return NextResponse.json(
        { error: "Missing required fields (name, skills, role, email)" },
        { status: 400 }
      );
    }

    const teamRef = collection(db, "team_members");
    const { query, where, getDocs, doc, updateDoc } = await import("firebase/firestore");
    const q = query(teamRef, where("email", "==", email));
    const existing = await getDocs(q);
    
    if (!existing.empty) {
      // Update existing team profile
      const docId = existing.docs[0].id;
      const docRef = doc(db, "team_members", docId);
      
      await updateDoc(docRef, {
        name,
        skills,
        role,
        available: true
      });
      
      return NextResponse.json(
        { success: true, message: "Team profile updated", data: { id: docId, name, skills, role, email } },
        { status: 200 }
      );
    }

    const docRef = await addDoc(teamRef, {
      name,
      skills,
      role,
      email,
      available: true,
      createdAt: serverTimestamp(),
    });

    return NextResponse.json(
      { success: true, data: { id: docRef.id, name, skills, role, email } },
      { status: 201 }
    );
  } catch (error) {
    console.error("Team member creation error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
