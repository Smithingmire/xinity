import { NextResponse } from "next/server";
import { db } from "@/lib/firebase";
import { collection, query, where, getDocs, addDoc, serverTimestamp } from "firebase/firestore";

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, email, college, teamName } = body;

    // Validate inputs
    if (!name || !email || !college) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Check for duplicate email
    const registrationsRef = collection(db, "registrations");
    const q = query(registrationsRef, where("email", "==", email));
    const existing = await getDocs(q);

    if (!existing.empty) {
      return NextResponse.json(
        { error: "Email already registered" },
        { status: 409 }
      );
    }

    // Save to Firestore
    const docRef = await addDoc(registrationsRef, {
      name,
      email,
      college,
      teamName: teamName || "",
      createdAt: serverTimestamp(),
    });

    return NextResponse.json(
      { success: true, data: { id: docRef.id, name, email, college, teamName } },
      { status: 201 }
    );
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
