import { getTranslations } from "next-intl/server";

export default async function ShippingReturnsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "legal" });

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-serif font-semibold text-gray-900 mb-8">{t("shippingTitle")}</h1>
      <div className="space-y-8 text-sm text-gray-700 leading-relaxed">
        <section className="card p-6">
          <h2 className="font-semibold text-gray-900 text-lg mb-3">Lieferzeiten & Versandkosten</h2>
          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span>Deutschland (Standard)</span>
              <span className="font-medium">2–4 Werktage · [Kosten eintragen]</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span>Deutschland (Express)</span>
              <span className="font-medium">1–2 Werktage · [Kosten eintragen]</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span>EU-Länder</span>
              <span className="font-medium">4–8 Werktage · [Kosten eintragen]</span>
            </div>
            <div className="flex justify-between py-2">
              <span>Versandkostenfrei ab</span>
              <span className="font-medium text-forest-600">[Schwellenwert eintragen]</span>
            </div>
          </div>
        </section>

        <section className="card p-6">
          <h2 className="font-semibold text-gray-900 text-lg mb-3">Rücksendungen</h2>
          <p>
            Du kannst Artikel innerhalb von 14 Tagen nach Erhalt zurückschicken.
            Das gesetzliche Widerrufsrecht gilt uneingeschränkt.
          </p>
          <p className="mt-3">
            Für die Rücksendung kontaktiere bitte unseren Kundenservice unter
            [kontakt@domain.de] mit deiner Bestellnummer.
          </p>
          <p className="mt-3 text-amber-700 bg-amber-50 rounded-xl p-3 text-xs">
            ⚠️ Bei Lebensmitteln und versiegelten Hygieneprodukten kann das Widerrufsrecht
            eingeschränkt sein. Details in der Widerrufsbelehrung. Rechtliche Prüfung erforderlich.
          </p>
        </section>

        <section className="card p-6">
          <h2 className="font-semibold text-gray-900 text-lg mb-3">Verpackung & Nachhaltigkeit</h2>
          <p>
            Wir versenden in recycelbaren oder kompostierbaren Materialien.
            Unser Verpackungsregister-Eintrag (LUCID): [Registrierungsnummer eintragen].
          </p>
          {/* NOTE: LUCID registration is mandatory for placing packaged goods on the German market.
              Register at verpackungsregister.org before shipping. */}
        </section>
      </div>
    </div>
  );
}
