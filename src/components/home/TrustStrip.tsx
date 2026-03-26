import { useTranslations } from "next-intl";

export function TrustStrip() {
  const t = useTranslations("home.trust");

  const items = [
    { icon: "🌱", key: "sustainable" },
    { icon: "🇩🇪", key: "producers" },
    { icon: "📦", key: "packaging" },
    { icon: "🔄", key: "returns" },
    { icon: "💳", key: "payment" },
    { icon: "🚚", key: "shipping" },
  ] as const;

  return (
    <div className="border-y border-gray-100 bg-white py-4">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="trust-strip overflow-x-auto">
          {items.map((item) => (
            <span key={item.key} className="flex items-center gap-2 whitespace-nowrap">
              <span>{item.icon}</span>
              <span className="text-sm font-medium text-gray-700">{t(item.key)}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
