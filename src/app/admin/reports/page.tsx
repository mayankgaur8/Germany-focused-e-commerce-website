import { prisma } from "@/lib/db";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Berichte & Exporte" };

export default async function AdminReportsPage() {
  const [orderCount, totalRevenue, ossOrders, subscriberCount] = await Promise.all([
    prisma.order.count(),
    prisma.order.aggregate({ _sum: { totalGross: true } }),
    prisma.order.count({ where: { isOssSale: true } }),
    prisma.emailSubscriber.count({ where: { status: "CONFIRMED" } }),
  ]);

  return (
    <div>
      <h1 className="text-2xl font-serif font-semibold text-gray-900 mb-6">Berichte & Exporte</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Bestellungen", value: orderCount },
          { label: "Gesamtumsatz (brutto)", value: Number(totalRevenue._sum.totalGross ?? 0).toLocaleString("de-DE", { style: "currency", currency: "EUR" }) },
          { label: "OSS-Bestellungen (EU)", value: ossOrders },
          { label: "Newsletter-Abonnenten", value: subscriberCount },
        ].map((s) => (
          <div key={s.label} className="card p-5">
            <p className="text-xs text-gray-500">{s.label}</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card p-6">
          <h2 className="font-semibold text-gray-900 mb-4">MwSt. & OSS Export</h2>
          <p className="text-sm text-gray-500 mb-4">
            Exportiert Bestelldaten für die OSS-Voranmeldung und die deutsche MwSt.-Abrechnung.
          </p>
          <p className="text-xs text-amber-700 bg-amber-50 rounded-xl p-3 mb-4">
            ⚠️ Steuerliche Auswertungen müssen mit einem Steuerberater abgestimmt werden.
            Dieser Export ist eine technische Grundlage, kein offizieller Steuernachweis.
          </p>
          <a href="/api/admin/export/orders-vat" className="btn-secondary text-sm">
            CSV herunterladen
          </a>
        </div>
        <div className="card p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Newsletter-Abonnenten Export</h2>
          <p className="text-sm text-gray-500 mb-4">
            Export der bestätigten Abonnenten (Double Opt-In) inkl. Einwilligungsdatum.
          </p>
          <p className="text-xs text-amber-700 bg-amber-50 rounded-xl p-3 mb-4">
            ⚠️ DSGVO: Abonnentendaten dürfen nur für den vereinbarten Zweck genutzt werden.
          </p>
          <a href="/api/admin/export/subscribers" className="btn-secondary text-sm">
            CSV herunterladen
          </a>
        </div>
      </div>
    </div>
  );
}
