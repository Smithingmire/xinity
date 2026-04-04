import { NextResponse } from "next/server";
import { db } from "@/lib/firebase";
import { collection, query, where, getDocs } from "firebase/firestore";

// Check if a user is registered in the community
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const email = searchParams.get("email");

    if (!email) {
      return NextResponse.json({ registered: false }, { status: 200 });
    }

    const ref = collection(db, "registrations");
    const q = query(ref, where("email", "==", email));
    const snap = await getDocs(q);

    return NextResponse.json({ registered: !snap.empty });
  } catch (error) {
    console.error("Check registration error:", error);
    return NextResponse.json({ registered: false });
  }
}
