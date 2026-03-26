"use client";
import { useCartStore } from "@/store/cart";
import Link from "next/link";
import Image from "next/image";
import { TrashIcon } from "@heroicons/react/24/outline";

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalGross } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <div className="text-6xl mb-6">🛒</div>
        <h1 className="text-2xl font-serif font-semibold text-gray-900">Dein Warenkorb ist leer</h1>
        <p className="mt-3 text-gray-500">Entdecke unsere nachhaltigen Produkte.</p>
        <Link href="/shop" className="btn-primary mt-8 inline-flex">Zum Shop</Link>
      </div>
    );
  }

  const total = totalGross();

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-serif font-semibold text-gray-900 mb-8">Warenkorb</h1>
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={`${item.productId}-${item.variantId}`} className="card p-4 flex gap-4">
              <div className="h-20 w-20 rounded-xl bg-gray-50 shrink-0 overflow-hidden flex items-center justify-center">
                {item.imageUrl ? (
                  <Image src={item.imageUrl} alt={item.name} width={80} height={80} className="object-cover" />
                ) : (
                  <span className="text-2xl">🌿</span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm text-gray-900 line-clamp-2">{item.name}</p>
                <p className="text-sm text-gray-500 mt-0.5">
                  {item.priceGross.toLocaleString("de-DE", { style: "currency", currency: "EUR" })}
                </p>
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                    <button
                      onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)}
                      className="px-2.5 py-1.5 text-gray-600 hover:bg-gray-50 text-sm"
                    >−</button>
                    <span className="w-8 text-center text-sm">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)}
                      className="px-2.5 py-1.5 text-gray-600 hover:bg-gray-50 text-sm"
                    >+</button>
                  </div>
                  <button
                    onClick={() => removeItem(item.productId, item.variantId)}
                    className="text-gray-400 hover:text-red-500 transition"
                  >
                    <TrashIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <p className="font-semibold text-sm text-gray-900 shrink-0">
                {(item.priceGross * item.quantity).toLocaleString("de-DE", { style: "currency", currency: "EUR" })}
              </p>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="card p-6 h-fit sticky top-20">
          <h2 className="font-semibold text-gray-900 mb-4">Bestellübersicht</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Zwischensumme</span>
              <span>{total.toLocaleString("de-DE", { style: "currency", currency: "EUR" })}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Versand</span>
              <span className="text-forest-600">wird berechnet</span>
            </div>
            <div className="border-t pt-2 mt-2 flex justify-between font-semibold text-gray-900">
              <span>Gesamt</span>
              <span>{total.toLocaleString("de-DE", { style: "currency", currency: "EUR" })}</span>
            </div>
            <p className="text-xs text-gray-400">inkl. MwSt.</p>
          </div>
          <Link href="/checkout" className="btn-primary w-full justify-center mt-6">
            Zur Kasse
          </Link>
          <Link href="/shop" className="btn-ghost w-full justify-center mt-2 text-sm">
            Weiter einkaufen
          </Link>
        </div>
      </div>
    </div>
  );
}
