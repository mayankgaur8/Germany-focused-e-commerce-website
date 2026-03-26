import type { Metadata } from "next";

export const metadata: Metadata = { title: "Datenschutzerklärung" };

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-serif font-semibold text-gray-900 mb-8">Datenschutzerklärung</h1>
      {/*
        LEGAL NOTE: This is a template placeholder.
        A GDPR-compliant privacy policy (Datenschutzerklärung) for Germany must cover:
        - Identity and contact details of the controller (Art. 13 GDPR)
        - Data protection officer (if required)
        - Purposes and legal bases for all processing activities
        - Data retention periods
        - Third-party processors (Stripe, PayPal, analytics, email provider, etc.)
        - International data transfers and safeguards
        - Data subject rights (access, rectification, erasure, portability, objection)
        - Right to lodge a complaint with supervisory authority
        - Cookie and tracking policy
        This page MUST be completed by a qualified German/EU data protection advisor.
        Tools like datenschutz-generator.de can provide a starting point but professional
        review is strongly recommended.
      */}
      <div className="card p-6 bg-amber-50 border-amber-200 mb-8">
        <p className="font-semibold text-amber-800">⚠️ Rechtshinweis</p>
        <p className="mt-2 text-amber-700 text-sm">
          Diese Seite ist ein Platzhalter. Eine vollständige, DSGVO-konforme Datenschutzerklärung
          muss von einem deutschen Datenschutzbeauftragten oder Rechtsanwalt erstellt werden.
        </p>
      </div>
      <div className="space-y-6 text-sm text-gray-700 leading-relaxed">
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">1. Verantwortlicher</h2>
          <p>[Name und Anschrift des Verantwortlichen gemäß Art. 13 DSGVO — eintragen]</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">2. Erhobene Daten und Zwecke</h2>
          <p>[Beschreibung aller Verarbeitungstätigkeiten, Rechtsgrundlagen und Zwecke — ausfüllen]</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">3. Ihre Rechte</h2>
          <p>Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung,
          Datenübertragbarkeit und Widerspruch. Beschwerden können bei der zuständigen
          Datenschutzaufsichtsbehörde eingereicht werden.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">4. Cookies und Tracking</h2>
          <p>[Beschreibung der eingesetzten Cookies und Tracking-Tools, Rechtsgrundlage (Einwilligung
          gem. Art. 6 Abs. 1 lit. a DSGVO für nicht-notwendige Cookies) — ausfüllen]</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">5. Drittanbieter</h2>
          <p>[Auflistung aller Auftragsverarbeiter: Stripe, PayPal, E-Mail-Anbieter, Hosting,
          Analytics etc. mit Rechtsgrundlagen und ggf. Drittlandübertragungen — ausfüllen]</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">6. Kontakt Datenschutz</h2>
          <p>Datenschutzbeauftragte(r) (falls bestellt): [Name, Kontakt]</p>
          <p>Bei Fragen: [datenschutz@domain.de]</p>
        </section>
      </div>
    </div>
  );
}
