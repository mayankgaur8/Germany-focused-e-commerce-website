import { NextResponse } from "next/server";
import { z } from "zod";
import { sendEmail } from "@/lib/email";

const schema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  subject: z.string().min(1),
  message: z.string().min(10),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const data = schema.parse(body);

    await sendEmail({
      to: process.env.ADMIN_EMAIL ?? "admin@gruenemarkt.de",
      subject: `Kontaktformular: ${data.subject}`,
      html: `<p><strong>Von:</strong> ${data.name} (${data.email})</p><p>${data.message.replace(/\n/g, "<br/>")}</p>`,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ success: false, error: "Ungültige Eingabe." }, { status: 400 });
    }
    console.error("[CONTACT]", err);
    return NextResponse.json({ success: false, error: "Nachricht konnte nicht gesendet werden." }, { status: 500 });
  }
}
