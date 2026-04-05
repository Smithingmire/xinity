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
      // Update existing record
      const docId = existing.docs[0].id;
      const { doc, updateDoc } = await import("firebase/firestore");
      const docRef = doc(db, "registrations", docId);
      
      await updateDoc(docRef, {
        name,
        college,
        teamName: teamName || "",
      });
      
      return NextResponse.json(
        { success: true, message: "Profile updated", data: { id: docId, name, email, college, teamName } },
        { status: 200 }
      );
    }

    // Save to Firestore (New Registration)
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
