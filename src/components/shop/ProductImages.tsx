"use client";
import { useState } from "react";
import Image from "next/image";
import type { ProductImage } from "@prisma/client";

interface Props {
  images: ProductImage[];
  name: string;
}

export function ProductImages({ images, name }: Props) {
  const [selected, setSelected] = useState(0);

  if (!images.length) {
    return (
      <div className="aspect-square rounded-3xl bg-forest-50 flex items-center justify-center text-8xl">
        🌿
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="relative aspect-square rounded-3xl overflow-hidden bg-gray-50">
        <Image
          src={images[selected].url}
          alt={images[selected].altText ?? name}
          fill
          className="object-cover"
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>
      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-1">
          {images.map((img, i) => (
            <button
              key={img.id}
              onClick={() => setSelected(i)}
              className={`relative shrink-0 h-16 w-16 rounded-xl overflow-hidden border-2 transition ${
                i === selected ? "border-forest-500" : "border-transparent"
              }`}
            >
              <Image src={img.url} alt={img.altText ?? ""} fill className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
