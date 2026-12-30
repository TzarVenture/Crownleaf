import WpImage from "@/components/WpImage";
import Link from "next/link";
import { hidesPrice, productHref } from "@/lib/brands";

/**
 * Compact, End-to-End Product Card Component
 *
 * Requirements:
 * 1. Product image displayed end-to-end (full-bleed, edge-to-edge)
 * 2. On card hover, smooth crossfade to next image in product gallery
 * 3. Compact padding and typography for streamlined scanning
 * 4. 2-line clamped title with strike-through MRP
 */
export default function ProductCard({
  product,
  aspectRatio = "aspect-square",
  className = "",
  // "default" keeps the original look used on other pages; "showcase" is the framed home page card
  variant = "default",
}) {
  if (!product) return null;
  const showcase = variant === "showcase";

  const primaryImage =
    product.images && product.images.length > 0 ? product.images[0] : null;
  const secondaryImage =
    product.images && product.images.length > 1 ? product.images[1] : null;
  const slug = product.slug || "";

  // Price & MRP formatting
  const rawPrice = product.price ? parseFloat(product.price) : null;
  const rawRegularPrice = product.regular_price
    ? parseFloat(product.regular_price)
    : null;

  const formattedPrice =
    rawPrice !== null
      ? `₹${rawPrice.toLocaleString("en-IN")}`
      : "Price On Request";

  const showMrp =
    rawRegularPrice !== null &&
    rawPrice !== null &&
    rawRegularPrice > rawPrice;

  const formattedMrp = showMrp
    ? `₹${rawRegularPrice.toLocaleString("en-IN")}`
    : null;

  return (
    <article
      className={`h-full flex flex-col rounded-none overflow-hidden select-none ${
        showcase
          ? "bg-white border border-crown-line"
          : "bg-transparent"
      } ${className}`}
    >
      <Link
        href={productHref(product)}
        className="group flex flex-col h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold"
      >
        {/* 1. Image fills the whole stage (no background colour). Hover only swaps to the second gallery image. */}
        <div
          className={`relative ${aspectRatio} w-full overflow-hidden shrink-0`}
        >
          {primaryImage ? (
            <>
              {/* Primary Image */}
              <WpImage
                image={primaryImage}
                display={330}
                alt={product.name || "CrownLeaf Corporate Gift"}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className={`object-cover ${secondaryImage ? "transition-opacity duration-300 group-hover:opacity-0" : ""}`}
              />

              {/* Secondary Image on Hover (from gallery) */}
              {secondaryImage && (
                <WpImage
                  image={secondaryImage}
                  display={330}
                  alt={`${product.name || "CrownLeaf Corporate Gift"} - Alternate view`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                />
              )}
            </>
          ) : (
            <div className="w-full h-full flex items-center justify-center text-crown-ink/50 text-[11px] uppercase tracking-wider font-medium">
              Image Not Available
            </div>
          )}
        </div>

        {/* 2. Compact Content Stage: Title & Price */}
        <div
          className={`flex-1 flex flex-col justify-between ${
            showcase ? "p-3.5 sm:p-4 border-t border-crown-line" : "pt-2.5 sm:pt-3 pb-1 px-0.5 sm:px-1"
          }`}
        >
          <div className="flex flex-1 flex-col">
            {/* Title: up to 3 lines on phones (half-width cards), 2 from sm up; the price row sits at the bottom so rows line up */}
            <h3
              title={product.name}
              className={`text-xs sm:text-sm leading-snug line-clamp-3 sm:line-clamp-2 sm:min-h-10 ${
                showcase ? "font-semibold text-crown-green" : "font-medium text-crown-ink"
              }`}
            >
              {product.name}
            </h3>

            {/* Price with MRP strike-through directly below title in refined medium weight */}
            <div className="mt-auto pt-1.5 flex items-baseline gap-2 flex-wrap">
              <span className="text-xs sm:text-sm font-medium text-crown-ink">
                {hidesPrice(product) ? "Enquire for bulk order" : formattedPrice}
              </span>

              {showMrp && !hidesPrice(product) && (
                <span className="text-[11px] sm:text-xs text-crown-ink/50 line-through font-normal">
                  {formattedMrp}
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}
