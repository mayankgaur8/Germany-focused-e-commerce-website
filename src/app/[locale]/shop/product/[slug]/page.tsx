import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { ProductImages } from "@/components/shop/ProductImages";
import { ProductInfo } from "@/components/shop/ProductInfo";
import { FoodInfoBlock } from "@/components/shop/FoodInfoBlock";
import { SustainabilityBlock } from "@/components/shop/SustainabilityBlock";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import type { Metadata } from "next";

interface PageProps { params: Promise<{ locale: string; slug: string }>; }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, locale } = await params;
  const product = await prisma.product.findUnique({ where: { slug } });
  if (!product) return {};
  return {
    title: product.metaTitle ?? product.name,
    description: product.metaDescription ?? product.shortDesc ?? undefined,
    alternates: { languages: { de: `/de/shop/product/${slug}`, en: `/en/shop/product/${slug}` } },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug, locale } = await params;
  const t = await getTranslations({ locale, namespace: "product" });

  const product = await prisma.product.findUnique({
    where: { slug, isActive: true },
    include: {
      images: { orderBy: { sortOrder: "asc" } },
      variants: { where: { isActive: true } },
      category: true,
      producer: true,
      taxClass: true,
    },
  });

  if (!product) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid lg:grid-cols-2 gap-12">
        <ProductImages images={product.images} name={product.name} />
        <ProductInfo product={product} />
      </div>
      <div className="mt-16 grid md:grid-cols-2 gap-8">
        {product.isFood && <FoodInfoBlock product={product} />}
        {product.sustainableClaims.length > 0 && <SustainabilityBlock product={product} />}
      </div>
      {product.producer && (
        <div className="mt-12 card p-8">
          <h2 className="font-serif text-2xl font-semibold mb-4">{t("producerTitle")}</h2>
          <h3 className="font-semibold text-lg text-forest-700">{product.producer.name}</h3>
          {product.producer.region && (
            <p className="text-sm text-gray-500">{product.producer.region}, {product.producer.country}</p>
          )}
          {product.producer.story && (
            <p className="mt-3 text-gray-600 leading-relaxed">{product.producer.story}</p>
          )}
        </div>
      )}
    </div>
  );
}
