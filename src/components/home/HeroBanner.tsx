import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function HeroBanner() {
  const t = useTranslations("home.hero");

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-forest-50 via-cream to-sand-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="badge-eco text-xs mb-4 inline-flex">🌿 {t("badge")}</span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-semibold text-gray-900 leading-tight text-balance">
              {t("title")}<br />
              <span className="text-forest-600">{t("titleHighlight")}</span>
            </h1>
            <p className="mt-6 text-lg text-gray-600 leading-relaxed max-w-xl">{t("description")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/shop" className="btn-primary text-base px-8 py-3.5">{t("cta")}</Link>
              <Link href="/producers" className="btn-secondary text-base px-8 py-3.5">{t("ctaProducers")}</Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-gray-600">
              <span className="flex items-center gap-1.5">✅ {t("trust1")}</span>
              <span className="flex items-center gap-1.5">🚚 {t("trust2")}</span>
              <span className="flex items-center gap-1.5">🔒 {t("trust3")}</span>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <div className="aspect-square max-w-lg mx-auto rounded-4xl bg-forest-100 overflow-hidden flex items-center justify-center">
              <div className="text-8xl">🌿</div>
            </div>
            <div className="absolute -left-4 top-1/4 card px-4 py-3 shadow-md">
              <p className="text-xs text-gray-500">{t("floatProducers")}</p>
              <p className="font-semibold text-forest-700 text-sm">{t("floatProducersCount")}</p>
            </div>
            <div className="absolute -right-4 bottom-1/4 card px-4 py-3 shadow-md">
              <p className="text-xs text-gray-500">{t("floatCertified")}</p>
              <p className="font-semibold text-forest-700 text-sm">{t("floatCertifiedSub")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
