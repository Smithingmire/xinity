import { NextResponse } from "next/server";
import { db } from "@/lib/firebase";
import { collection, getDocs, addDoc, serverTimestamp } from "firebase/firestore";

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

    const docRef = await addDoc(collection(db, "team_members"), {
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
