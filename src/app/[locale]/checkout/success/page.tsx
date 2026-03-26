import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "success" });
  return { title: t("title") };
}

interface Props { params: Promise<{ locale: string }>; searchParams: Promise<{ order?: string }>; }

export default async function SuccessPage({ params, searchParams }: Props) {
  const [{ locale }, { order }] = await Promise.all([params, searchParams]);
  const t = await getTranslations({ locale, namespace: "success" });

  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center">
      <div className="text-6xl mb-6">🎉</div>
      <h1 className="text-3xl font-serif font-semibold text-gray-900">{t("title")}</h1>
      {order && (
        <p className="mt-3 text-gray-500 text-sm">
          {t("orderNumber")} <span className="font-mono font-semibold text-gray-900">{order}</span>
        </p>
      )}
      <div className="mt-6 card p-6 text-left text-sm text-gray-600 space-y-2">
        <p>✅ {t("info1")}</p>
        <p>📦 {t("info2")}</p>
        <p>🔄 {t("info3")}{" "}
          <Link href="/legal/withdrawal" className="underline text-forest-600">{t("withdrawalLink")}</Link>.
        </p>
      </div>
      <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
        <Link href="/account/orders" className="btn-secondary">{t("viewOrders")}</Link>
        <Link href="/shop" className="btn-primary">{t("continueShopping")}</Link>
      </div>
    </div>
  );
}
