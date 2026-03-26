import type { Metadata } from "next";

export const metadata: Metadata = { title: "AGB" };

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-serif font-semibold text-gray-900 mb-8">
        Allgemeine Geschäftsbedingungen (AGB)
      </h1>
      {/*
        LEGAL NOTE: This is a placeholder. AGB for a German online shop must be drafted
        by a qualified German lawyer. They must cover: contract formation, prices, payment,
        delivery, retention of title, warranty (Gewährleistung), liability limitations,
        withdrawal rights (Widerrufsrecht), dispute resolution (VSBG/OS platform),
        applicable law (German law), and jurisdiction.
        Using non-compliant or copied AGB exposes you to competition law (UWG) risk.
      */}
      <div className="card p-6 bg-amber-50 border-amber-200 mb-8">
        <p className="font-semibold text-amber-800">⚠️ Rechtshinweis</p>
        <p className="mt-2 text-amber-700 text-sm">
          Diese AGB sind ein Platzhalter und müssen vor dem Livegang von einem deutschen
          Rechtsanwalt erstellt werden. Nicht-konforme AGB sind abmahngefährdet.
        </p>
      </div>
      <div className="space-y-6 text-sm text-gray-700 leading-relaxed">
        {[
          { title: "§ 1 Geltungsbereich", body: "[Geltungsbereich und Vertragspartner — von Rechtsanwalt ausfüllen]" },
          { title: "§ 2 Vertragsschluss", body: "[Ablauf der Bestellung und Annahme — von Rechtsanwalt ausfüllen]" },
          { title: "§ 3 Preise und Zahlung", body: "[Preisangaben, MwSt., Zahlungsmethoden, Fälligkeit — von Rechtsanwalt ausfüllen]" },
          { title: "§ 4 Lieferung und Versand", body: "[Lieferzeiten, Versandkosten, Versandgebiet — von Rechtsanwalt ausfüllen]" },
          { title: "§ 5 Eigentumsvorbehalt", body: "[Eigentumsvorbehalt bis Zahlung — von Rechtsanwalt ausfüllen]" },
          { title: "§ 6 Widerrufsrecht", body: "[Verweis auf Widerrufsbelehrung; Ausnahmen für Lebensmittel etc. — von Rechtsanwalt ausfüllen]" },
          { title: "§ 7 Gewährleistung", body: "[Gesetzliche Gewährleistungsrechte nach BGB — von Rechtsanwalt ausfüllen]" },
          { title: "§ 8 Haftung", body: "[Haftungsbeschränkungen — von Rechtsanwalt ausfüllen]" },
          { title: "§ 9 Streitbeilegung", body: "Die EU-Kommission stellt eine Online-Streitbeilegungsplattform bereit (OS): https://ec.europa.eu/consumers/odr. Wir sind [nicht] zur Teilnahme an einem Streitbeilegungsverfahren verpflichtet. [Volltext von Rechtsanwalt ausfüllen]" },
          { title: "§ 10 Anwendbares Recht", body: "[Deutsches Recht, Gerichtsstand — von Rechtsanwalt ausfüllen]" },
        ].map((s) => (
          <section key={s.title}>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">{s.title}</h2>
            <p>{s.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
