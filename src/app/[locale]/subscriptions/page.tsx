import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

const planIds = ["clean", "pantry", "care", "gift"] as const;
const planEmojis: Record<string, string> = {
  clean: "🧹",
  pantry: "🥫",
  care: "🧴",
  gift: "🎁",
};

export default async function SubscriptionsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "subscriptions" });

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-serif font-semibold text-gray-900">{t("title")}</h1>
        <p className="mt-4 text-gray-600 max-w-xl mx-auto text-lg">{t("subtitle")}</p>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {planIds.map((id) => (
          <div key={id} className="card p-8">
            <div className="text-4xl mb-4">{planEmojis[id]}</div>
            <h2 className="font-serif text-2xl font-semibold text-gray-900">{t(`plans.${id}.name`)}</h2>
            <p className="text-forest-600 font-semibold mt-1">{t(`plans.${id}.price`)}</p>
            <p className="mt-3 text-gray-600 text-sm leading-relaxed">{t(`plans.${id}.desc`)}</p>
            <ul className="mt-4 space-y-1">
              {(["f1", "f2", "f3"] as const).map((fKey) => (
                <li key={fKey} className="text-sm text-gray-600 flex items-center gap-2">
                  <span className="text-forest-500">✓</span> {t(`plans.${id}.${fKey}`)}
                </li>
              ))}
            </ul>
            <Link href={`/shop?filter=subscription&type=${id}`} className="btn-primary mt-6 w-full justify-center">
              {t("startSubscription")}
            </Link>
          </div>
        ))}
      </div>
      <div className="mt-10 card p-6 bg-forest-50 border-forest-100 text-center">
        <p className="text-sm text-forest-700 font-medium">{t("noCancellation")}</p>
      </div>
    </div>
  );
}
