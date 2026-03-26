"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import {
  HomeIcon, ShoppingBagIcon, TagIcon, ShoppingCartIcon,
  UsersIcon, DocumentTextIcon, LinkIcon, TruckIcon,
  ChartBarIcon, Cog6ToothIcon, SparklesIcon,
} from "@heroicons/react/24/outline";

const nav = [
  { label: "Dashboard", href: "/admin", icon: HomeIcon },
  { label: "Produkte", href: "/admin/products", icon: ShoppingBagIcon },
  { label: "Kategorien", href: "/admin/categories", icon: TagIcon },
  { label: "Bestellungen", href: "/admin/orders", icon: ShoppingCartIcon },
  { label: "Benutzer", href: "/admin/users", icon: UsersIcon },
  { label: "Blog", href: "/admin/blog", icon: DocumentTextIcon },
  { label: "Affiliates", href: "/admin/affiliates", icon: LinkIcon },
  { label: "Lieferanten", href: "/admin/suppliers", icon: TruckIcon },
  { label: "Berichte", href: "/admin/reports", icon: ChartBarIcon },
  { label: "Einstellungen", href: "/admin/settings", icon: Cog6ToothIcon },
];

export function AdminSidebar() {
  const path = usePathname();
  return (
    <aside className="hidden lg:flex flex-col w-56 bg-white border-r border-gray-100 px-3 py-6 shrink-0">
      <Link href="/" className="flex items-center gap-2 px-3 mb-8 font-serif font-semibold text-forest-700">
        <SparklesIcon className="h-5 w-5 text-forest-500" /> Admin
      </Link>
      <nav className="space-y-1 flex-1">
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={clsx(
              "flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition",
              path === item.href
                ? "bg-forest-600 text-white"
                : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
            )}
          >
            <item.icon className="h-4 w-4 shrink-0" />
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
