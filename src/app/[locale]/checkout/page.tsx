"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { useCartStore } from "@/store/cart";
import { AddressForm } from "@/components/checkout/AddressForm";
import { PaymentSelector } from "@/components/checkout/PaymentSelector";
import { OrderSummary } from "@/components/checkout/OrderSummary";
import { StripeCheckout } from "@/components/checkout/StripeCheckout";
import { buildVatBreakdown } from "@/lib/tax";
import type { CheckoutAddress } from "@/types";
import { useRouter } from "next/navigation";
import { Link } from "@/i18n/navigation";

type Step = "address" | "payment";

export default function CheckoutPage() {
  const t = useTranslations("checkout");
  const { items, clearCart } = useCartStore();
  const router = useRouter();
  const [step, setStep] = useState<Step>("address");
  const [address, setAddress] = useState<CheckoutAddress | null>(null);
  const [paymentProvider, setPaymentProvider] = useState<"stripe" | "paypal">("stripe");
  const [newsletterConsent, setNewsletterConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (items.length === 0) {
    router.replace("/cart");
    return null;
  }

  const vatBreakdown = buildVatBreakdown(
    items.map((i) => ({ priceGross: i.priceGross, quantity: i.quantity, vatRate: i.vatRate }))
  );

  async function handlePlaceOrder(stripePaymentIntentId?: string) {
    if (!address) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items,
          shippingAddress: address,
          paymentProvider,
          stripePaymentIntentId,
          newsletterConsent,
          vatBreakdown: vatBreakdown.lines,
          totalGross: vatBreakdown.totalGross,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Bestellfehler");
      clearCart();
      router.push(`/checkout/success?order=${data.data.orderNumber}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unbekannter Fehler");
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-serif font-semibold text-gray-900 mb-8">{t("title")}</h1>

      {/* Steps indicator */}
      <div className="flex items-center gap-4 mb-8">
        {(["address", "payment"] as Step[]).map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-semibold ${
              step === s ? "bg-forest-600 text-white" : "bg-gray-100 text-gray-500"
            }`}>{i + 1}</div>
            <span className={`text-sm font-medium ${step === s ? "text-forest-700" : "text-gray-400"}`}>
              {s === "address" ? t("stepAddress") : t("stepPayment")}
            </span>
            {i < 1 && <span className="text-gray-300 ml-2">→</span>}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {step === "address" && (
            <AddressForm
              onSubmit={(addr) => { setAddress(addr); setStep("payment"); }}
            />
          )}
          {step === "payment" && (
            <div className="space-y-6">
              <PaymentSelector selected={paymentProvider} onChange={setPaymentProvider} />

              {/* Newsletter consent at checkout */}
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={newsletterConsent}
                  onChange={(e) => setNewsletterConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-gray-300 text-forest-600"
                />
                <span className="text-xs text-gray-500 leading-relaxed">
                  {t("newsletterConsent")}
                </span>
              </label>

              {error && (
                <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</div>
              )}

              {paymentProvider === "stripe" ? (
                <StripeCheckout
                  totalGross={vatBreakdown.totalGross}
                  onSuccess={(intentId) => handlePlaceOrder(intentId)}
                  loading={loading}
                />
              ) : (
                <button
                  onClick={() => handlePlaceOrder()}
                  disabled={loading}
                  className="btn-primary w-full justify-center"
                >
                  {loading ? t("processing") : t("placeOrder")}
                </button>
              )}

              <p className="text-xs text-gray-400 text-center">
                {t("termsNote")}{" "}
                <Link href="/legal/terms" className="underline">{t("termsLink")}</Link>{" "}
                {t("andText")}{" "}
                <Link href="/legal/privacy" className="underline">{t("privacyLink")}</Link>.
              </p>
            </div>
          )}
        </div>
        <OrderSummary items={items} vatBreakdown={vatBreakdown} />
      </div>
    </div>
  );
}
