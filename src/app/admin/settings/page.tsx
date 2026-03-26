import { prisma } from "@/lib/db";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Einstellungen" };

export default async function AdminSettingsPage() {
  const settings = await prisma.complianceSetting.findMany({ orderBy: { key: "asc" } });

  return (
    <div>
      <h1 className="text-2xl font-serif font-semibold text-gray-900 mb-6">Einstellungen & Compliance</h1>

      <div className="card p-6 mb-6 bg-amber-50 border-amber-200">
        <p className="font-semibold text-amber-800">⚠️ Compliance-Einstellungen</p>
        <p className="mt-2 text-sm text-amber-700">
          Diese Einstellungen (LUCID-Nr., OSS-Nr., USt.-IdNr.) müssen vor dem Livegang
          von einem Steuerberater und den zuständigen Behörden bestätigt sein.
        </p>
      </div>

      <div className="card overflow-hidden mb-6">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
          <h2 className="font-semibold text-gray-900">Compliance-Felder</h2>
        </div>
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr className="text-left text-xs text-gray-500">
              <th className="px-4 py-3">Schlüssel</th>
              <th className="px-4 py-3">Wert</th>
              <th className="px-4 py-3">Hinweis</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {settings.length === 0 ? (
              <tr><td colSpan={3} className="px-4 py-6 text-center text-gray-400">Keine Einstellungen konfiguriert.</td></tr>
            ) : settings.map((s) => (
              <tr key={s.id}>
                <td className="px-4 py-3 font-mono text-xs">{s.key}</td>
                <td className="px-4 py-3">{s.value}</td>
                <td className="px-4 py-3 text-gray-400 text-xs">{s.notes ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {[
          { key: "lucid_registration_number", label: "LUCID Registrierungsnummer", hint: "verpackungsregister.org" },
          { key: "oss_registration_number", label: "OSS Registrierungsnummer", hint: "bzst.de" },
          { key: "vat_number", label: "USt.-IdNr.", hint: "§27a UStG" },
          { key: "dual_system_provider", label: "Duales System Anbieter", hint: "z.B. Der Grüne Punkt" },
        ].map((item) => (
          <div key={item.key} className="card p-4">
            <p className="font-medium text-sm text-gray-900">{item.label}</p>
            <p className="text-xs text-gray-400 mt-0.5">{item.hint}</p>
            <p className="text-xs text-gray-500 mt-2">
              Schlüssel: <code className="font-mono bg-gray-100 px-1 rounded">{item.key}</code>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
