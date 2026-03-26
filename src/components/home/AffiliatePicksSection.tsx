import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { AffiliateProduct } from "@prisma/client";

interface Props {
  affiliates: AffiliateProduct[];
}

export function AffiliatePicksSection({ affiliates }: Props) {
  const t = useTranslations("home.affiliate");

  if (!affiliates.length) return null;

  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="section-title">{t("title")}</h2>
            <p className="section-subtitle">{t("subtitle")}</p>
          </div>
          <Link href="/affiliate" className="btn-ghost hidden sm:inline-flex">{t("viewAll")} →</Link>
        </div>

        {/* Affiliate disclosure — required under German advertising labeling rules */}
        <p className="mt-4 text-xs text-gray-500 italic">{t("disclosure")}</p>

        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {affiliates.map((a) => (
            <a
              key={a.id}
              href={a.externalUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="card p-5 group hover:shadow-md transition block"
            >
              <div className="flex items-start justify-between mb-3">
                <span className="badge-affiliate text-xs">{t("badge")}</span>
                <span className="text-xs text-gray-400">{a.partnerName}</span>
              </div>
              <h3 className="font-medium text-gray-900 text-sm line-clamp-2 group-hover:text-forest-700 transition">
                {a.name}
              </h3>
              {a.description && (
                <p className="mt-2 text-xs text-gray-500 line-clamp-2">{a.description}</p>
              )}
              <span className="mt-4 inline-flex items-center text-xs font-medium text-purple-700 gap-1">
                {t("toPartner")}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
