import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET() {
  const session = await auth();
  if (!session?.user || (session.user as { role?: string }).role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const subscribers = await prisma.emailSubscriber.findMany({
    where: { status: "CONFIRMED" },
    orderBy: { confirmedAt: "desc" },
  });

  const rows = [
    "Email,FirstName,ConfirmedAt,Source",
    ...subscribers.map((s) => [
      s.email,
      s.firstName ?? "",
      s.confirmedAt?.toISOString().slice(0, 10) ?? "",
      s.source ?? "",
    ].join(",")),
  ].join("\n");

  return new NextResponse(rows, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="subscribers-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
