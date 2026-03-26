import { prisma } from "@/lib/db";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Affiliates verwalten" };

export default async function AdminAffiliatesPage() {
  const affiliates = await prisma.affiliateProduct.findMany({
    orderBy: { sortOrder: "asc" },
    include: { _count: { select: { clicks: true } } },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-serif font-semibold text-gray-900">Affiliates</h1>
        <Link href="/admin/affiliates/new" className="btn-primary">+ Neues Affiliate</Link>
      </div>
      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr className="text-left text-xs text-gray-500">
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Partner</th>
              <th className="px-4 py-3">Provision</th>
              <th className="px-4 py-3">Klicks</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {affiliates.map((a) => (
              <tr key={a.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">{a.name}</td>
                <td className="px-4 py-3 text-gray-500">{a.partnerName}</td>
                <td className="px-4 py-3">
                  {a.commissionRate ? `${(Number(a.commissionRate) * 100).toFixed(1)}%` : "—"}
                </td>
                <td className="px-4 py-3">{a._count.clicks}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs ${a.isActive ? "bg-forest-100 text-forest-700" : "bg-gray-100 text-gray-500"}`}>
                    {a.isActive ? "Aktiv" : "Inaktiv"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
