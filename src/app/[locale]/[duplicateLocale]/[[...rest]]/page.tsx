import { notFound, redirect } from "next/navigation";
import { routing } from "@/i18n/routing";

interface PageProps {
  params: Promise<{ locale: string; duplicateLocale: string; rest?: string[] }>;
}

export default async function DuplicateLocaleRedirectPage({ params }: PageProps) {
  const { locale, duplicateLocale, rest = [] } = await params;

  if (
    !routing.locales.includes(locale as (typeof routing.locales)[number]) ||
    !routing.locales.includes(duplicateLocale as (typeof routing.locales)[number])
  ) {
    notFound();
  }

  const normalizedPath = `/${[duplicateLocale, ...rest].join("/")}`;
  redirect(normalizedPath);
}
