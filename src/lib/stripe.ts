import Stripe from "stripe";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("STRIPE_SECRET_KEY is not set");
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2024-12-18.acacia",
  appInfo: {
    name: "Grüne Markt",
    version: "1.0.0",
  },
});

export const STRIPE_CURRENCY = "eur";

export async function createPaymentIntent(
  amountInCents: number,
  metadata: Record<string, string> = {}
) {
  return stripe.paymentIntents.create({
    amount: amountInCents,
    currency: STRIPE_CURRENCY,
    automatic_payment_methods: { enabled: true },
    metadata,
  });
}

export async function retrievePaymentIntent(paymentIntentId: string) {
  return stripe.paymentIntents.retrieve(paymentIntentId);
}
