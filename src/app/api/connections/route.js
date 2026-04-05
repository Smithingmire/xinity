import { NextResponse } from "next/server";
import { db } from "@/lib/firebase";
import {
  collection, addDoc, getDocs, query, where, updateDoc, doc, or, serverTimestamp,
} from "firebase/firestore";

export const dynamic = "force-dynamic";

// GET — list connections for a user
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const email = searchParams.get("email");
    if (!email) return NextResponse.json({ error: "email required" }, { status: 400 });

    const ref = collection(db, "connections");
    const q = query(ref, or(where("fromEmail", "==", email), where("toEmail", "==", email)));
    const snap = await getDocs(q);
    const connections = snap.docs.map((d) => ({ id: d.id, ...d.data() }));

    return NextResponse.json(connections);
  } catch (error) {
    console.error("Connections GET error:", error);
    return NextResponse.json([], { status: 200 });
  }
}

// POST — send a connection request
export async function POST(req) {
  try {
    const body = await req.json();
    const { fromEmail, fromName, toEmail, toName } = body;

    if (!fromEmail || !toEmail) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    if (fromEmail === toEmail) {
      return NextResponse.json({ error: "Cannot connect to yourself" }, { status: 400 });
    }

    // Check for existing connection
    const ref = collection(db, "connections");
    const q1 = query(ref, where("fromEmail", "==", fromEmail), where("toEmail", "==", toEmail));
    const q2 = query(ref, where("fromEmail", "==", toEmail), where("toEmail", "==", fromEmail));
    const [snap1, snap2] = await Promise.all([getDocs(q1), getDocs(q2)]);

    if (!snap1.empty || !snap2.empty) {
      const existing = snap1.empty ? snap2.docs[0].data() : snap1.docs[0].data();
      return NextResponse.json(
        { error: `Connection already ${existing.status}` },
        { status: 409 }
      );
    }

    await addDoc(ref, {
      fromEmail,
      fromName: fromName || fromEmail.split("@")[0],
      toEmail,
      toName: toName || toEmail.split("@")[0],
      status: "pending",
      createdAt: serverTimestamp(),
    });

    return NextResponse.json({ success: true, message: "Connection request sent!" }, { status: 201 });
  } catch (error) {
    console.error("Connections POST error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// PATCH — accept or reject a connection
export async function PATCH(req) {
  try {
    const body = await req.json();
    const { connectionId, action } = body;

    if (!connectionId || !["accepted", "rejected"].includes(action)) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const docRef = doc(db, "connections", connectionId);
    await updateDoc(docRef, { status: action });

    return NextResponse.json({ success: true, status: action });
  } catch (error) {
    console.error("Connections PATCH error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
