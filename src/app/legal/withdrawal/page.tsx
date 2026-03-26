import type { Metadata } from "next";

export const metadata: Metadata = { title: "Widerrufsrecht" };

export default function WithdrawalPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-serif font-semibold text-gray-900 mb-8">Widerrufsrecht</h1>
      {/*
        LEGAL NOTE: The Widerrufsbelehrung is a statutory notice required under
        BGB §312d and EGBGB Art. 246a (Anlage 1). It must be in the exact statutory
        format. Any deviation can invalidate the notice and extend the withdrawal period.
        This page MUST be completed by a qualified German lawyer using the statutory
        model instructions (Muster-Widerrufsbelehrung).
        Reference: https://www.bmjv.de/DE/themen/kaufen_reisen_wohnen/widerruf/widerruf_node.html
      */}
      <div className="card p-6 bg-amber-50 border-amber-200 mb-8">
        <p className="font-semibold text-amber-800">⚠️ Rechtshinweis</p>
        <p className="mt-2 text-amber-700 text-sm">
          Die Widerrufsbelehrung muss dem gesetzlichen Muster (EGBGB Art. 246a Anlage 1)
          entsprechen und von einem deutschen Rechtsanwalt erstellt werden. Ein falsches
          Muster verlängert die Widerrufsfrist auf 12 Monate.
        </p>
      </div>
      <div className="space-y-6 text-sm text-gray-700 leading-relaxed">
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">Widerrufsbelehrung</h2>
          <p className="font-medium">Widerrufsrecht</p>
          <p className="mt-2">
            Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag
            zu widerrufen. Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag, an dem Sie oder
            ein von Ihnen benannter Dritter, der nicht der Beförderer ist, die Waren in Besitz
            genommen haben bzw. hat.
          </p>
          <p className="mt-3">
            Um Ihr Widerrufsrecht auszuüben, müssen Sie uns — [Unternehmensangaben einfügen] —
            mittels einer eindeutigen Erklärung (z.B. ein mit der Post versandter Brief oder
            E-Mail) über Ihren Entschluss, diesen Vertrag zu widerrufen, informieren.
          </p>
          <p className="mt-3 font-medium">Folgen des Widerrufs</p>
          <p className="mt-2">
            [Vollständiger Text der Folgen gemäß Muster-Widerrufsbelehrung — von Rechtsanwalt einfügen]
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">Muster-Widerrufsformular</h2>
          <div className="border border-gray-200 rounded-xl p-4 text-xs font-mono leading-relaxed text-gray-600">
            <p>An: [Unternehmensname, Adresse, E-Mail]</p>
            <p className="mt-2">Hiermit widerrufe(n) ich/wir (*) den von mir/uns (*) abgeschlossenen Vertrag
            über den Kauf der folgenden Waren (*):</p>
            <p className="mt-2">Bestellt am (*) / erhalten am (*):</p>
            <p>Name des/der Verbraucher(s):</p>
            <p>Anschrift des/der Verbraucher(s):</p>
            <p>Unterschrift (nur bei Mitteilung auf Papier):</p>
            <p>Datum:</p>
            <p className="mt-2 text-gray-400">(*) Unzutreffendes streichen.</p>
          </div>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">Ausnahmen vom Widerrufsrecht</h2>
          <p>
            Das Widerrufsrecht besteht nicht bei: [Auflistung der gesetzlichen Ausnahmen,
            z.B. schnell verderbliche Waren, versiegelte Hygieneartikel, etc.
            — von Rechtsanwalt ausfüllen, nur soweit tatsächlich zutreffend]
          </p>
        </section>
      </div>
    </div>
  );
}
