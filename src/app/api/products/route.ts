import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { z } from "zod";

const querySchema = z.object({
  category: z.string().optional(),
  type: z.enum(["DIRECT", "DROPSHIP", "AFFILIATE"]).optional(),
  search: z.string().optional(),
  featured: z.string().optional(),
  page: z.string().optional(),
  limit: z.string().optional(),
});

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const q = querySchema.parse(Object.fromEntries(searchParams));

    const page = Number(q.page ?? 1);
    const limit = Math.min(Number(q.limit ?? 24), 100);
    const skip = (page - 1) * limit;

    const where = {
      isActive: true,
      ...(q.category ? { category: { slug: q.category } } : {}),
      ...(q.type ? { productType: q.type } : {}),
      ...(q.featured === "true" ? { isFeatured: true } : {}),
      ...(q.search ? {
        OR: [
          { name: { contains: q.search, mode: "insensitive" as const } },
          { shortDesc: { contains: q.search, mode: "insensitive" as const } },
        ],
      } : {}),
    };

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        take: limit,
        skip,
        include: { images: { where: { isPrimary: true }, take: 1 }, category: true },
        orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
      }),
      prisma.product.count({ where }),
    ]);

    return NextResponse.json({ success: true, data: products, meta: { total, page, limit } });
  } catch (err) {
    console.error("[PRODUCTS GET]", err);
    return NextResponse.json({ success: false, error: "Interner Fehler." }, { status: 500 });
  }
}
