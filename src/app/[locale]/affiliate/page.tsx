import { getTranslations } from "next-intl/server";
import { prisma } from "@/lib/db";

function isDatabaseUnavailableError(error: unknown) {
  return (
    error instanceof Error &&
    (
      error.message.includes("Can't reach database server") ||
      error.message.includes("PrismaClientInitializationError") ||
      error.message.includes("Connection refused") ||
      error.message.includes("ECONNREFUSED")
    )
  );
}

export default async function AffiliatePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "affiliate" });
  let affiliates = [];
  let databaseUnavailable = false;

  try {
    affiliates = await prisma.affiliateProduct.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
    });
  } catch (error) {
    if (!isDatabaseUnavailableError(error)) {
      throw error;
    }

    databaseUnavailable = true;
  }

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-6">
        <h1 className="text-4xl font-serif font-semibold text-gray-900">{t("title")}</h1>
        <p className="mt-3 text-gray-600 max-w-xl mx-auto">{t("subtitle")}</p>
      </div>
      {databaseUnavailable && (
        <div className="mb-8 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Lokale Vorschau ohne Datenbank: PostgreSQL ist unter <code>localhost:5432</code> nicht erreichbar.
          Starte die Datenbank und führe anschließend <code>npm run db:push</code> und <code>npm run db:seed</code> aus.
        </div>
      )}

      {/* Mandatory disclosure per German advertising labeling rules */}
      <div className="card p-4 bg-amber-50 border-amber-200 mb-8 text-sm text-amber-700">
        <strong>Hinweis:</strong> {t("disclosure")}
        {/* Disclosure required per §5a UWG and Medienanstalten guidelines. */}
      </div>

      {affiliates.length === 0 ? (
        <p className="text-center text-gray-400 py-20">{t("comingSoon")}</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {affiliates.map((a) => (
            <a key={a.id} href={a.externalUrl} target="_blank" rel="noopener noreferrer sponsored"
              className="card p-6 group hover:shadow-md transition block">
              <div className="flex justify-between items-start mb-3">
                <span className="badge-affiliate text-xs">Affiliate</span>
                <span className="text-xs text-gray-400">{a.partnerName}</span>
              </div>
              {a.imageUrl && (
                <div className="aspect-video mb-4 rounded-xl overflow-hidden bg-gray-50">
                  <img src={a.imageUrl} alt={a.name} className="w-full h-full object-cover" />
                </div>
              )}
              <h2 className="font-medium text-gray-900 group-hover:text-forest-700 transition">{a.name}</h2>
              {a.description && <p className="mt-2 text-sm text-gray-500 line-clamp-3">{a.description}</p>}
              <p className="mt-3 text-xs text-gray-400 italic">{a.disclosure}</p>
              <span className="mt-4 inline-flex text-sm font-medium text-purple-700 gap-1">{t("toPartner")}</span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
