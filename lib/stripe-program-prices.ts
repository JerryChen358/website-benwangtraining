/**
 * Stripe Price IDs per program slug (Dashboard → Products → Price → copy `price_…`).
 * Read `process.env` inside functions so values are not snapshotted at module load
 * (which breaks static analysis / build-time evaluation and local hot-reload).
 */
export function getStripePriceIdForSlug(slug: string): string | undefined {
  let raw: string | undefined;
  switch (slug) {
    case "wang-squat":
      raw = process.env.STRIPE_PRICE_WANG_SQUAT;
      break;
    case "wang-deadlift":
      raw = process.env.STRIPE_PRICE_WANG_DEADLIFT;
      break;
    case "recomp-program":
      raw = process.env.STRIPE_PRICE_RECOMP_PROGRAM;
      break;
    case "recomposition-blueprint":
      raw = process.env.STRIPE_PRICE_RECOMPOSITION_BLUEPRINT;
      break;
    default:
      raw = undefined;
  }
  const id = raw?.trim();
  return id && id.length > 0 ? id : undefined;
}

export function canUseEmbeddedCheckout(slug: string): boolean {
  const secret = process.env.STRIPE_SECRET_KEY?.trim();
  const publishable = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY?.trim();
  return Boolean(secret && publishable && getStripePriceIdForSlug(slug));
}
