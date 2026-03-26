import { getTranslations } from "next-intl/server";

export default async function ImpressumPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "legal" });

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-serif font-semibold text-gray-900 mb-8">{t("impressumTitle")}</h1>
      {/*
        LEGAL NOTE: This is a placeholder. The Impressum must contain mandatory information
        per §5 DDG (Digitale-Dienste-Gesetz):
        - Full legal name and address of the business
        - Commercial register number (if applicable)
        - VAT identification number (§27a UStG) or exemption note
        - Responsible person for editorial content (if applicable)
        - Contact details (email, phone)
        A qualified German legal advisor must complete this page before going live.
        Operating without a legally compliant Impressum is an infringement risk in Germany.
      */}
      <div className="prose prose-gray max-w-none space-y-6 text-sm text-gray-700 leading-relaxed">
        <div className="card p-6 bg-amber-50 border-amber-200">
          <p className="font-semibold text-amber-800">⚠️ {t("legalWarning")}</p>
          <p className="mt-2 text-amber-700">
            Diese Seite muss vor dem Livegang von einem deutschen Rechtsanwalt oder Steuerberater
            mit den korrekten Pflichtangaben nach §5 DDG befüllt werden.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">Angaben gemäß §5 DDG</h2>
          <p><strong>[Firmenname]</strong> [Rechtsform, z.B. GmbH]</p>
          <p>[Straße und Hausnummer]</p>
          <p>[PLZ] [Stadt]</p>
          <p>Deutschland</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Kontakt</h2>
          <p>E-Mail: [kontakt@domain.de]</p>
          <p>Telefon: [+49 ...]</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Handelsregister</h2>
          <p>Registergericht: [Amtsgericht ...]</p>
          <p>Registernummer: [HRB ...]</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Umsatzsteuer-ID</h2>
          <p>
            Umsatzsteuer-Identifikationsnummer gemäß §27a Umsatzsteuergesetz:<br />
            DE [Nummer eintragen]
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Verpackungsregister</h2>
          <p>
            LUCID-Registrierungsnummer: [Nummer nach Registrierung bei verpackungsregister.org eintragen]
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Verantwortlicher für redaktionelle Inhalte</h2>
          <p>[Name, Adresse — gemäß §18 Abs. 2 MStV falls zutreffend]</p>
        </div>
      </div>
    </div>
  );
}
