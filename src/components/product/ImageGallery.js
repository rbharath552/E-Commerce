"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export default function ImageGallery({ product }) {
  // In a real build, each product would have multiple angles.
  // We reuse the single placeholder image 3x to demonstrate the thumbnail-swap interaction.
  const images = [
    `/products/${product.id}.jpg`,
    `/products/${product.id}.jpg`,
    `/products/${product.id}.jpg`,
  ];
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col-reverse gap-4 sm:flex-row">
      <div className="flex shrink-0 gap-3 sm:flex-col">
        {images.map((src, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            aria-label={`View image ${i + 1}`}
            aria-current={active === i}
            className={cn(
              "relative h-16 w-16 overflow-hidden rounded-xl bg-[#F0F0F0] sm:h-20 sm:w-20",
              active === i && "ring-2 ring-black"
            )}
          >
            <Image src={src} alt="" fill className="object-contain p-1" />
          </button>
        ))}
      </div>

      <div className="relative aspect-square flex-1 overflow-hidden rounded-2xl bg-[#F0F0F0]">
        <Image
          src={images[active]}
          alt={product.name}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-contain p-6"
        />
      </div>
    </div>
  );
}
