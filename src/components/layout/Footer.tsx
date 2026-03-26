import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SparklesIcon } from "@heroicons/react/24/outline";

export function Footer() {
  const t = useTranslations("footer");

  const shopLinks = [
    { labelKey: "sustainableHome", href: "/shop/sustainable-home" },
    { labelKey: "personalCare", href: "/shop/personal-care" },
    { labelKey: "foodBeverages", href: "/shop/food-beverages" },
    { labelKey: "giftBoxes", href: "/shop/gift-boxes" },
    { labelKey: "subscriptions", href: "/subscriptions" },
    { labelKey: "affiliateDeals", href: "/affiliate" },
  ] as const;

  const companyLinks = [
    { labelKey: "about", href: "/about" },
    { labelKey: "producers", href: "/producers" },
    { labelKey: "blogGuides", href: "/blog" },
    { labelKey: "faq", href: "/faq" },
    { labelKey: "contact", href: "/contact" },
  ] as const;

  const legalLinks = [
    { labelKey: "impressum", href: "/legal/impressum" },
    { labelKey: "privacy", href: "/legal/privacy" },
    { labelKey: "terms", href: "/legal/terms" },
    { labelKey: "withdrawal", href: "/legal/withdrawal" },
    { labelKey: "shippingReturns", href: "/legal/shipping-returns" },
  ] as const;

  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Link href="/" className="flex items-center gap-2 font-serif text-xl font-semibold text-white">
              <SparklesIcon className="h-6 w-6 text-forest-400" />
              Grüne Markt
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">{t("tagline")}</p>
            <p className="mt-4 text-xs text-gray-500">{t("lucidNote")}</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">{t("shop")}</h3>
            <ul className="mt-4 space-y-2">
              {shopLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href as never} className="text-sm hover:text-white transition">
                    {t(l.labelKey as never)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">{t("company")}</h3>
            <ul className="mt-4 space-y-2">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href as never} className="text-sm hover:text-white transition">
                    {t(l.labelKey as never)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">{t("legal")}</h3>
            <ul className="mt-4 space-y-2">
              {legalLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href as never} className="text-sm hover:text-white transition">
                    {t(l.labelKey as never)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-gray-500">
            <p>© {new Date().getFullYear()} Grüne Markt GmbH. {t("allRightsReserved")}</p>
            <div className="flex flex-wrap gap-4">
              <span>🔒 {t("sslSecured")}</span>
              <span>📦 {t("packagingRegistered")}</span>
              <span>✅ {t("returnPolicy")}</span>
              <span>🇪🇺 {t("euShipping")}</span>
            </div>
          </div>
          <p className="mt-4 text-xs text-gray-600">{t("vatNote")}</p>
        </div>
      </div>
    </footer>
  );
}
