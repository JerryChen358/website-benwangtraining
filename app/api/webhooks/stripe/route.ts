import { headers } from "next/headers";
import Stripe from "stripe";

import { getStripe } from "@/lib/stripe-server";

export async function POST(req: Request) {
  const stripe = getStripe();
  const body = await req.text();
  const sig = headers().get("stripe-signature");

  if (!stripe) {
    return new Response("Stripe not configured", { status: 500 });
  }

  if (!sig) {
    return new Response("Missing signature", { status: 400 });
  }

  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) {
    return new Response("Webhook not configured", { status: 500 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, sig, secret);
  } catch {
    return new Response("Invalid signature", { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;

    const programSlug = session.metadata?.program_slug;
    const email = session.customer_details?.email;

    void programSlug;
    void email;
    // Fulfillment: persist purchase, grant access, send email (e.g. Resend), etc.
  }

  return new Response("OK");
}
