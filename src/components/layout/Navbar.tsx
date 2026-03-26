"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  ShoppingCartIcon, MagnifyingGlassIcon, UserIcon,
  Bars3Icon, XMarkIcon, SparklesIcon,
} from "@heroicons/react/24/outline";
import { useCartStore } from "@/store/cart";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Navbar() {
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);
  const totalItems = useCartStore((s) => s.totalItems());

  const navigation = [
    {
      label: t("shop"),
      href: "/shop" as const,
      children: [
        { label: t("sustainableHome"), href: "/shop/sustainable-home" as const },
        { label: t("personalCare"), href: "/shop/personal-care" as const },
        { label: t("foodBeverages"), href: "/shop/food-beverages" as const },
        { label: t("giftBoxes"), href: "/shop/gift-boxes" as const },
      ],
    },
    { label: t("producers"), href: "/producers" as const },
    { label: t("blog"), href: "/blog" as const },
    { label: t("subscriptions"), href: "/subscriptions" as const },
    { label: t("affiliate"), href: "/affiliate" as const },
    { label: t("about"), href: "/about" as const },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-serif text-xl font-semibold text-forest-700">
            <SparklesIcon className="h-6 w-6 text-forest-500" />
            Grüne Markt
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navigation.map((item) =>
              item.children ? (
                <div key={item.label} className="relative group">
                  <button className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-forest-700 transition">
                    {item.label}
                  </button>
                  <div className="absolute top-full left-0 pt-2 hidden group-hover:block">
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 py-2 min-w-[200px]">
                      {item.children.map((c) => (
                        <Link key={c.href} href={c.href as never}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-forest-50 hover:text-forest-700">
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link key={item.label} href={item.href as never}
                  className="text-sm font-medium text-gray-700 hover:text-forest-700 transition">
                  {item.label}
                </Link>
              )
            )}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <Link href="/search" className="p-2 rounded-full hover:bg-gray-100 transition" aria-label={t("search")}>
              <MagnifyingGlassIcon className="h-5 w-5 text-gray-700" />
            </Link>
            <Link href="/account" className="p-2 rounded-full hover:bg-gray-100 transition" aria-label={t("account")}>
              <UserIcon className="h-5 w-5 text-gray-700" />
            </Link>
            <Link href="/cart" className="relative p-2 rounded-full hover:bg-gray-100 transition" aria-label={t("cart")}>
              <ShoppingCartIcon className="h-5 w-5 text-gray-700" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-forest-600 text-[10px] font-bold text-white">
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </Link>
            <button className="lg:hidden p-2 rounded-full hover:bg-gray-100"
              onClick={() => setOpen(!open)} aria-label={open ? t("closeMenu") : t("openMenu")}>
              {open ? <XMarkIcon className="h-5 w-5" /> : <Bars3Icon className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-1">
          {navigation.map((item) => (
            <div key={item.label}>
              <Link href={(item.href ?? "#") as never}
                className="block py-2 text-sm font-medium text-gray-800 hover:text-forest-700"
                onClick={() => setOpen(false)}>
                {item.label}
              </Link>
              {item.children && (
                <div className="pl-4 space-y-1">
                  {item.children.map((c) => (
                    <Link key={c.href} href={c.href as never}
                      className="block py-1.5 text-sm text-gray-600 hover:text-forest-700"
                      onClick={() => setOpen(false)}>
                      {c.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
