import { prisma } from "@/lib/db";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog & Ratgeber",
  description: "Tipps für nachhaltigen Alltag, Bio-Ernährung und umweltfreundliches Leben.",
};

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { isPublished: true },
    orderBy: { publishedAt: "desc" },
  });

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-serif font-semibold text-gray-900">Blog & Ratgeber</h1>
        <p className="mt-3 text-gray-500">Nachhaltigkeit im Alltag — Wissen, das wirklich hilft.</p>
      </div>
      {posts.length === 0 ? (
        <p className="text-center text-gray-400 py-20">Bald verfügbar.</p>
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
