import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function SubscriptionBanner() {
  const t = useTranslations("home.subscription");

  const boxes = [
    { key: "clean", emoji: "🧹" },
    { key: "pantry", emoji: "🥫" },
    { key: "care", emoji: "🧴" },
    { key: "gift", emoji: "🎁" },
  ] as const;

  return (
    <section className="py-16 bg-gradient-to-r from-forest-700 to-forest-600 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-medium mb-4">
              🔄 {t("badge")}
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold">{t("title")}</h2>
            <p className="mt-4 text-forest-100 text-lg leading-relaxed">{t("description")}</p>
            <ul className="mt-6 space-y-2 text-sm text-forest-100">
              <li>✓ {t("benefit1")}</li>
              <li>✓ {t("benefit2")}</li>
              <li>✓ {t("benefit3")}</li>
            </ul>
            <Link href="/subscriptions" className="mt-8 inline-flex btn-primary bg-white text-forest-700 hover:bg-forest-50">
              {t("cta")}
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {boxes.map((box) => (
              <div key={box.key} className="rounded-2xl bg-white/10 backdrop-blur p-4 text-center">
                <div className="text-3xl mb-2">{box.emoji}</div>
                <p className="font-semibold text-sm">{t(`${box.key}.title`)}</p>
                <p className="text-xs text-forest-200 mt-1">{t(`${box.key}.price`)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
