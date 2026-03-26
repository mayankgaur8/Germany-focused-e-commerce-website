import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import type { Producer } from "@prisma/client";

interface Props {
  producers: Producer[];
}

export function ProducerSpotlight({ producers }: Props) {
  const t = useTranslations("home.producers");

  if (!producers.length) return null;

  return (
    <section className="py-16 bg-forest-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="section-title">{t("title")}</h2>
          <p className="section-subtitle mx-auto">{t("subtitle")}</p>
        </div>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {producers.map((producer) => (
            <Link
              key={producer.id}
              href={`/producers#${producer.slug}`}
              className="card p-6 text-center group hover:shadow-md transition"
            >
              <div className="mx-auto h-16 w-16 rounded-full bg-forest-100 flex items-center justify-center mb-4 overflow-hidden">
                {producer.logoUrl ? (
                  <Image src={producer.logoUrl} alt={producer.name} width={64} height={64} className="object-cover" />
                ) : (
                  <span className="text-2xl">🌾</span>
                )}
              </div>
              <h3 className="font-serif font-semibold text-gray-900 group-hover:text-forest-700 transition">
                {producer.name}
              </h3>
              {producer.region && (
                <p className="mt-1 text-xs text-gray-500">{producer.region}, {producer.country}</p>
              )}
              {producer.certifications.length > 0 && (
                <div className="mt-3 flex flex-wrap justify-center gap-1">
                  {producer.certifications.slice(0, 2).map((cert) => (
                    <span key={cert} className="badge-eco text-[10px]">{cert}</span>
                  ))}
                </div>
              )}
            </Link>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/producers" className="btn-secondary">{t("viewAll")}</Link>
        </div>
      </div>
    </section>
  );
}
