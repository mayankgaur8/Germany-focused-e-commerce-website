import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET() {
  const session = await auth();
  if (!session?.user || (session.user as { role?: string }).role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const orders = await prisma.order.findMany({
    where: { status: { not: "CANCELLED" } },
    orderBy: { createdAt: "asc" },
    include: { payments: true },
  });

  const rows = [
    "OrderNumber,Date,Country,IsOSS,TotalGross,TotalNet,TotalVAT,PaymentProvider,PaymentStatus",
    ...orders.map((o) => {
      const vatBreakdown = o.vatBreakdown as { totalNet?: number; totalVat?: number } ?? {};
      return [
        o.orderNumber,
        new Date(o.createdAt).toISOString().slice(0, 10),
        o.destinationCountry,
        o.isOssSale ? "YES" : "NO",
        Number(o.totalGross).toFixed(2),
        vatBreakdown.totalNet?.toFixed(2) ?? "",
        vatBreakdown.totalVat?.toFixed(2) ?? "",
        o.payments[0]?.provider ?? "",
        o.payments[0]?.status ?? "",
      ].join(",");
    }),
  ].join("\n");

  return new NextResponse(rows, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="orders-vat-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
