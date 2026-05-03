import Stripe from "stripe";

let stripeSingleton: Stripe | null = null;

const API_VERSION = "2026-04-22.dahlia" as const;

export function getStripe(): Stripe | null {
  const key = process.env.pk_live_51TSmR8GiIVKfjewt3nAj1IRS9Uo2ZmpnQ3lnXNsbyqwoZzLmr3z8aKQN6G6j7DeAD8zI7Evri6oPy9TYZPekapaX00KKGiODBD;
  if (!key) return null;
  if (!stripeSingleton) {
    stripeSingleton = new Stripe(key, { apiVersion: API_VERSION });
  }
  return stripeSingleton;
}
