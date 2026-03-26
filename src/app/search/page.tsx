import { prisma } from "@/lib/db";
import { ProductCard } from "@/components/shop/ProductCard";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Suche" };

interface Props { searchParams: Promise<{ q?: string }>; }

export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams;

  const products = q
    ? await prisma.product.findMany({
        where: {
          isActive: true,
          OR: [
            { name: { contains: q, mode: "insensitive" } },
            { shortDesc: { contains: q, mode: "insensitive" } },
            { description: { contains: q, mode: "insensitive" } },
          ],
        },
        take: 24,
        include: { images: { where: { isPrimary: true }, take: 1 }, category: true },
      })
    : [];

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-serif font-semibold text-gray-900 mb-2">
        {q ? `Suchergebnisse für "${q}"` : "Suche"}
      </h1>
      {q && <p className="text-gray-500 text-sm mb-8">{products.length} Ergebnisse</p>}
      {!q ? (
        <p className="text-gray-400 text-center py-20">Gib einen Suchbegriff ein.</p>
      ) : products.length === 0 ? (
        <p className="text-gray-400 text-center py-20">Keine Produkte gefunden für „{q}".</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
