import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function SearchPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "nav" });
  return (
    <main className="container py-16 text-center">
      <h1 className="text-3xl font-serif font-semibold mb-4">{t("search")}</h1>
      <p className="text-gray-500">Search coming soon.</p>
    </main>
  );
}
