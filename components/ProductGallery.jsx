"use client";

import { useState } from "react";
import WpImage from "@/components/WpImage";

/**
 * Product gallery: a large photo that fills its frame (100% width and height, no padding or
 * background) with thumbnails beside it on desktop (vertical column) and below it on phones.
 */
export default function ProductGallery({ images = [], productName = "Product" }) {
  const [selectedImage, setSelectedImage] = useState(images[0]?.src || null);
  const current = (images || []).find((img) => img.src === selectedImage) || images?.[0];

  if (!images || images.length === 0) {
    return (
      <div className="aspect-square w-full bg-crown-surface flex items-center justify-center p-8 text-crown-ink/50 text-xs font-semibold uppercase tracking-wider">
        No Images Available
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row-reverse gap-3 sm:gap-4">
      {/* Main photo */}
      <div className="relative aspect-square w-full lg:flex-1 overflow-hidden">
        {selectedImage ? (
          <WpImage
            image={current}
            display={640}
            alt={productName}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-crown-ink/50 text-xs font-medium">
            Image Preview Unavailable
          </div>
        )}
      </div>

      {/* Thumbnails: row on phones, column on desktop */}
      {images.length > 1 && (
        <div className="flex lg:flex-col items-center gap-2.5 sm:gap-3 overflow-x-auto lg:overflow-y-auto lg:max-h-[640px] p-1 scrollbar-none overscroll-x-contain lg:w-20 lg:shrink-0">
          {images.map((img, index) => {
            const isSelected = selectedImage === img.src;
            return (
              <button
                key={img.id || index}
                type="button"
                onClick={() => setSelectedImage(img.src)}
                aria-pressed={isSelected}
                className={`relative w-16 h-16 sm:w-20 sm:h-20 overflow-hidden shrink-0 border-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold focus-visible:ring-offset-2 ${
                  isSelected ? "border-crown-gold" : "border-crown-line opacity-75"
                }`}
                aria-label={`View image ${index + 1}`}
              >
                <WpImage
                  image={img}
                  display={80}
                  alt={img.alt || `${productName} thumbnail ${index + 1}`}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
