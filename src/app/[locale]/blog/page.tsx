import { getTranslations } from "next-intl/server";
import { prisma } from "@/lib/db";
import { Link } from "@/i18n/navigation";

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

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "blog" });
  let posts = [];
  let databaseUnavailable = false;

  try {
    posts = await prisma.blogPost.findMany({
      where: { isPublished: true },
      orderBy: { publishedAt: "desc" },
    });
  } catch (error) {
    if (!isDatabaseUnavailableError(error)) {
      throw error;
    }

    databaseUnavailable = true;
  }

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-serif font-semibold text-gray-900">{t("title")}</h1>
        <p className="mt-3 text-gray-500">{t("subtitle")}</p>
      </div>
      {databaseUnavailable && (
        <div className="mb-8 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Lokale Vorschau ohne Datenbank: PostgreSQL ist unter <code>localhost:5432</code> nicht erreichbar.
          Starte die Datenbank und führe anschließend <code>npm run db:push</code> und <code>npm run db:seed</code> aus.
        </div>
      )}
      {posts.length === 0 ? (
        <p className="text-center text-gray-400 py-20">{t("comingSoon")}</p>
      ) : (
        <div className="grid sm:grid-cols-2 gap-6">
          {posts.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="card group">
              {post.coverImageUrl && (
                <div className="aspect-video overflow-hidden">
                  <img src={post.coverImageUrl} alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
              )}
              <div className="p-6">
                {post.tags.length > 0 && <span className="badge-eco text-xs mb-2 inline-flex">{post.tags[0]}</span>}
                <h2 className="font-serif font-semibold text-gray-900 group-hover:text-forest-700 transition line-clamp-2">
                  {post.title}
                </h2>
                {post.excerpt && <p className="mt-2 text-sm text-gray-500 line-clamp-3">{post.excerpt}</p>}
                {post.publishedAt && (
                  <p className="mt-4 text-xs text-gray-400">
                    {new Date(post.publishedAt).toLocaleDateString("de-DE")}
                    {post.authorName && ` · ${post.authorName}`}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
