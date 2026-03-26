"use client";
import { useState } from "react";
import { useCartStore } from "@/store/cart";
import { ShoppingCartIcon, ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import type { Product, ProductVariant, Category, TaxClass } from "@prisma/client";

type Props = {
  product: Product & {
    variants: ProductVariant[];
    category: Category | null;
    taxClass: TaxClass | null;
  };
};

export function ProductInfo({ product }: Props) {
  const t = useTranslations("product");
  const addItem = useCartStore((s) => s.addItem);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    product.variants[0] ?? null
  );
  const [qty, setQty] = useState(1);

  const price = selectedVariant
    ? Number(selectedVariant.priceGross)
    : Number(product.priceGross);
  const compareAt = product.compareAtPrice ? Number(product.compareAtPrice) : null;
  const vatRate = Number(product.taxClass?.rate ?? 0.19);

  function handleAddToCart() {
    addItem({
      productId: product.id,
      variantId: selectedVariant?.id,
      name: product.name + (selectedVariant ? ` — ${selectedVariant.name}` : ""),
      slug: product.slug,
      priceGross: price,
      vatRate,
      quantity: qty,
      productType: product.productType,
      sku: selectedVariant?.sku ?? product.sku ?? undefined,
    });
  }

  return (
    <div className="flex flex-col gap-6">
      {product.category && (
        <Link href={`/shop?category=${product.category.slug}`} className="text-sm text-forest-600 hover:underline">
          {product.category.name}
        </Link>
      )}

      <h1 className="text-3xl font-serif font-semibold text-gray-900">{product.name}</h1>

      {/* Price */}
      <div className="flex items-baseline gap-3">
        <span className="text-2xl font-semibold text-gray-900">
          {price.toLocaleString("de-DE", { style: "currency", currency: "EUR" })}
        </span>
        {compareAt && (
          <span className="text-lg text-gray-400 line-through">
            {compareAt.toLocaleString("de-DE", { style: "currency", currency: "EUR" })}
          </span>
        )}
        <span className="text-xs text-gray-500">
          {t("priceNote", { rate: Math.round(vatRate * 100) })}
        </span>
      </div>

      {product.shortDesc && (
        <p className="text-gray-600 leading-relaxed">{product.shortDesc}</p>
      )}

      {/* Variants */}
      {product.variants.length > 1 && (
        <div>
          <p className="label">{t("variant")}</p>
          <div className="flex flex-wrap gap-2">
            {product.variants.map((v) => (
              <button
                key={v.id}
                onClick={() => setSelectedVariant(v)}
                className={`px-4 py-2 rounded-xl text-sm font-medium border transition ${
                  selectedVariant?.id === v.id
                    ? "border-forest-600 bg-forest-50 text-forest-700"
                    : "border-gray-200 text-gray-700 hover:border-forest-300"
                }`}
              >
                {v.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Sustainable claims */}
      {product.sustainableClaims.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {product.sustainableClaims.map((c) => (
            <span key={c} className="badge-eco">{c}</span>
          ))}
        </div>
      )}

      {/* Add to cart / affiliate link */}
      {product.productType === "AFFILIATE" ? (
        <div>
          {product.affiliateDisclosure && (
            <p className="text-xs text-gray-500 italic mb-3">{product.affiliateDisclosure}</p>
          )}
          <a
            href={product.affiliateUrl ?? "#"}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="btn-primary w-full justify-center"
          >
            <ArrowTopRightOnSquareIcon className="h-4 w-4" />
            {t("toPartner")}
          </a>
        </div>
      ) : (
        <div className="flex gap-3">
          <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
            <button
              onClick={() => setQty(Math.max(1, qty - 1))}
              className="px-3 py-3 text-gray-600 hover:bg-gray-50 transition"
            >
              −
            </button>
            <span className="w-10 text-center text-sm font-medium">{qty}</span>
            <button
              onClick={() => setQty(qty + 1)}
              className="px-3 py-3 text-gray-600 hover:bg-gray-50 transition"
            >
              +
            </button>
          </div>
          <button onClick={handleAddToCart} className="btn-primary flex-1 justify-center">
            <ShoppingCartIcon className="h-5 w-5" />
            {t("addToCart")}
          </button>
        </div>
      )}

      {/* Withdrawal note */}
      {product.withdrawalExemptionNote ? (
        <p className="text-xs text-amber-700 bg-amber-50 rounded-xl p-3">
          ⚠️ {product.withdrawalExemptionNote}
        </p>
      ) : (
        <p className="text-xs text-gray-500">
          {t("withdrawal14")}{" "}
          <Link href="/legal/withdrawal" className="underline text-forest-600">{t("withdrawalLink")}</Link>.
        </p>
      )}

      {product.euOnlyShipping && (
        <p className="text-xs text-blue-600 bg-blue-50 rounded-xl p-3">
          {t("euShippingOnly")}
        </p>
      )}
    </div>
  );
}
