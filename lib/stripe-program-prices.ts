/**
 * Stripe Price IDs per program slug (Dashboard → Products → Price → copy `price_…`).
 * Amounts stay in Stripe; never trust client-supplied prices.
 */
const SLUG_TO_ENV: Record<string, string | undefined> = {
  "wang-squat": process.env.STRIPE_PRICE_WANG_SQUAT,
  "wang-deadlift": process.env.STRIPE_PRICE_WANG_DEADLIFT,
  "recomp-program": process.env.STRIPE_PRICE_RECOMP_PROGRAM,
  "recomposition-blueprint": process.env.STRIPE_PRICE_RECOMPOSITION_BLUEPRINT,
};

export function getStripePriceIdForSlug(slug: string): string | undefined {
  const id = SLUG_TO_ENV[slug];
  return id && id.length > 0 ? id : undefined;
}

export function canUseEmbeddedCheckout(slug: string): boolean {
  return Boolean(
    process.env.STRIPE_SECRET_KEY &&
      process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY &&
      getStripePriceIdForSlug(slug),
  );
}
