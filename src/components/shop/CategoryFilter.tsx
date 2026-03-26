"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { clsx } from "clsx";
import type { Category } from "@prisma/client";

interface Props {
  categories: Category[];
  selected?: string;
}

export function CategoryFilter({ categories, selected }: Props) {
  return (
    <nav className="space-y-1">
      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Kategorien</p>
      <Link
        href="/shop"
        className={clsx(
          "block px-3 py-2 rounded-xl text-sm transition",
          !selected ? "bg-forest-600 text-white font-medium" : "text-gray-700 hover:bg-forest-50 hover:text-forest-700"
        )}
      >
        Alle Produkte
      </Link>
      {categories.map((cat) => (
        <Link
          key={cat.id}
          href={`/shop?category=${cat.slug}`}
          className={clsx(
            "block px-3 py-2 rounded-xl text-sm transition",
            selected === cat.slug
              ? "bg-forest-600 text-white font-medium"
              : "text-gray-700 hover:bg-forest-50 hover:text-forest-700"
          )}
        >
          {cat.name}
        </Link>
      ))}
    </nav>
  );
}
