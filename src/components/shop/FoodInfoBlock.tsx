"use client";
import { useTranslations } from "next-intl";
import type { Product } from "@prisma/client";

interface Props { product: Product; }

export function FoodInfoBlock({ product }: Props) {
  const t = useTranslations("product");

  return (
    <div className="card p-6">
      <h2 className="font-serif text-xl font-semibold mb-4">{t("foodTitle")}</h2>
      {/*
        EU food information rules (Reg. 1169/2011) require mandatory info pre-purchase
        in distance selling. BVL guidance applies. Legal review required before live.
      */}
      <dl className="space-y-3 text-sm">
        {product.ingredients && (
          <div>
            <dt className="font-medium text-gray-700">{t("ingredients")}</dt>
            <dd className="mt-1 text-gray-600">{product.ingredients}</dd>
          </div>
        )}
        {product.allergens.length > 0 && (
          <div>
            <dt className="font-medium text-gray-700">{t("allergens")}</dt>
            <dd className="mt-1 text-gray-600">
              {product.allergens.map((a, i) => (
                <span key={a}>{i > 0 ? ", " : ""}<strong>{a}</strong></span>
              ))}
            </dd>
          </div>
        )}
        {product.storageInstructions && (
          <div>
            <dt className="font-medium text-gray-700">{t("storage")}</dt>
            <dd className="mt-1 text-gray-600">{product.storageInstructions}</dd>
          </div>
        )}
        {product.bestBeforeNote && (
          <div>
            <dt className="font-medium text-gray-700">{t("bestBefore")}</dt>
            <dd className="mt-1 text-gray-600">{product.bestBeforeNote}</dd>
          </div>
        )}
        {product.countryOfOrigin && (
          <div>
            <dt className="font-medium text-gray-700">{t("origin")}</dt>
            <dd className="mt-1 text-gray-600">{product.countryOfOrigin}</dd>
          </div>
        )}
      </dl>
    </div>
  );
}
