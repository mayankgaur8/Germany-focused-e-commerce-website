import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function ShopByPurpose() {
  const t = useTranslations("home.purposes");

  const purposes = [
    { key: "home", emoji: "🏠", href: "/shop/sustainable-home", color: "bg-forest-50 hover:bg-forest-100" },
    { key: "pantry", emoji: "🥗", href: "/shop/food-beverages", color: "bg-sand-50 hover:bg-sand-100" },
    { key: "gifts", emoji: "🎁", href: "/shop/gift-boxes", color: "bg-purple-50 hover:bg-purple-100" },
    { key: "eu", emoji: "🌍", href: "/shop?filter=eu", color: "bg-blue-50 hover:bg-blue-100" },
  ] as const;

  return (
    <section className="py-16 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <h2 className="section-title">{t("title")}</h2>
        <p className="section-subtitle mx-auto text-center">{t("subtitle")}</p>
      </div>
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {purposes.map((p) => (
          <Link key={p.key} href={p.href as never}
            className={`relative rounded-2xl p-6 transition group cursor-pointer ${p.color}`}>
            <span className="absolute top-4 right-4 badge-eco text-xs">{t(`${p.key}.badge`)}</span>
            <div className="text-4xl mb-4">{p.emoji}</div>
            <h3 className="font-serif font-semibold text-lg text-gray-900 group-hover:text-forest-700 transition">
              {t(`${p.key}.title`)}
            </h3>
            <p className="mt-2 text-sm text-gray-600">{t(`${p.key}.description`)}</p>
            <span className="mt-4 inline-flex items-center text-sm font-medium text-forest-700 group-hover:gap-2 transition-all">
              {t(`${p.key}.cta`)} →
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
