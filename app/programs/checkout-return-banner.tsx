"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * After Embedded Checkout `return_url`, Stripe sends users back with `?session_id=…`.
 */
export function CheckoutReturnBanner() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!sessionId) return;

    let cancelled = false;

    (async () => {
      const res = await fetch(
        `/api/checkout/session?session_id=${encodeURIComponent(sessionId)}`,
      );
      const data: unknown = await res.json().catch(() => null);
      const status =
        data &&
        typeof data === "object" &&
        "status" in data &&
        typeof (data as { status: unknown }).status === "string"
          ? (data as { status: string }).status
          : null;

      if (cancelled) return;

      if (status === "complete") {
        setMessage("Payment complete. You should receive confirmation by email shortly. Please check your spam mailbox.");
      } else if (status === "open") {
        setMessage("Checkout did not finish. You can try again from Purchase Now.");
      } else if (status) {
        setMessage("Checkout updated. If something looks wrong, contact us.");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [sessionId]);

  if (!sessionId || !message) return null;

  return (
    <div className="mx-auto mb-6 w-full max-w-5xl rounded-lg border border-emerald-500/40 bg-emerald-950/40 px-4 py-3 text-sm text-emerald-100">
      {message}
    </div>
  );
}
