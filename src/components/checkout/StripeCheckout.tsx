"use client";
import { useState, useEffect } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { eurosToCents } from "@/lib/tax";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

interface Props {
  totalGross: number;
  onSuccess: (paymentIntentId: string) => void;
  loading: boolean;
}

function PaymentForm({ onSuccess, loading }: Omit<Props, "totalGross">) {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!stripe || !elements) return;
    setProcessing(true);
    setError(null);

    const { error: stripeError, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: "if_required",
    });

    if (stripeError) {
      setError(stripeError.message ?? "Zahlungsfehler");
      setProcessing(false);
    } else if (paymentIntent?.status === "succeeded") {
      onSuccess(paymentIntent.id);
    } else {
      setError("Zahlung nicht abgeschlossen. Bitte versuche es erneut.");
      setProcessing(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <PaymentElement />
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={!stripe || processing || loading}
        className="btn-primary w-full justify-center"
      >
        {processing || loading ? "Wird verarbeitet..." : "Jetzt bezahlen"}
      </button>
    </form>
  );
}

export function StripeCheckout({ totalGross, onSuccess, loading }: Props) {
  const [clientSecret, setClientSecret] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/payments/create-intent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amountInCents: eurosToCents(totalGross) }),
    })
      .then((r) => r.json())
      .then((d) => setClientSecret(d.clientSecret))
      .catch(console.error);
  }, [totalGross]);

  if (!clientSecret) {
    return <div className="animate-pulse h-32 rounded-2xl bg-gray-100" />;
  }

  return (
    <Elements stripe={stripePromise} options={{ clientSecret, locale: "de" }}>
      <PaymentForm onSuccess={onSuccess} loading={loading} />
    </Elements>
  );
}
