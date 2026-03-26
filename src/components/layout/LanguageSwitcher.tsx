"use client";
import { useLocale, useTranslations } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";
import { useTransition } from "react";
import { clsx } from "clsx";

export function LanguageSwitcher() {
  const t = useTranslations("lang");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  function switchLocale(next: string) {
    startTransition(() => {
      router.replace(pathname, { locale: next });
    });
  }

  return (
    <div className="flex items-center gap-0.5 rounded-full border border-gray-200 p-0.5 bg-white" title={t("switchLanguage")}>
      {(["de", "en"] as const).map((loc) => (
        <button
          key={loc}
          onClick={() => switchLocale(loc)}
          disabled={isPending}
          className={clsx(
            "px-2.5 py-1 rounded-full text-xs font-semibold transition",
            locale === loc
              ? "bg-forest-600 text-white shadow-sm"
              : "text-gray-500 hover:text-gray-800"
          )}
          aria-label={t(loc)}
          aria-current={locale === loc ? "true" : undefined}
        >
          {loc.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
