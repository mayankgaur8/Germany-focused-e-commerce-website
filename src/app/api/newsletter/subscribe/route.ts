import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { sendEmail, buildDoubleOptInEmail } from "@/lib/email";
import { randomBytes } from "crypto";

const schema = z.object({
  email: z.string().email(),
  source: z.string().optional().default("unknown"),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, source } = schema.parse(body);

    const token = randomBytes(32).toString("hex");

    await prisma.emailSubscriber.upsert({
      where: { email },
      create: { email, source, doubleOptInToken: token, status: "PENDING" },
      update: { doubleOptInToken: token, status: "PENDING" },
    });

    // Log consent attempt
    await prisma.consentLog.create({
      data: { consentType: "EMAIL_MARKETING", given: false, sessionId: email },
    }).catch(console.error);

    const confirmUrl = `${process.env.NEXT_PUBLIC_SITE_URL}/api/newsletter/confirm?token=${token}`;
    const emailPayload = buildDoubleOptInEmail(confirmUrl, "Grüne Markt");
    await sendEmail({ ...emailPayload, to: email });

    return NextResponse.json({ success: true, message: "Bitte E-Mail bestätigen." });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ success: false, error: "Ungültige E-Mail." }, { status: 400 });
    }
    console.error("[NEWSLETTER SUBSCRIBE]", err);
    return NextResponse.json({ success: false, error: "Anmeldung fehlgeschlagen." }, { status: 500 });
  }
}
