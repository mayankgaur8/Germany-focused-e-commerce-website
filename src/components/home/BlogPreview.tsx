import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { BlogPost } from "@prisma/client";

interface Props {
  posts: BlogPost[];
}

export function BlogPreview({ posts }: Props) {
  const t = useTranslations("home.blog");

  if (!posts.length) return null;

  return (
    <section className="py-16 bg-sand-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="section-title">{t("title")}</h2>
            <p className="section-subtitle">{t("subtitle")}</p>
          </div>
          <Link href="/blog" className="btn-ghost hidden sm:inline-flex">{t("viewAll")} →</Link>
        </div>
        <div className="mt-10 grid sm:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="card group">
              {post.coverImageUrl && (
                <div className="aspect-video bg-gray-100 overflow-hidden">
                  <img
                    src={post.coverImageUrl}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              )}
              <div className="p-5">
                {post.tags.length > 0 && (
                  <span className="badge-eco text-xs mb-2 inline-flex">{post.tags[0]}</span>
                )}
                <h3 className="font-serif font-semibold text-gray-900 line-clamp-2 group-hover:text-forest-700 transition">
                  {post.title}
                </h3>
                {post.excerpt && (
                  <p className="mt-2 text-sm text-gray-500 line-clamp-3">{post.excerpt}</p>
                )}
                {post.publishedAt && (
                  <p className="mt-4 text-xs text-gray-400">
                    {new Date(post.publishedAt).toLocaleDateString("de-DE")}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
