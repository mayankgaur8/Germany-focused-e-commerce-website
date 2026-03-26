import { useTranslations } from "next-intl";
import { ProductCard } from "@/components/shop/ProductCard";
import { Link } from "@/i18n/navigation";
import type { Product, ProductImage, Category } from "@prisma/client";

type ProductWithImages = Product & {
  images: Pick<ProductImage, "url" | "altText" | "isPrimary">[];
  category: Pick<Category, "name" | "slug"> | null;
};

interface Props {
  products: ProductWithImages[];
}

export function FeaturedProducts({ products }: Props) {
  const t = useTranslations("home.featured");

  if (!products.length) return null;

  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="section-title">{t("title")}</h2>
            <p className="section-subtitle">{t("subtitle")}</p>
          </div>
          <Link href="/shop" className="btn-ghost hidden sm:inline-flex">
            {t("viewAll")} →
          </Link>
        </div>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        <div className="mt-6 text-center sm:hidden">
          <Link href="/shop" className="btn-secondary">{t("allProducts")}</Link>
        </div>
      </div>
    </section>
  );
}
