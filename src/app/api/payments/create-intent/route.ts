import { NextResponse } from "next/server";
import { z } from "zod";
import { createPaymentIntent } from "@/lib/stripe";

const schema = z.object({ amountInCents: z.number().int().positive() });

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { amountInCents } = schema.parse(body);
    const intent = await createPaymentIntent(amountInCents);
    return NextResponse.json({ clientSecret: intent.client_secret });
  } catch (err) {
    console.error("[PAYMENT INTENT]", err);
    return NextResponse.json({ error: "Payment intent creation failed." }, { status: 500 });
  }
}
