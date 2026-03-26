"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function NewsletterSignup() {
  const t = useTranslations("home.newsletter");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [consent, setConsent] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!consent) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "homepage" }),
      });
      setStatus(res.ok ? "success" : "error");
      if (res.ok) setEmail("");
    } catch { setStatus("error"); }
  }

  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-xl px-4 sm:px-6 text-center">
        <h2 className="section-title">{t("title")}</h2>
        <p className="section-subtitle mx-auto text-center mt-3">{t("subtitle")}</p>
        {status === "success" ? (
          <div className="mt-8 p-6 rounded-2xl bg-forest-50 text-forest-700">
            <p className="font-semibold">{t("successTitle")}</p>
            <p className="text-sm mt-2 text-forest-600">{t("successText")}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8">
            <div className="flex gap-2">
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder={t("placeholder")} required className="input flex-1" />
              <button type="submit" disabled={!consent || status === "loading"} className="btn-primary px-6 shrink-0">
                {status === "loading" ? t("loading") : t("cta")}
              </button>
            </div>
            <label className="mt-4 flex items-start gap-3 text-left cursor-pointer">
              <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-gray-300 text-forest-600 focus:ring-forest-500" required />
              <span className="text-xs text-gray-500 leading-relaxed">
                {t("consentText")}{" "}
                <Link href="/legal/privacy" className="underline text-forest-600">{t("privacyLink")}</Link>.
              </span>
            </label>
            {status === "error" && <p className="mt-3 text-sm text-red-600">{t("errorText")}</p>}
          </form>
        )}
      </div>
    </section>
  );
}
