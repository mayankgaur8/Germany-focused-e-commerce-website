"use client";
import { useTranslations } from "next-intl";

interface Props {
  selected: "stripe" | "paypal";
  onChange: (provider: "stripe" | "paypal") => void;
}

export function PaymentSelector({ selected, onChange }: Props) {
  const t = useTranslations("checkout");

  const options = [
    { id: "stripe" as const, label: t("stripe.label"), icon: "💳", desc: t("stripe.desc") },
    { id: "paypal" as const, label: t("paypal.label"), icon: "🅿️", desc: t("paypal.desc") },
    // Klarna: placeholder — enable after Klarna onboarding
    // { id: "klarna", label: "Klarna – Kauf auf Rechnung", icon: "🧾", desc: "Jetzt kaufen, später bezahlen" },
  ];

  return (
    <div className="space-y-3">
      <h2 className="font-semibold text-gray-900 text-lg">{t("paymentTitle")}</h2>
      {options.map((opt) => (
        <label
          key={opt.id}
          className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition ${
            selected === opt.id ? "border-forest-500 bg-forest-50" : "border-gray-200 hover:border-forest-200"
          }`}
        >
          <input
            type="radio"
            name="payment"
            value={opt.id}
            checked={selected === opt.id}
            onChange={() => onChange(opt.id)}
            className="sr-only"
          />
          <span className="text-2xl">{opt.icon}</span>
          <div>
            <p className="font-medium text-sm text-gray-900">{opt.label}</p>
            <p className="text-xs text-gray-500">{opt.desc}</p>
          </div>
          {selected === opt.id && (
            <span className="ml-auto text-forest-600 font-bold text-sm">✓</span>
          )}
        </label>
      ))}
    </div>
  );
}
