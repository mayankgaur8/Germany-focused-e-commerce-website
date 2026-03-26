import { getTranslations } from "next-intl/server";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { Link } from "@/i18n/navigation";

export default async function OrdersPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "account" });

  const session = await auth();
  if (!session?.user) redirect("/account/login");

  const orders = await prisma.order.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    include: { items: true, shipments: true },
  });

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/account" className="text-sm text-gray-500 hover:text-forest-700">← {t("dashboardTitle")}</Link>
        <h1 className="text-3xl font-serif font-semibold text-gray-900">{t("ordersTitle")}</h1>
      </div>
      {orders.length === 0 ? (
        <div className="card p-12 text-center text-gray-500">
          <p className="text-4xl mb-4">📦</p>
          <p>{t("noOrdersYet")}</p>
          <Link href="/shop" className="btn-primary mt-6 inline-flex">{t("shopNow")}</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="card p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="font-semibold text-gray-900">{order.orderNumber}</p>
                  <p className="text-sm text-gray-500">
                    {new Date(order.createdAt).toLocaleDateString("de-DE", {
                      day: "2-digit", month: "long", year: "numeric"
                    })}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">
                    {Number(order.totalGross).toLocaleString("de-DE", { style: "currency", currency: "EUR" })}
                  </p>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    order.status === "DELIVERED" ? "bg-forest-100 text-forest-700" :
                    order.status === "SHIPPED" ? "bg-blue-100 text-blue-700" :
                    order.status === "CANCELLED" ? "bg-red-100 text-red-700" :
                    "bg-gray-100 text-gray-600"
                  }`}>{order.status}</span>
                </div>
              </div>
              <div className="space-y-1">
                {order.items.map((item) => (
                  <p key={item.id} className="text-sm text-gray-600">
                    {item.name} × {item.quantity} —{" "}
                    {Number(item.totalGross).toLocaleString("de-DE", { style: "currency", currency: "EUR" })}
                  </p>
                ))}
              </div>
              {order.shipments[0]?.trackingNumber && (
                <div className="mt-3 text-xs text-gray-500">
                  {t("tracking")}: {order.shipments[0].carrier} — {order.shipments[0].trackingNumber}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
