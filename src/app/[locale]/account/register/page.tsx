"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { Link } from "@/i18n/navigation";

export default function RegisterPage() {
  const t = useTranslations("account");
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function update(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error ?? "Registrierung fehlgeschlagen.");
      setLoading(false);
    } else {
      router.push("/account/login?registered=1");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-cream">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-serif font-semibold text-gray-900">{t("registerTitle")}</h1>
          <p className="mt-2 text-gray-500 text-sm">{t("registerSubtitle")}</p>
        </div>
        <form onSubmit={handleSubmit} className="card p-8 space-y-4">
          <div>
            <label className="label">{t("name")}</label>
            <input value={form.name} onChange={(e) => update("name", e.target.value)}
              className="input" placeholder="Max Mustermann" required />
          </div>
          <div>
            <label className="label">{t("email")}</label>
            <input type="email" value={form.email} onChange={(e) => update("email", e.target.value)}
              className="input" placeholder="deine@email.de" required />
          </div>
          <div>
            <label className="label">{t("password")}</label>
            <input type="password" value={form.password} onChange={(e) => update("password", e.target.value)}
              className="input" placeholder="Min. 8 Zeichen" minLength={8} required />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <p className="text-xs text-gray-400 leading-relaxed">
            {t("termsConsent")}{" "}
            <Link href="/legal/terms" className="underline">{t("termsLink")}</Link>{" "}
            {t("andPrivacy")}{" "}
            <Link href="/legal/privacy" className="underline">{t("privacyLink")}</Link>.
          </p>
          <button type="submit" disabled={loading} className="btn-primary w-full justify-center">
            {loading ? t("registerLoading") : t("registerCta")}
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-gray-500">
          {t("hasAccount")}{" "}
          <Link href="/account/login" className="text-forest-700 font-medium hover:underline">{t("login")}</Link>
        </p>
      </div>
    </div>
  );
}
