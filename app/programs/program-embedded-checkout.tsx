"use client";

import { loadStripe } from "@stripe/stripe-js";
import type { StripeEmbeddedCheckout } from "@stripe/stripe-js";
import { useCallback, useEffect, useRef, useState } from "react";

type ProgramEmbeddedCheckoutProps = {
  slug: string;
  disabled: boolean;
};

export function ProgramEmbeddedCheckout({ slug, disabled }: ProgramEmbeddedCheckoutProps) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const checkoutRef = useRef<StripeEmbeddedCheckout | null>(null);

  const close = useCallback(() => {
    checkoutRef.current?.destroy();
    checkoutRef.current = null;
    setClientSecret(null);
    setOpen(false);
    setError(null);
  }, []);

  useEffect(() => {
    if (!open || !clientSecret || !mountRef.current) return;

    let cancelled = false;

    (async () => {
      const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
      if (!publishableKey) {
        setError("Stripe publishable key is not configured.");
        return;
      }

      const stripe = await loadStripe(publishableKey);
      if (cancelled || !stripe || !mountRef.current) return;

      try {
        const checkout = await stripe.createEmbeddedCheckoutPage({
          clientSecret,
          onComplete: () => {
            close();
          },
        });
        if (cancelled) {
          checkout.destroy();
          return;
        }
        checkoutRef.current = checkout;
        checkout.mount(mountRef.current);
      } catch (e) {
        console.error(e);
        if (!cancelled) setError("Could not load checkout.");
      }
    })();

    return () => {
      cancelled = true;
      checkoutRef.current?.destroy();
      checkoutRef.current = null;
    };
  }, [open, clientSecret, close]);

  async function openCheckout() {
    if (disabled || busy) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug }),
      });
      const data: unknown = await res.json().catch(() => null);
      const secret =
        data &&
        typeof data === "object" &&
        "clientSecret" in data &&
        typeof (data as { clientSecret: unknown }).clientSecret === "string"
          ? (data as { clientSecret: string }).clientSecret
          : null;
      const errMsg =
        data &&
        typeof data === "object" &&
        "error" in data &&
        typeof (data as { error: unknown }).error === "string"
          ? (data as { error: string }).error
          : "Checkout failed";

      if (!res.ok || !secret) {
        setError(errMsg);
        return;
      }
      setClientSecret(secret);
      setOpen(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={openCheckout}
        disabled={disabled || busy}
        className={
          disabled || busy
            ? "mt-4 inline-flex w-full cursor-not-allowed items-center justify-center rounded-md bg-white/25 px-5 py-3 text-sm font-semibold text-black/70 sm:w-auto"
            : "mt-4 inline-flex w-full cursor-pointer items-center justify-center rounded-md bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-white/90 sm:w-auto"
        }
      >
        {busy ? "Opening…" : disabled ? "Unavailable" : "Purchase Now"}
      </button>

      {error ? (
        <p className="mt-2 text-sm text-red-300" role="alert">
          {error}
        </p>
      ) : null}

      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="checkout-dialog-title"
        >
          <div className="relative flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-xl border border-white/15 bg-zinc-950 shadow-xl">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <h2 id="checkout-dialog-title" className="text-sm font-semibold text-white">
                Secure checkout
              </h2>
              <button
                type="button"
                onClick={close}
                className="rounded-md px-2 py-1 text-sm text-white/70 transition hover:bg-white/10 hover:text-white"
              >
                Close
              </button>
            </div>
            <div className="min-h-[420px] overflow-y-auto p-3">
              <div ref={mountRef} className="min-h-[400px] w-full" />
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
