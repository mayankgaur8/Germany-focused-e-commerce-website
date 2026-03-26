"use client";
import { useState } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { clsx } from "clsx";

const faqs = [
  { q: "Wie lange dauert die Lieferung?", a: "Innerhalb Deutschlands liefern wir in der Regel 2–4 Werktage. Express-Lieferungen sind ebenfalls möglich. EU-weite Lieferungen dauern 4–8 Werktage." },
  { q: "Kann ich meine Bestellung zurückgeben?", a: "Ja. Du hast 14 Tage Widerrufsrecht ab Erhalt der Ware. Ausnahmen gelten für bestimmte Lebensmittel und versiegelte Hygieneartikel. Details in der Widerrufsbelehrung." },
  { q: "Wie funktioniert das Abo-Modell?", a: "Du wählst ein Abo-Paket und wirst monatlich (oder quartalsweise) beliefert. Du kannst jederzeit online pausieren oder kündigen — ohne Mindestlaufzeit." },
  { q: "Sind die Bio-Siegel echt?", a: "Ja. Wir prüfen alle Bio-Zertifikate direkt bei den zuständigen EU-Kontrollbehörden. Das EU-Bio-Logo wird nur für Produkte verwendet, die die Anforderungen der EU-Öko-Verordnung erfüllen." },
  { q: "Welche Zahlungsmethoden akzeptiert ihr?", a: "Wir akzeptieren Kreditkarte, Debitkarte (via Stripe), PayPal sowie Kauf auf Rechnung (Klarna — in Kürze). SEPA-Lastschrift ist über Stripe verfügbar." },
  { q: "Liefert ihr auch in andere EU-Länder?", a: "Ja, wir liefern in alle EU-Mitgliedsstaaten. Die Versandkosten und -zeiten variieren je nach Zielland. MwSt. wird gemäß EU-OSS-Verfahren korrekt abgerechnet." },
  { q: "Was ist das Pfandsystem?", a: "Bei bestimmten Getränkeverpackungen (Einweg-PET, Dosen) fällt gesetzlich ein Pfand an, das du bei Rückgabe erstattet bekommst. Wir kennzeichnen betroffene Produkte entsprechend." },
  { q: "Wie kann ich den Newsletter abbestellen?", a: "Jede Newsletter-E-Mail enthält einen Abmeldelink. Du kannst dich jederzeit und kostenlos abmelden." },
  { q: "Wie werden meine Daten geschützt?", a: "Wir verarbeiten deine Daten gemäß DSGVO. Details in unserer Datenschutzerklärung. Wir geben keine Daten ohne deine Einwilligung an Dritte weiter." },
  { q: "Wie kontaktiere ich den Kundendienst?", a: "Per E-Mail unter [kontakt@domain.de] oder über das Kontaktformular. Wir antworten innerhalb von 1–2 Werktagen." },
];

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-serif font-semibold text-gray-900 mb-8 text-center">Häufige Fragen</h1>
      <div className="space-y-3">
        {faqs.map((faq, i) => (
          <div key={i} className="card overflow-hidden">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between p-5 text-left"
            >
              <span className="font-medium text-gray-900">{faq.q}</span>
              <ChevronDownIcon className={clsx("h-5 w-5 text-gray-400 shrink-0 transition-transform", open === i && "rotate-180")} />
            </button>
            {open === i && (
              <div className="px-5 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
