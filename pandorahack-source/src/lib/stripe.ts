import Stripe from "stripe";

// Server-side Stripe client. Requires STRIPE_SECRET_KEY in the environment.
// Use a TEST MODE secret key (starts with sk_test_) until the store is
// ready to accept live payments — do not put a live key here without
// explicit confirmation that the store is ready to process real charges.
let stripeClient: Stripe | null = null;

export function getStripeClient(): Stripe {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error(
      "STRIPE_SECRET_KEY is not set. Add a Stripe TEST secret key to .env.local to enable checkout."
    );
  }
  if (!stripeClient) {
    stripeClient = new Stripe(process.env.STRIPE_SECRET_KEY);
  }
  return stripeClient;
}

export const isStripeConfigured = () => Boolean(process.env.STRIPE_SECRET_KEY);
