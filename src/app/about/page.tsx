import type { Metadata } from "next";

export const metadata: Metadata = { title: "Über uns & Nachhaltigkeitsstandards" };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-serif font-semibold text-gray-900 mb-6">Über Grüne Markt</h1>
      <div className="space-y-8 text-gray-700 leading-relaxed">
        <section>
          <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-3">Unsere Mission</h2>
          <p>
            Grüne Markt macht nachhaltiges Einkaufen einfach, vertrauenswürdig und erschwinglich.
            Wir verbinden Verbraucher direkt mit deutschen und europäischen Produzenten, die echte
            ökologische Standards einhalten — nicht nur Versprechen machen.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-3">Unsere Nachhaltigkeitsstandards</h2>
          <div className="grid sm:grid-cols-2 gap-4 mt-4">
            {[
              { title: "Verifizierte Bio-Zertifikate", desc: "Wir prüfen Zertifikate direkt bei den Kontrollbehörden. Nur echte Bio-Produkte tragen unser Bio-Siegel." },
              { title: "Transparente Lieferketten", desc: "Wir veröffentlichen Herkunftsland und Produzenten für jedes Produkt." },
              { title: "Plastikreduktion", desc: "Bevorzugt verpackungsarme, nachfüllbare oder kompostierbare Produkte." },
              { title: "EU-weiter Fokus", desc: "Kurze Transportwege durch Fokus auf deutsche und EU-Lieferanten." },
            ].map((item) => (
              <div key={item.title} className="card p-5 bg-forest-50 border-forest-100">
                <h3 className="font-semibold text-forest-700 text-sm">{item.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-3">Compliance & Verantwortung</h2>
          <ul className="space-y-2 text-sm">
            <li>📦 <strong>LUCID-Verpackungsregister:</strong> Wir sind gemäß Verpackungsgesetz registriert. [Reg.-Nr. eintragen]</li>
            <li>🔁 <strong>Duales System:</strong> Wir nehmen an einem dualen System teil und melden Verpackungsmengen.</li>
            <li>🌱 <strong>Bio-Kennzeichnung:</strong> Nur offiziell zertifizierte Produkte werden als Bio ausgewiesen. Das EU-Bio-Logo wird nur nach Prüfung der Berechtigung verwendet.</li>
            <li>📋 <strong>MwSt. & OSS:</strong> Wir versteuern korrekt nach deutschem Steuerrecht und dem EU-OSS-Verfahren für grenzüberschreitende Lieferungen.</li>
          </ul>
          <p className="mt-4 text-xs text-amber-700 bg-amber-50 rounded-xl p-3">
            ⚠️ Die Compliance-Angaben auf dieser Seite sind Platzhalter und müssen vor dem Livegang
            mit dem zuständigen Steuerberater und ggf. der Lebensmittelüberwachung abgestimmt werden.
          </p>
        </section>
      </div>
    </div>
  );
}
