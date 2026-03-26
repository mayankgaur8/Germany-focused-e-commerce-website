import { getTranslations } from "next-intl/server";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { Link } from "@/i18n/navigation";

export default async function AccountPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "account" });

  const session = await auth();
  if (!session?.user) redirect("/account/login");

  const orders = await prisma.order.findMany({
    where: { userId: session.user.id },
    take: 5,
    orderBy: { createdAt: "desc" },
    include: { items: true },
  });

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-serif font-semibold text-gray-900 mb-2">{t("dashboardTitle")}</h1>
      <p className="text-gray-500 text-sm mb-8">
        {t("welcomeBack", { name: session.user.name ?? session.user.email })}
      </p>

      <div className="grid sm:grid-cols-2 gap-4 mb-10">
        {[
          { label: t("orders"), href: "/account/orders", icon: "📦" },
          { label: t("addresses"), href: "/account/addresses", icon: "📍" },
          { label: t("subscriptions"), href: "/account/subscriptions", icon: "🔄" },
          { label: t("settings"), href: "/account/settings", icon: "⚙️" },
        ].map((item) => (
          <Link key={item.href} href={item.href} className="card p-5 flex items-center gap-4 hover:shadow-md transition">
            <span className="text-2xl">{item.icon}</span>
            <span className="font-medium text-gray-900">{item.label}</span>
            <span className="ml-auto text-gray-400">→</span>
          </Link>
        ))}
      </div>

      <h2 className="font-semibold text-gray-900 mb-4">{t("recentOrders")}</h2>
      {orders.length === 0 ? (
        <div className="card p-8 text-center text-gray-500">
          <p>{t("noOrders")}</p>
          <Link href="/shop" className="btn-primary mt-4 inline-flex">{t("shopNow")}</Link>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <div key={order.id} className="card p-4 flex items-center justify-between">
              <div>
                <p className="font-medium text-sm text-gray-900">{order.orderNumber}</p>
                <p className="text-xs text-gray-500">
                  {new Date(order.createdAt).toLocaleDateString("de-DE")} · {order.items.length} {t("items", { count: order.items.length })}
                </p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-sm">
                  {Number(order.totalGross).toLocaleString("de-DE", { style: "currency", currency: "EUR" })}
                </p>
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  order.status === "DELIVERED" ? "bg-forest-100 text-forest-700" :
                  order.status === "SHIPPED" ? "bg-blue-100 text-blue-700" :
                  "bg-gray-100 text-gray-600"
                }`}>{order.status}</span>
              </div>
            </div>
          ))}
          <Link href="/account/orders" className="btn-ghost text-sm">{t("allOrders")}</Link>
        </div>
      )}
    </div>
  );
}
