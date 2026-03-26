import { prisma } from "@/lib/db";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Produzenten & Hersteller",
  description: "Unsere verifizierten deutschen und europäischen Produzenten.",
};

export default async function ProducersPage() {
  const producers = await prisma.producer.findMany({
    where: { isActive: true },
    orderBy: { name: "asc" },
    include: { products: { where: { isActive: true }, take: 3, include: { images: { where: { isPrimary: true }, take: 1 } } } },
  });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-serif font-semibold text-gray-900">Unsere Produzenten</h1>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          Wir arbeiten direkt mit verifizierten Erzeugern aus Deutschland und der EU zusammen.
          Transparenz und Qualität sind unser Versprechen.
        </p>
      </div>

      {producers.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          <p className="text-4xl mb-4">🌾</p>
          <p>Produzenten werden bald hinzugefügt.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-8">
          {producers.map((p) => (
            <div key={p.id} id={p.slug} className="card p-8">
              <div className="flex items-start gap-5">
                <div className="h-16 w-16 rounded-full bg-forest-100 shrink-0 overflow-hidden flex items-center justify-center">
                  {p.logoUrl
                    ? <Image src={p.logoUrl} alt={p.name} width={64} height={64} className="object-cover" />
                    : <span className="text-2xl">🌾</span>
                  }
                </div>
                <div className="flex-1">
                  <h2 className="font-serif text-xl font-semibold text-gray-900">{p.name}</h2>
                  {p.region && <p className="text-sm text-gray-500">{p.region}, {p.country}</p>}
                  {p.certifications.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {p.certifications.map((c) => (
                        <span key={c} className="badge-eco text-xs">{c}</span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              {p.story && <p className="mt-4 text-sm text-gray-600 leading-relaxed">{p.story}</p>}
              {p.websiteUrl && (
                <a href={p.websiteUrl} target="_blank" rel="noopener noreferrer"
                  className="mt-4 inline-flex text-xs text-forest-700 hover:underline">
                  Website besuchen →
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
