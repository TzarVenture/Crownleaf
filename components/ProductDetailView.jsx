import Link from "next/link";
import ProductGallery from "@/components/ProductGallery";
import ProductActions from "@/components/ProductActions";
import ShareButtons from "@/components/ShareButtons";
import { SITE_URL, SALES_PHONE_DISPLAY, SALES_PHONE_TEL, formatINR } from "@/lib/site";
import { stripTags } from "@/lib/catalog";

/**
 * ProductDetailView
 *
 * Everything inside <main> for one product: gallery and purchase panel, specifications and
 * overview, and the bulk orders band. Shared by the normal product page and the Mokobara store
 * pages, so a change here applies to both.
 *
 * - `path`: where this page lives (used for structured data), e.g. "/product/some-gift"
 * - `brandName`: shown to search engines as the brand
 * - `breadcrumb`: links between "Home" and the product name, e.g. [{ label: "Mokobara", href: "/mokobara" }]
 */
export default function ProductDetailView({ product, variations, path, brandName = "CrownLeaf", breadcrumb = [] }) {
  const primaryCategory = product.categories && product.categories.length > 0 ? product.categories[0] : null;
  const hasDimensions =
    product.dimensions && (product.dimensions.length || product.dimensions.width || product.dimensions.height);

  // Price shown in the header. Variable products show the lowest option price.
  const optionPrices = variations.map((v) => Number.parseFloat(v.price)).filter(Number.isFinite);
  const isVariable = product.type === "variable";
  const priceValue = isVariable && optionPrices.length ? Math.min(...optionPrices) : Number.parseFloat(product.price);
  const hasPrice = Number.isFinite(priceValue) && priceValue > 0 && product.purchasable !== false;
  const hasPriceRange = isVariable && optionPrices.length > 1 && Math.max(...optionPrices) !== Math.min(...optionPrices);

  // Structured data so search engines can show price and availability
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: stripTags(product.short_description) || stripTags(product.description).slice(0, 300) || undefined,
    image: (product.images || []).map((i) => i.src),
    sku: product.sku || undefined,
    category: primaryCategory?.name,
    url: `${SITE_URL}${path}`,
    brand: { "@type": "Brand", name: brandName },
    ...(hasPrice
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "INR",
            price: String(priceValue),
            availability:
              product.stock_status === "instock" ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
            url: `${SITE_URL}${path}`,
          },
        }
      : {}),
  };

  const specs = [
    product.sku && ["SKU", product.sku],
    primaryCategory && ["Category", primaryCategory.name],
    product.weight && ["Weight", `${product.weight} kg`],
    hasDimensions && [
      "Dimensions",
      `${product.dimensions.length} × ${product.dimensions.width} × ${product.dimensions.height} cm`,
    ],
  ].filter(Boolean);

  return (
    <>
      <script
        type="application/ld+json"
        // Escape "<" so product text can never close the script tag
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* Hero split: gallery + purchase panel */}
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-8 pb-8 sm:pb-10 lg:pb-12">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-5 sm:mb-8 overflow-x-auto scrollbar-none">
          <ol className="flex items-center gap-2 text-xs text-crown-ink/70 font-medium whitespace-nowrap">
            <li className="shrink-0">
              <Link href="/" className="hover:text-crown-green">
                Home
              </Link>
            </li>
            <li className="shrink-0 text-crown-ink/40">/</li>
            {breadcrumb.map((crumb) => (
              <li key={crumb.href} className="shrink-0 flex items-center gap-2">
                <Link href={crumb.href} className="hover:text-crown-green">
                  {crumb.label}
                </Link>
                <span className="text-crown-ink/40">/</span>
              </li>
            ))}
            <li
              className="text-crown-green font-semibold truncate max-w-[140px] sm:max-w-xs md:max-w-md shrink"
              title={product.name}
            >
              {product.name}
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          <div className="lg:col-span-7 lg:sticky lg:top-6">
            <ProductGallery images={product.images || []} productName={product.name} />
          </div>

          <div className="lg:col-span-5 flex flex-col">
            {primaryCategory && (
              <span className="text-[11px] uppercase tracking-[0.24em] font-bold text-crown-gold-hover mb-3">
                {primaryCategory.name}
              </span>
            )}

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-crown-green tracking-tight leading-[1.15] text-balance">
              {product.name}
            </h1>

            {/* Price */}
            <div className="mt-5 flex items-baseline gap-3 flex-wrap">
              <div className="text-2xl sm:text-3xl font-bold text-crown-ink tracking-tight">
                {hasPrice ? (
                  <>
                    {hasPriceRange && <span className="text-sm font-semibold text-crown-ink/60 mr-1.5">From</span>}
                    {formatINR(priceValue)}
                  </>
                ) : (
                  "Available on request"
                )}
              </div>
              {!isVariable && hasPrice && product.regular_price && product.regular_price !== product.price && (
                <div className="text-sm line-through text-crown-ink/50">{formatINR(product.regular_price)}</div>
              )}
            </div>
            {hasPrice && (
              <p className="mt-1.5 text-[11px] text-crown-ink/60">
                Prices exclude shipping. Taxes, if applicable, are shown at payment.
              </p>
            )}

            {product.short_description && (
              <div
                className="mt-6 text-sm sm:text-[15px] text-crown-ink/80 leading-relaxed [&>p]:mb-3 [&>ul]:list-disc [&>ul]:pl-5"
                dangerouslySetInnerHTML={{ __html: product.short_description }}
              />
            )}

            {/* Options, quantity, add to cart / buy now, or quote request */}
            <div className="mt-7 pt-7 border-t border-crown-line">
              <ProductActions product={product} variations={variations} />
            </div>

            <div className="mt-7 pt-5 border-t border-crown-line">
              <ShareButtons title={product.name} />
            </div>
          </div>
        </div>
      </div>

      {/* Details: specifications + description from WordPress */}
      {(product.description || specs.length > 0) && (
        <section aria-label="Product details" className="bg-white border-b border-crown-line">
          <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 lg:pt-12 pb-12 sm:pb-14 lg:pb-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            {specs.length > 0 && (
              <div className="lg:col-span-4">
                <span className="block text-[11px] font-bold uppercase tracking-[0.24em] text-crown-gold-hover mb-3">
                  At a Glance
                </span>
                <h2 className="text-2xl font-bold tracking-tight text-crown-green mb-5">Specifications</h2>
                <dl className="border-t border-crown-line">
                  {specs.map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-6 py-3.5 border-b border-crown-line text-sm">
                      <dt className="text-crown-ink/60">{label}</dt>
                      <dd className="font-semibold text-crown-ink text-right">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {product.description && (
              <div className={specs.length > 0 ? "lg:col-span-8" : "lg:col-span-12"}>
                <span className="block text-[11px] font-bold uppercase tracking-[0.24em] text-crown-gold-hover mb-3">
                  Overview
                </span>
                <h2 className="text-2xl font-bold tracking-tight text-crown-green mb-5">About this gift</h2>
                <div
                  className="max-w-3xl text-sm sm:text-[15px] text-crown-ink/80 leading-relaxed [&>p]:mb-4 [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:mb-4 [&>ol]:list-decimal [&>ol]:pl-5 [&>ol]:mb-4 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-crown-green [&_h2]:mt-6 [&_h2]:mb-3 [&_h3]:text-base [&_h3]:font-bold [&_h3]:text-crown-green [&_h3]:mt-5 [&_h3]:mb-2 [&_strong]:text-crown-ink [&_a]:text-crown-gold-hover [&_a]:underline"
                  dangerouslySetInnerHTML={{ __html: product.description }}
                />
              </div>
            )}
          </div>
        </section>
      )}

      {/* Bulk and corporate orders band */}
      <section aria-label="Bulk and corporate orders" className="bg-crown-green">
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 lg:py-16">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 lg:gap-12">
            <div className="max-w-xl">
              <span className="block text-[11px] font-bold uppercase tracking-[0.24em] text-crown-gold-soft mb-3">
                Bulk and Corporate Orders
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-[1.15] text-balance">
                Ordering for a team? We brand and pack it for you.
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] text-white/75 leading-relaxed">
                Volume pricing, corporate logo engraving, custom packaging, and sample kits available.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href="/#enquiry"
                className="inline-flex items-center justify-center gap-2 h-12 px-7 bg-crown-gold hover:bg-crown-gold-hover text-white text-xs font-bold uppercase tracking-[0.16em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-crown-green"
              >
                <span>Request bulk quote</span>
                <span aria-hidden="true">→</span>
              </Link>
              <a
                href={`tel:${SALES_PHONE_TEL}`}
                className="text-xs font-bold uppercase tracking-[0.16em] text-white border-b border-white/40 pb-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold-soft"
              >
                Call {SALES_PHONE_DISPLAY}
              </a>
            </div>
          </div>

          <ul className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-3 border-t border-white/20">
            {[
              ["Custom Branding", "Laser and UV print"],
              ["Quality Assured", "Verified materials"],
              ["Pan-India Dispatch", "Insured transit"],
            ].map(([title, sub]) => (
              <li key={title} className="py-5 sm:py-6 sm:pr-6 border-b sm:border-b-0 border-white/15 last:border-b-0">
                <span className="block text-lg sm:text-xl font-bold text-crown-gold-soft">{title}</span>
                <span className="block mt-1 text-sm text-white/75">{sub}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
