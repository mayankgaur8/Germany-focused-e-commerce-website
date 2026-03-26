import { redirect } from "next/navigation";

interface PageProps {
  params: Promise<{ locale: string; categorySlug: string }>;
}

export default async function CategoryShopRedirectPage({ params }: PageProps) {
  const { locale, categorySlug } = await params;
  redirect(`/${locale}/shop?category=${encodeURIComponent(categorySlug)}`);
}
