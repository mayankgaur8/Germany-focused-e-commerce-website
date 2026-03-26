import { prisma } from "@/lib/db";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Admin Dashboard" };

export default async function AdminDashboard() {
  const [totalOrders, totalProducts, totalUsers, pendingOrders, recentOrders] = await Promise.all([
    prisma.order.count(),
    prisma.product.count({ where: { isActive: true } }),
    prisma.user.count({ where: { role: "CUSTOMER" } }),
    prisma.order.count({ where: { status: "PENDING" } }),
    prisma.order.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { items: true },
    }),
  ]);

  const stats = [
    { label: "Bestellungen gesamt", value: totalOrders, color: "bg-blue-50 text-blue-700" },
    { label: "Aktive Produkte", value: totalProducts, color: "bg-forest-50 text-forest-700" },
    { label: "Kunden", value: totalUsers, color: "bg-purple-50 text-purple-700" },
    { label: "Offene Bestellungen", value: pendingOrders, color: "bg-amber-50 text-amber-700" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-serif font-semibold text-gray-900 mb-6">Dashboard</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <div key={s.label} className={`rounded-2xl p-5 ${s.color}`}>
            <p className="text-sm font-medium opacity-80">{s.label}</p>
            <p className="text-3xl font-bold mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="card p-6">
        <h2 className="font-semibold text-gray-900 mb-4">Letzte Bestellungen</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-gray-500 border-b border-gray-100">
                <th className="pb-3 pr-4">Bestellnr.</th>
                <th className="pb-3 pr-4">Datum</th>
                <th className="pb-3 pr-4">Artikel</th>
                <th className="pb-3 pr-4">Betrag</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {recentOrders.map((o) => (
                <tr key={o.id} className="hover:bg-gray-50">
                  <td className="py-3 pr-4 font-mono text-xs">{o.orderNumber.slice(0, 12)}…</td>
                  <td className="py-3 pr-4">{new Date(o.createdAt).toLocaleDateString("de-DE")}</td>
                  <td className="py-3 pr-4">{o.items.length}</td>
                  <td className="py-3 pr-4 font-medium">
                    {Number(o.totalGross).toLocaleString("de-DE", { style: "currency", currency: "EUR" })}
                  </td>
                  <td className="py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs ${
                      o.status === "DELIVERED" ? "bg-forest-100 text-forest-700" :
                      o.status === "PENDING" ? "bg-amber-100 text-amber-700" :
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
