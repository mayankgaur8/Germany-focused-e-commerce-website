import { getTranslations } from "next-intl/server";

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-serif font-semibold text-gray-900 mb-6">{t("title")}</h1>
      <div className="space-y-8 text-gray-700 leading-relaxed">
        <section>
          <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-3">{t("missionTitle")}</h2>
          <p>{t("missionText")}</p>
        </section>
        <section>
          <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-3">{t("standardsTitle")}</h2>
          <div className="grid sm:grid-cols-2 gap-4 mt-4">
            {[
              { title: t("certsTitle"), desc: t("certsDesc") },
              { title: t("chainTitle"), desc: t("chainDesc") },
              { title: t("plasticTitle"), desc: t("plasticDesc") },
              { title: t("euTitle"), desc: t("euDesc") },
            ].map((item) => (
              <div key={item.title} className="card p-5 bg-forest-50 border-forest-100">
                <h3 className="font-semibold text-forest-700 text-sm">{item.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-3">{t("complianceTitle")}</h2>
          <ul className="space-y-2 text-sm">
            <li>📦 <strong>{t("lucidLabel")}</strong> {t("lucidText")}</li>
            <li>🔁 <strong>{t("dualLabel")}</strong> {t("dualText")}</li>
            <li>🌱 <strong>{t("bioLabel")}</strong> {t("bioText")}</li>
            <li>📋 <strong>{t("vatLabel")}</strong> {t("vatText")}</li>
          </ul>
          <p className="mt-4 text-xs text-amber-700 bg-amber-50 rounded-xl p-3">
            ⚠️ {t("complianceNote")}
          </p>
        </section>
      </div>
    </div>
  );
}
