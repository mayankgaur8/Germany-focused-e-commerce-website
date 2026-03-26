import { HeroBanner } from "@/components/home/HeroBanner";
import { ShopByPurpose } from "@/components/home/ShopByPurpose";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { ProducerSpotlight } from "@/components/home/ProducerSpotlight";
import { SubscriptionBanner } from "@/components/home/SubscriptionBanner";
import { AffiliatePicksSection } from "@/components/home/AffiliatePicksSection";
import { BlogPreview } from "@/components/home/BlogPreview";
import { NewsletterSignup } from "@/components/home/NewsletterSignup";
import { TrustStrip } from "@/components/home/TrustStrip";
import { prisma } from "@/lib/db";

function isDatabaseUnavailableError(error: unknown) {
  return (
    error instanceof Error &&
    (
      error.message.includes("Can't reach database server") ||
      error.message.includes("PrismaClientInitializationError") ||
      error.message.includes("Connection refused") ||
      error.message.includes("ECONNREFUSED")
    )
  );
}

export default async function HomePage() {
  let featuredProducts = [];
  let producers = [];
  let blogPosts = [];
  let affiliateProducts = [];
  let databaseUnavailable = false;

  try {
    [featuredProducts, producers, blogPosts, affiliateProducts] = await Promise.all([
      prisma.product.findMany({
        where: { isActive: true, isFeatured: true },
        take: 8,
        include: { images: { where: { isPrimary: true }, take: 1 }, category: true },
        orderBy: { createdAt: "desc" },
      }),
      prisma.producer.findMany({ where: { isActive: true }, take: 4, orderBy: { createdAt: "desc" } }),
      prisma.blogPost.findMany({ where: { isPublished: true }, take: 3, orderBy: { publishedAt: "desc" } }),
      prisma.affiliateProduct.findMany({ where: { isActive: true }, take: 4, orderBy: { sortOrder: "asc" } }),
    ]);
  } catch (error) {
    if (!isDatabaseUnavailableError(error)) {
      throw error;
    }

    databaseUnavailable = true;
  }

  return (
    <>
      <HeroBanner />
      {databaseUnavailable && (
        <section className="border-y border-amber-200 bg-amber-50">
          <div className="mx-auto max-w-7xl px-4 py-3 text-sm text-amber-900 sm:px-6 lg:px-8">
            Lokale Vorschau ohne Datenbank: PostgreSQL ist unter <code>localhost:5432</code> nicht erreichbar.
            Starte die Datenbank und führe anschließend <code>npm run db:push</code> und <code>npm run db:seed</code> aus.
          </div>
        </section>
      )}
      <TrustStrip />
      <ShopByPurpose />
      <FeaturedProducts products={featuredProducts} />
      <ProducerSpotlight producers={producers} />
      <SubscriptionBanner />
      <AffiliatePicksSection affiliates={affiliateProducts} />
      <BlogPreview posts={blogPosts} />
      <NewsletterSignup />
    </>
  );
}
