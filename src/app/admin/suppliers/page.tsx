import { prisma } from "@/lib/db";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Lieferanten" };

export default async function AdminSuppliersPage() {
  const suppliers = await prisma.supplier.findMany({ orderBy: { name: "asc" } });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-serif font-semibold text-gray-900">Lieferanten</h1>
        <Link href="/admin/suppliers/new" className="btn-primary">+ Neuer Lieferant</Link>
      </div>
      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr className="text-left text-xs text-gray-500">
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Land</th>
              <th className="px-4 py-3">EU-Basis</th>
              <th className="px-4 py-3">Dropshipping</th>
              <th className="px-4 py-3">Verantw. Wirtsch.beteiligter</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {suppliers.map((s) => (
              <tr key={s.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">{s.name}</td>
                <td className="px-4 py-3">{s.country}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs ${s.isEuBased ? "bg-forest-100 text-forest-700" : "bg-amber-100 text-amber-700"}`}>
                    {s.isEuBased ? "EU ✓" : "Nicht-EU"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs ${s.dropshippingEnabled ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-500"}`}>
                    {s.dropshippingEnabled ? "Ja" : "Nein"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs ${s.responsibleEconomicOperator ? "bg-forest-100 text-forest-700" : "bg-red-100 text-red-700"}`}>
                    {s.responsibleEconomicOperator ? "Bestätigt" : "Ausstehend"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs text-amber-700 bg-amber-50 rounded-xl p-3">
        ⚠️ EU-Produktsicherheitsverordnung: Für jedes Produkt muss ein in der EU ansässiger
        verantwortlicher Wirtschaftsbeteiligter benannt sein. Rechtliche Prüfung erforderlich.
      </p>
    </div>
  );
}
