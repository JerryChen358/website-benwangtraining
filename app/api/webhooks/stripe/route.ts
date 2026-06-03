import { headers } from "next/headers";
import Stripe from "stripe";

import { sendPurchaseFulfillmentEmail } from "@/lib/send-purchase-fulfillment-email";
import { getStripe } from "@/lib/stripe-server";

export const runtime = "nodejs";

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
    console.log("SESSION DEBUG:", {
        id: session.id,
        metadata: session.metadata,
        email: session.customer_details?.email,
        customer_email: session.customer_email,
      });

    const programSlug = session.metadata?.program_slug;
    const email =
      session.customer_details?.email ??
      (typeof session.customer_email === "string" ? session.customer_email : null);

    const name = session.customer_details?.name || undefined;
    
    if (programSlug && email) {
      const result = await sendPurchaseFulfillmentEmail({ to: email, name, programSlug });
      if (!result.ok) {
        console.error("Fulfillment email failed:", result.message);
        return new Response("Fulfillment failed", { status: 500 });
      }
    } else {
      console.error(
        "checkout.session.completed missing program_slug or email",
        session.id,
        { programSlug, hasEmail: Boolean(email) },
      );
    }
  }

  return new Response("OK");
}
