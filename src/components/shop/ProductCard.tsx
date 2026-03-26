"use client";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { ShoppingCartIcon } from "@heroicons/react/24/outline";
import { useCartStore } from "@/store/cart";
import { useTranslations } from "next-intl";
import type { Product, ProductImage, Category } from "@prisma/client";

type Props = {
  product: Product & {
    images: Pick<ProductImage, "url" | "altText" | "isPrimary">[];
    category: Pick<Category, "name" | "slug"> | null;
  };
};

export function ProductCard({ product }: Props) {
  const t = useTranslations("common");
  const addItem = useCartStore((s) => s.addItem);
  const primaryImage = product.images.find((i) => i.isPrimary) ?? product.images[0];

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (product.productType === "AFFILIATE") return; // affiliates go to external URL
    addItem({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      imageUrl: primaryImage?.url,
      priceGross: Number(product.priceGross),
      vatRate: 0.19, // default — product-specific rate resolved on server
      productType: product.productType,
      sku: product.sku ?? undefined,
    });
  };

  const price = Number(product.priceGross);
  const compareAt = product.compareAtPrice ? Number(product.compareAtPrice) : null;
  const discount = compareAt ? Math.round((1 - price / compareAt) * 100) : null;

  return (
    <Link href={`/shop/product/${product.slug}`} className="card group block">
      {/* Image */}
      <div className="relative aspect-square bg-gray-50 overflow-hidden">
        {primaryImage ? (
          <Image
            src={primaryImage.url}
            alt={primaryImage.altText ?? product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-5xl">🌿</div>
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isBestSeller && (
            <span className="badge-eco text-xs">{t("bestseller")}</span>
          )}
          {product.productType === "AFFILIATE" && (
            <span className="badge-affiliate text-xs">{t("partner")}</span>
          )}
          {product.isFood && (
            <span className="badge-food text-xs">{t("food")}</span>
          )}
          {discount && (
            <span className="inline-flex items-center rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-700">
              -{discount}%
            </span>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        {product.category && (
          <p className="text-xs text-gray-500 mb-1">{product.category.name}</p>
        )}
        <h3 className="font-medium text-gray-900 text-sm leading-tight line-clamp-2 group-hover:text-forest-700 transition">
          {product.name}
        </h3>

        {product.sustainableClaims.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {product.sustainableClaims.slice(0, 2).map((claim) => (
              <span key={claim} className="text-[10px] text-forest-600 bg-forest-50 rounded-full px-2 py-0.5">
                {claim}
              </span>
            ))}
          </div>
        )}

        <div className="mt-3 flex items-center justify-between">
          <div>
            <span className="font-semibold text-gray-900">
              {price.toLocaleString("de-DE", { style: "currency", currency: "EUR" })}
            </span>
            {compareAt && (
              <span className="ml-2 text-xs text-gray-400 line-through">
                {compareAt.toLocaleString("de-DE", { style: "currency", currency: "EUR" })}
              </span>
            )}
          </div>
          {product.productType !== "AFFILIATE" && (
            <button
              onClick={handleAddToCart}
              className="p-2 rounded-full bg-forest-600 text-white hover:bg-forest-700 transition"
              aria-label={t("addToCart")}
            >
              <ShoppingCartIcon className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </Link>
  );
}
