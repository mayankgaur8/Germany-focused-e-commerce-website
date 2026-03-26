import { prisma } from "@/lib/db";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Bestellungen" };

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    take: 100,
    include: { items: true, payments: true },
  });

  return (
    <div>
      <h1 className="text-2xl font-serif font-semibold text-gray-900 mb-6">Bestellungen</h1>
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr className="text-left text-xs text-gray-500">
                <th className="px-4 py-3">Bestellnr.</th>
                <th className="px-4 py-3">Datum</th>
                <th className="px-4 py-3">Land</th>
                <th className="px-4 py-3">OSS</th>
                <th className="px-4 py-3">Betrag</th>
                <th className="px-4 py-3">Zahlung</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.map((o) => (
                <tr key={o.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-mono text-xs">{o.orderNumber.slice(0, 16)}…</td>
                  <td className="px-4 py-3">{new Date(o.createdAt).toLocaleDateString("de-DE")}</td>
                  <td className="px-4 py-3">{o.destinationCountry}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs ${o.isOssSale ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-500"}`}>
                      {o.isOssSale ? "OSS" : "DE"}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium">
                    {Number(o.totalGross).toLocaleString("de-DE", { style: "currency", currency: "EUR" })}
                  </td>
                  <td className="px-4 py-3">
                    {o.payments[0]?.provider ?? "—"}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs ${
                      o.status === "DELIVERED" ? "bg-forest-100 text-forest-700" :
                      o.status === "PENDING" ? "bg-amber-100 text-amber-700" :
                      o.status === "CANCELLED" ? "bg-red-100 text-red-700" :
                      "bg-gray-100 text-gray-600"
                    }`}>{o.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
