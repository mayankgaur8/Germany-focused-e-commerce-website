import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const token = searchParams.get("token");

  if (!token) return NextResponse.redirect(new URL("/?newsletter=invalid", req.url));

  const subscriber = await prisma.emailSubscriber.findFirst({
    where: { doubleOptInToken: token, status: "PENDING" },
  });

  if (!subscriber) {
    return NextResponse.redirect(new URL("/?newsletter=invalid", req.url));
  }

  await prisma.emailSubscriber.update({
    where: { id: subscriber.id },
    data: { status: "CONFIRMED", confirmedAt: new Date(), doubleOptInToken: null },
  });

  await prisma.consentLog.create({
    data: { consentType: "EMAIL_MARKETING", given: true, sessionId: subscriber.email },
  }).catch(console.error);

  return NextResponse.redirect(new URL("/?newsletter=confirmed", req.url));
}
