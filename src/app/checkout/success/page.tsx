import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Bestellung erfolgreich" };

interface PageProps {
  searchParams: Promise<{ order?: string }>;
}

export default async function CheckoutSuccessPage({ searchParams }: PageProps) {
  const { order } = await searchParams;

  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center">
      <div className="text-6xl mb-6">🎉</div>
      <h1 className="text-3xl font-serif font-semibold text-gray-900">
        Vielen Dank für deine Bestellung!
      </h1>
      {order && (
        <p className="mt-3 text-gray-500 text-sm">
          Bestellnummer: <span className="font-mono font-semibold text-gray-900">{order}</span>
        </p>
      )}
      <div className="mt-6 card p-6 text-left text-sm text-gray-600 space-y-2">
        <p>✅ Bestätigung wurde an deine E-Mail-Adresse gesendet.</p>
        <p>📦 Du erhältst eine Versandbenachrichtigung, sobald dein Paket unterwegs ist.</p>
        <p>
          🔄 14 Tage Widerrufsrecht — Details in der{" "}
          <Link href="/legal/withdrawal" className="underline text-forest-600">
            Widerrufsbelehrung
          </Link>.
          {/* LEGAL NOTE: Full withdrawal confirmation must be sent per BGB §312d.
              Review with a German legal advisor. */}
        </p>
      </div>
      <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
        <Link href="/account/orders" className="btn-secondary">Bestellungen ansehen</Link>
        <Link href="/shop" className="btn-primary">Weiter einkaufen</Link>
      </div>
    </div>
  );
}
