import { prisma } from "@/lib/db";
import { ProductCard } from "@/components/shop/ProductCard";
import { CategoryFilter } from "@/components/shop/CategoryFilter";
import type { Metadata } from "next";

function isDatabaseUnavailableError(error: unknown) {
  return (
    error instanceof Error &&
    (
      error.message.includes("Can't reach database server") ||
      error.message.includes("PrismaClientInitializationError") ||
      error.message.includes("Connection refused") ||
      error.message.includes("ECONNREFUSED")
    )
  );
}

export const metadata: Metadata = {
  title: "Shop",
  description: "Alle nachhaltigen Produkte — Bio-Lebensmittel, ökologische Haushaltsprodukte und mehr.",
};

interface PageProps {
  searchParams: Promise<{ category?: string; type?: string; search?: string; page?: string }>;
}

export default async function ShopPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const page = Number(params.page ?? 1);
  const take = 24;
  const skip = (page - 1) * take;

  const where = {
    isActive: true,
    ...(params.category ? { category: { slug: params.category } } : {}),
    ...(params.type ? { productType: params.type as never } : {}),
    ...(params.search
      ? {
          OR: [
            { name: { contains: params.search, mode: "insensitive" as const } },
            { shortDesc: { contains: params.search, mode: "insensitive" as const } },
          ],
        }
      : {}),
  };

  let products = [];
  let total = 0;
  let categories = [];
  let databaseUnavailable = false;

  try {
    [products, total, categories] = await Promise.all([
      prisma.product.findMany({
        where,
        take,
        skip,
        include: { images: { where: { isPrimary: true }, take: 1 }, category: true },
        orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
      }),
      prisma.product.count({ where }),
      prisma.category.findMany({ where: { isActive: true, parentId: null }, orderBy: { sortOrder: "asc" } }),
    ]);
  } catch (error) {
    if (!isDatabaseUnavailableError(error)) {
      throw error;
    }

    databaseUnavailable = true;
  }

  const totalPages = Math.ceil(total / take);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-serif font-semibold text-gray-900">Shop</h1>
          <p className="mt-1 text-gray-500 text-sm">{total} Produkte</p>
        </div>
      </div>
      {databaseUnavailable && (
        <div className="mb-8 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Lokale Vorschau ohne Datenbank: PostgreSQL ist unter <code>localhost:5432</code> nicht erreichbar.
          Starte die Datenbank und führe anschließend <code>npm run db:push</code> und <code>npm run db:seed</code> aus.
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <aside className="lg:w-56 shrink-0">
          <CategoryFilter categories={categories} selected={params.category} />
        </aside>

        {/* Grid */}
        <div className="flex-1">
          {products.length === 0 ? (
            <div className="text-center py-20 text-gray-500">
              <p className="text-4xl mb-4">🌿</p>
              <p>Keine Produkte gefunden.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-10 flex justify-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <a
                  key={p}
                  href={`/shop?${new URLSearchParams({ ...params, page: String(p) })}`}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                    p === page
                      ? "bg-forest-600 text-white"
                      : "bg-white border border-gray-200 text-gray-700 hover:bg-forest-50"
                  }`}
                >
                  {p}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
