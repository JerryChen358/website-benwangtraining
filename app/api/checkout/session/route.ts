import { NextResponse } from "next/server";

import { getStripe } from "@/lib/stripe-server";

/** Used after return from Embedded Checkout to read session status (no secrets). */
export async function GET(req: Request) {
  const stripe = getStripe();
  const sessionId = new URL(req.url).searchParams.get("session_id");

  if (!stripe || !sessionId) {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    return NextResponse.json({
      status: session.status,
      payment_status: session.payment_status,
    });
  } catch {
    return NextResponse.json({ error: "Session not found" }, { status: 404 });
  }
}
