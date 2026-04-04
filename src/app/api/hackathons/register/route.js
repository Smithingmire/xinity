import { NextResponse } from "next/server";
import { db } from "@/lib/firebase";
import { collection, addDoc, query, where, getDocs, doc, updateDoc, increment } from "firebase/firestore";

export async function POST(req) {
  try {
    const body = await req.json();
    const { email, name, hackathonId, hackathonName, registrationType, teamName, teamMembers } = body;

    if (!email || !name || !hackathonId) {
      return NextResponse.json(
        { error: "Missing required fields (email, name, hackathonId)" },
        { status: 400 }
      );
    }

    // Check if leader already registered
    const regRef = collection(db, "hackathon_registrations");
    const q = query(regRef, where("email", "==", email), where("hackathonId", "==", hackathonId));
    const existing = await getDocs(q);

    if (!existing.empty) {
      return NextResponse.json(
        { error: "You are already registered for this hackathon" },
        { status: 409 }
      );
    }

    // Build registration document
    const regDoc = {
      email,
      name,
      hackathonId,
      hackathonName: hackathonName || "",
      registrationType: registrationType || "solo",
      registeredAt: new Date().toISOString(),
    };

    if (registrationType === "team") {
      regDoc.teamName = teamName || `${name}'s Team`;
      regDoc.teamMembers = teamMembers || [];
    }

    await addDoc(regRef, regDoc);

    // Increment registered count
    try {
      const hackathonDocRef = doc(db, "hackathons", hackathonId);
      const memberCount = registrationType === "team" ? 1 + (teamMembers?.length || 0) : 1;
      await updateDoc(hackathonDocRef, {
        registeredCount: increment(memberCount),
      });
    } catch (e) {
      // Non-critical
    }

    const msg = registrationType === "team"
      ? `Team "${regDoc.teamName}" registered for ${hackathonName || "hackathon"} (${1 + (teamMembers?.length || 0)} members)`
      : `Registered for ${hackathonName || "hackathon"}`;

    return NextResponse.json({ success: true, message: msg }, { status: 201 });
  } catch (error) {
    console.error("Hackathon registration error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
