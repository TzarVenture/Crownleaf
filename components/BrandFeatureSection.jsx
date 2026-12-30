import WpImage from "@/components/WpImage";
import Link from "next/link";
import { productHref } from "@/lib/brands";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import EnquiryLink from "@/components/EnquiryLink";

// The short description comes from WooCommerce as HTML. It is rendered here as plain text only.
function plainText(html, max = 200) {
  const text = String(html || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > max ? `${text.slice(0, max).trimEnd()}...` : text;
}

/**
 * BrandFeatureSection ("The featured edit")
 *
 * One spotlight product shown large, followed by four more in a row. All five come from
 * in-stock WooCommerce products passed in by app/page.js. Renders nothing when there are none.
 */
export default function BrandFeatureSection({ products = [] }) {
  const [spotlight, ...rest] = products || [];
  if (!spotlight) return null;
  const more = rest.slice(0, 4);

  const image = spotlight.images?.[0];
  const price = spotlight.price ? `₹${parseFloat(spotlight.price).toLocaleString("en-IN")}` : "Price on request";
  const summary = plainText(spotlight.short_description);
  const category = spotlight.categories?.[0]?.name;

  return (
    <section id="inventory" aria-label="Featured corporate gifts" className="py-14 sm:py-16 lg:py-20 bg-white border-y border-crown-line">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Collection"
          title="Corporate gifts and hampers, ready to brand"
          intro="In-stock favourites from our catalogue, available with your logo."
          href="/products"
          linkLabel="View all products"
        />

        {/* Spotlight */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-2 border border-crown-line bg-white">
          <Link
            href={productHref(spotlight)}
            className="relative block aspect-4/3 lg:aspect-auto lg:min-h-[480px] overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-crown-gold"
            aria-label={spotlight.name}
          >
            {image && (
              <WpImage
                image={image}
                display={640}
                alt={spotlight.name || "Featured CrownLeaf gift"}
                fill
                priority={false}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            )}
          </Link>
          <div className="p-6 sm:p-10 lg:p-14 flex flex-col justify-center">
            {category && (
              <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-crown-gold-hover mb-3">{category}</span>
            )}
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-crown-green leading-[1.15] text-balance">
              {spotlight.name}
            </h3>
            {summary && <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-crown-ink/75 max-w-md">{summary}</p>}
            <p className="mt-5 text-xl font-semibold text-crown-ink">{price}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href={spotlight.slug ? productHref(spotlight) : "/products"}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-control bg-crown-green hover:bg-crown-green-dark text-white text-xs font-bold uppercase tracking-[0.16em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold focus-visible:ring-offset-2"
              >
                <span>View product</span>
                <span aria-hidden="true">→</span>
              </Link>
              <EnquiryLink className="text-xs font-bold uppercase tracking-[0.16em] text-crown-green border-b border-crown-green/40 pt-3.5 sm:pt-0 pb-1 hover:text-crown-gold-hover hover:border-crown-gold-hover transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold">
                Enquire for Bulk Order
              </EnquiryLink>
            </div>
          </div>
        </Reveal>

        {more.length > 0 && (
          <div className="mt-4 sm:mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 lg:gap-5">
            {more.map((product, i) => (
              <Reveal key={product.id} index={i} className="h-full">
                <ProductCard product={product} variant="showcase" aspectRatio="aspect-square" />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
