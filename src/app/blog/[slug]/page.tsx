import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import Link from "next/link";
import type { Metadata } from "next";

interface Props { params: Promise<{ slug: string }>; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post) return {};
  return { title: post.metaTitle ?? post.title, description: post.metaDescription ?? post.excerpt ?? undefined };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug, isPublished: true } });
  if (!post) notFound();

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/blog" className="text-sm text-forest-600 hover:underline mb-6 inline-block">← Blog</Link>
      {post.coverImageUrl && (
        <div className="aspect-video rounded-3xl overflow-hidden mb-8">
          <img src={post.coverImageUrl} alt={post.title} className="w-full h-full object-cover" />
        </div>
      )}
      <div className="flex flex-wrap gap-2 mb-4">
        {post.tags.map((tag) => <span key={tag} className="badge-eco text-xs">{tag}</span>)}
      </div>
      <h1 className="text-3xl font-serif font-semibold text-gray-900">{post.title}</h1>
      {post.publishedAt && (
        <p className="mt-3 text-sm text-gray-400">
          {new Date(post.publishedAt).toLocaleDateString("de-DE", { day: "2-digit", month: "long", year: "numeric" })}
          {post.authorName && ` · ${post.authorName}`}
        </p>
      )}
      <div className="mt-8 prose prose-gray prose-sm max-w-none leading-relaxed text-gray-700">
        {/* For rich MDX content: replace with <MDXRemote source={post.content} /> */}
        <div dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, "<br/>") }} />
      </div>
    </div>
  );
}
