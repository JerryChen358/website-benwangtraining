import { NextResponse } from "next/server";
import Stripe from "stripe";

import { getStripePriceIdForSlug } from "@/lib/stripe-program-prices";
import { getStripe } from "@/lib/stripe-server";

function publicSiteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (raw && raw.length > 0) return raw.replace(/\/$/, "");
  return "https://wangtraining.com/";
}

export async function POST(req: Request) {
  let slug: unknown;
  try {
    ({ slug } = await req.json());
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (typeof slug !== "string" || !slug) {
    return NextResponse.json({ error: "Missing program slug" }, { status: 400 });
  }

  const stripe = getStripe();
  const priceId = getStripePriceIdForSlug(slug);

  if (!stripe || !priceId) {
    return NextResponse.json(
      { error: "Checkout is not configured for this program" },
      { status: 400 },
    );
  }

  const siteUrl = publicSiteUrl();
  const returnUrl = `${siteUrl}/programs/${encodeURIComponent(slug)}?session_id={CHECKOUT_SESSION_ID}`;

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      ui_mode: "embedded_page",
      line_items: [{ price: priceId, quantity: 1 }],
      return_url: returnUrl,
      customer_creation: "always",
      billing_address_collection: "required",
      metadata: { program_slug: slug },
    });

    if (!session.client_secret) {
      return NextResponse.json(
        { error: "Checkout session missing client secret" },
        { status: 500 },
      );
    }

    return NextResponse.json({ clientSecret: session.client_secret });
  } catch (err) {
    console.error("Stripe checkout session error:", err);

    let message = "Could not start checkout; try again later";
    let code: string | undefined;

    if (err instanceof Stripe.errors.StripeError) {
      message = err.message;
      code = err.code ?? undefined;
    } else if (err instanceof Error) {
      message = err.message;
    }

    return NextResponse.json(
      {
        error: message,
        ...(code ? { code } : {}),
      },
      { status: 502 },
    );
  }
}
