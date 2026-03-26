import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";
import { z } from "zod";
import { sendEmail, buildOrderConfirmationEmail } from "@/lib/email";

const addressSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  company: z.string().optional(),
  street: z.string().min(1),
  houseNo: z.string().min(1),
  city: z.string().min(1),
  postalCode: z.string().min(4),
  country: z.string().default("DE"),
});

const orderSchema = z.object({
  items: z.array(z.object({
    productId: z.string(),
    variantId: z.string().optional(),
    name: z.string(),
    sku: z.string().optional(),
    quantity: z.number().int().positive(),
    priceGross: z.number().positive(),
    vatRate: z.number(),
    productType: z.string(),
  })),
  shippingAddress: addressSchema,
  paymentProvider: z.enum(["stripe", "paypal", "klarna"]),
  stripePaymentIntentId: z.string().optional(),
  newsletterConsent: z.boolean().default(false),
  vatBreakdown: z.array(z.object({ rate: z.number(), netAmount: z.number(), vatAmount: z.number(), grossAmount: z.number() })),
  totalGross: z.number().positive(),
});

export async function POST(req: Request) {
  try {
    const session = await auth();
    const body = await req.json();
    const data = orderSchema.parse(body);

    const subtotal = data.items.reduce((s, i) => s + i.priceGross * i.quantity, 0);

    const order = await prisma.order.create({
      data: {
        userId: session?.user?.id ?? null,
        guestEmail: session?.user?.email ?? null,
        shippingAddress: data.shippingAddress,
        subtotalGross: subtotal,
        shippingCost: 0,
        totalGross: data.totalGross,
        vatBreakdown: data.vatBreakdown,
        destinationCountry: data.shippingAddress.country,
        isOssSale: data.shippingAddress.country !== "DE",
        items: {
          create: data.items.map((i) => ({
            productId: i.productId,
            variantId: i.variantId ?? null,
            name: i.name,
            sku: i.sku ?? null,
            quantity: i.quantity,
            unitPriceGross: i.priceGross,
            totalGross: i.priceGross * i.quantity,
            vatRate: i.vatRate,
            productType: i.productType as never,
          })),
        },
        payments: {
          create: {
            provider: data.paymentProvider.toUpperCase() as never,
            amount: data.totalGross,
            status: data.stripePaymentIntentId ? "CAPTURED" : "PENDING",
            providerRef: data.stripePaymentIntentId ?? null,
          },
        },
      },
    });

    // Newsletter consent logging
    if (data.newsletterConsent && session?.user?.email) {
      await prisma.consentLog.create({
        data: {
          userId: session.user.id,
          consentType: "EMAIL_MARKETING",
          given: true,
        },
      }).catch(console.error);
    }

    // Send confirmation email (non-blocking)
    const email = session?.user?.email;
    if (email) {
      const emailData = buildOrderConfirmationEmail(
        order.orderNumber,
        "Grüne Markt",
        data.totalGross.toLocaleString("de-DE", { style: "currency", currency: "EUR" })
      );
      sendEmail({ ...emailData, to: email }).catch(console.error);
    }

    return NextResponse.json({ success: true, data: { orderId: order.id, orderNumber: order.orderNumber } }, { status: 201 });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ success: false, error: "Ungültige Bestelldaten.", details: err.errors }, { status: 400 });
    }
    console.error("[ORDER CREATE]", err);
    return NextResponse.json({ success: false, error: "Bestellung fehlgeschlagen." }, { status: 500 });
  }
}

export async function GET(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ success: false, error: "Nicht autorisiert." }, { status: 401 });

  const orders = await prisma.order.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    include: { items: true, shipments: true },
  });
  return NextResponse.json({ success: true, data: orders });
}
