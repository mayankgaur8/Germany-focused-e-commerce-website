"use client";
import { useTranslations } from "next-intl";
import type { CartItem } from "@/types";
import type { VatBreakdown } from "@/lib/tax";

interface Props {
  items: CartItem[];
  vatBreakdown: VatBreakdown;
}

export function OrderSummary({ items, vatBreakdown }: Props) {
  const t = useTranslations("orderSummary");

  return (
    <div className="card p-6 h-fit sticky top-20">
      <h2 className="font-semibold text-gray-900 mb-4">{t("title")}</h2>
      <div className="space-y-3 max-h-56 overflow-y-auto">
        {items.map((item) => (
          <div key={`${item.productId}-${item.variantId}`} className="flex justify-between text-sm">
            <span className="text-gray-600 line-clamp-2 flex-1 mr-2">
              {item.name} × {item.quantity}
            </span>
            <span className="font-medium text-gray-900 shrink-0">
              {(item.priceGross * item.quantity).toLocaleString("de-DE", { style: "currency", currency: "EUR" })}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t space-y-2 text-sm">
        {vatBreakdown.lines.map((line) => (
          <div key={line.rate} className="flex justify-between text-gray-500">
            <span>{t("vat", { rate: Math.round(line.rate * 100) })}</span>
            <span>{line.vatAmount.toLocaleString("de-DE", { style: "currency", currency: "EUR" })}</span>
          </div>
        ))}
        <div className="flex justify-between text-gray-500">
          <span>{t("net")}</span>
          <span>{vatBreakdown.totalNet.toLocaleString("de-DE", { style: "currency", currency: "EUR" })}</span>
        </div>
        <div className="flex justify-between font-semibold text-gray-900 text-base border-t pt-2">
          <span>{t("total")}</span>
          <span>{vatBreakdown.totalGross.toLocaleString("de-DE", { style: "currency", currency: "EUR" })}</span>
        </div>
      </div>
    </div>
  );
}
