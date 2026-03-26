import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { createHash } from "crypto";

const schema = z.object({
  affiliateId: z.string(),
  sessionId: z.string().optional(),
  referrer: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const data = schema.parse(body);

    // Hash IP — do not store raw IPs (GDPR)
    const forwarded = req.headers.get("x-forwarded-for") ?? "";
    const ipHash = forwarded ? createHash("sha256").update(forwarded.split(",")[0].trim()).digest("hex") : undefined;

    await prisma.affiliateClick.create({
      data: {
        affiliateId: data.affiliateId,
        sessionId: data.sessionId ?? null,
        referrer: data.referrer ?? null,
        ipHash: ipHash ?? null,
      },
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[AFFILIATE CLICK]", err);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
