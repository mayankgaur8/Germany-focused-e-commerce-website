import { prisma } from "@/lib/db";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Blog verwalten" };

export default async function AdminBlogPage() {
  const posts = await prisma.blogPost.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-serif font-semibold text-gray-900">Blog</h1>
        <Link href="/admin/blog/new" className="btn-primary">+ Neuer Beitrag</Link>
      </div>
      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr className="text-left text-xs text-gray-500">
              <th className="px-4 py-3">Titel</th>
              <th className="px-4 py-3">Tags</th>
              <th className="px-4 py-3">Veröffentlicht</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Aktion</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {posts.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium text-gray-900">{p.title}</td>
                <td className="px-4 py-3 text-gray-500">{p.tags.join(", ")}</td>
                <td className="px-4 py-3">
                  {p.publishedAt ? new Date(p.publishedAt).toLocaleDateString("de-DE") : "—"}
                </td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs ${p.isPublished ? "bg-forest-100 text-forest-700" : "bg-gray-100 text-gray-500"}`}>
                    {p.isPublished ? "Veröffentlicht" : "Entwurf"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <Link href={`/admin/blog/${p.id}/edit`} className="text-forest-700 hover:underline text-xs">Bearbeiten</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
