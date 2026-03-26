import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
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
  if (!product) return NextResponse.json({ success: false, error: "Nicht gefunden." }, { status: 404 });
  return NextResponse.json({ success: true, data: product });
}
