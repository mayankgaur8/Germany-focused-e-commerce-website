import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Abonnements", description: "Nachhaltige Abo-Boxen aus Deutschland." };

const plans = [
  { id: "clean", emoji: "🧹", name: "Reinigungs-Abo", price: "ab €18/Monat", desc: "Nachfüllbare Reinigungskonzentrate, Mikrofasertücher und Zubehör. Portofrei ab dem 2. Monat.", features: ["Monatlich kündbar","Portofrei ab Monat 2","10% Abo-Rabatt"] },
  { id: "pantry", emoji: "🥫", name: "Bio-Vorrats-Abo", price: "ab €22/Monat", desc: "Regionale Bio-Gewürze, Honig, Tees und Hülsenfrüchte. Saisonal zusammengestellt.", features: ["Saisonale Zusammenstellung","Bio-zertifiziert","Flexibel pausierbar"] },
  { id: "care", emoji: "🧴", name: "Körperpflege-Abo", price: "ab €24/Monat", desc: "Feste Shampoos, natürliche Deodorants und Zahnpflegeprodukte ohne Plastik.", features: ["Plastikfrei","Naturkosmetik","Anpassbar"] },
  { id: "gift", emoji: "🎁", name: "Geschenk-Abo", price: "ab €35/Monat", desc: "Überraschungsboxen — als Geschenk oder für dich selbst. Jeden Monat neu kuratiert.", features: ["Überraschungsbox","Geschenkkarte inklusive","Gratis-Versand"] },
];

export default function SubscriptionsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-serif font-semibold text-gray-900">Abo-Boxen</h1>
        <p className="mt-4 text-gray-600 max-w-xl mx-auto text-lg">
          Deine nachhaltige Vorratskammer — automatisch, bequem, immer frisch.
          Jederzeit pausierbar oder kündbar.
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {plans.map((plan) => (
          <div key={plan.id} className="card p-8">
            <div className="text-4xl mb-4">{plan.emoji}</div>
            <h2 className="font-serif text-2xl font-semibold text-gray-900">{plan.name}</h2>
            <p className="text-forest-600 font-semibold mt-1">{plan.price}</p>
            <p className="mt-3 text-gray-600 text-sm leading-relaxed">{plan.desc}</p>
            <ul className="mt-4 space-y-1">
              {plan.features.map((f) => (
                <li key={f} className="text-sm text-gray-600 flex items-center gap-2">
                  <span className="text-forest-500">✓</span> {f}
                </li>
              ))}
            </ul>
            <Link href={`/shop?filter=subscription&type=${plan.id}`} className="btn-primary mt-6 w-full justify-center">
              Abo starten
            </Link>
          </div>
        ))}
      </div>
      <div className="mt-10 card p-6 bg-forest-50 border-forest-100 text-center">
        <p className="text-sm text-forest-700 font-medium">
          Alle Abonnements können jederzeit online pausiert oder gekündigt werden.
          Keine Mindestlaufzeit. Kein Kleingedrucktes.
        </p>
      </div>
    </div>
  );
}
