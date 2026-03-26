"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { clsx } from "clsx";

const faqKeys = [
  { q: "q1", a: "a1" }, { q: "q2", a: "a2" }, { q: "q3", a: "a3" },
  { q: "q4", a: "a4" }, { q: "q5", a: "a5" }, { q: "q6", a: "a6" },
  { q: "q7", a: "a7" }, { q: "q8", a: "a8" }, { q: "q9", a: "a9" },
  { q: "q10", a: "a10" },
];

// FAQ content lives in messages JSON under separate keys for scalability
const faqs_de = [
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

const faqs_en = [
  { q: "How long does delivery take?", a: "Within Germany, we deliver in 2–4 business days. Express delivery is also available. EU-wide deliveries take 4–8 business days." },
  { q: "Can I return my order?", a: "Yes. You have a 14-day right of withdrawal from receipt of goods. Exceptions apply to certain food items and sealed hygiene products. Details in the withdrawal policy." },
  { q: "How does the subscription work?", a: "You choose a subscription package and receive monthly (or quarterly) deliveries. You can pause or cancel at any time online — no minimum contract." },
  { q: "Are the organic seals genuine?", a: "Yes. We verify all organic certificates directly with the relevant EU control bodies. The EU organic logo is only used for products meeting the requirements of the EU Organic Regulation." },
  { q: "Which payment methods do you accept?", a: "We accept credit card, debit card (via Stripe), PayPal and purchase on account (Klarna — coming soon). SEPA direct debit is available via Stripe." },
  { q: "Do you ship to other EU countries?", a: "Yes, we ship to all EU member states. Shipping costs and times vary by destination country. VAT is correctly settled via the EU OSS procedure." },
  { q: "What is the deposit system?", a: "Certain beverage containers (single-use PET, cans) are subject to a statutory deposit that is refunded upon return. We label affected products accordingly." },
  { q: "How can I unsubscribe from the newsletter?", a: "Every newsletter email contains an unsubscribe link. You can unsubscribe at any time free of charge." },
  { q: "How is my data protected?", a: "We process your data in accordance with GDPR. Details in our privacy policy. We do not pass on data to third parties without your consent." },
  { q: "How do I contact customer service?", a: "By email at [contact@domain.com] or via the contact form. We respond within 1–2 business days." },
];

export default function FAQPage() {
  const t = useTranslations("faq");
  const [open, setOpen] = useState<number | null>(null);
  // Detect locale from HTML lang attribute for client components
  const locale = typeof document !== "undefined" ? document.documentElement.lang : "de";
  const faqs = locale === "en" ? faqs_en : faqs_de;

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-serif font-semibold text-gray-900 mb-8 text-center">{t("title")}</h1>
      <div className="space-y-3">
        {faqs.map((faq, i) => (
          <div key={i} className="card overflow-hidden">
            <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left">
              <span className="font-medium text-gray-900">{faq.q}</span>
              <ChevronDownIcon className={clsx("h-5 w-5 text-gray-400 shrink-0 transition-transform", open === i && "rotate-180")} />
            </button>
            {open === i && (
              <div className="px-5 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-4">{faq.a}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
