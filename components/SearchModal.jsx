"use client";

import { useState, useEffect, useRef } from "react";
import WpImage from "@/components/WpImage";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useFocusTrap } from "@/lib/useFocusTrap";
import { formatINR } from "@/lib/site";
import { hidesPrice, productHref } from "@/lib/brands";
import TypingPlaceholder from "@/components/TypingPlaceholder";
import EnquiryLink from "@/components/EnquiryLink";

const TRENDING_SEARCHES = [
  "Gift Sets",
  "Laptop Sleeve",
  "Luggage Tag",
  "Drinkware",
  "Passport Cover",
  "Cable Organizer",
  "Vegan Leather",
];

// Suggestions typed into the empty search field, one after another. Edit freely.
const SEARCH_PHRASES = [
  "Search welcome kits",
  "Search drinkware",
  "Search executive gifts",
  "Search journals and notebooks",
  "Search eco-friendly gifts",
];

// Shortcuts shown before the visitor types. Slugs match WooCommerce (the live site spells eco-friendly "eco-freindly").
const QUICK_CATEGORIES = [
  { name: "Employee Welcome Kits", slug: "welcome-kit" },
  { name: "Drinkware", slug: "drinkware" },
  { name: "Executive Gifts", slug: "executive-gifts" },
  { name: "Client Gifts", slug: "client-gifts" },
  { name: "Journals", slug: "journals" },
  { name: "Eco-friendly Gifts", slug: "eco-freindly" },
];

/**
 * Search dialog. Mount it only while it is open (the navbar does this), so every opening starts
 * with a clean state and no reset logic is needed.
 */
export default function SearchModal({ onClose }) {
  const router = useRouter();
  const inputRef = useRef(null);
  const dialogRef = useRef(null);

  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  // Results are stored with the query they belong to so stale answers are never shown
  const [found, setFound] = useState({ query: "", products: [], total: 0 });

  const trimmed = query.trim();
  const hasSearched = trimmed.length > 0;
  const results = found.query === trimmed ? found.products : [];
  const totalCount = found.query === trimmed ? found.total : 0;

  // Keyboard: focus moves into the dialog, Tab stays inside, Escape closes
  useFocusTrap(dialogRef, true, onClose);

  // Lock page scroll while the dialog is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // Debounced search against our own API
  useEffect(() => {
    if (!trimmed) return undefined;
    let ignore = false;

    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/products?search=${encodeURIComponent(trimmed)}&per_page=6`);
        const data = res.ok ? await res.json() : { products: [], total: 0 };
        if (!ignore) setFound({ query: trimmed, products: data.products || [], total: data.total || 0 });
      } catch (err) {
        console.error("Search fetch error:", err);
        if (!ignore) setFound({ query: trimmed, products: [], total: 0 });
      } finally {
        if (!ignore) setLoading(false);
      }
    }, 280);

    return () => {
      ignore = true;
      clearTimeout(timer);
    };
  }, [trimmed]);

  const handleChange = (value) => {
    setQuery(value);
    setLoading(value.trim().length > 0);
  };

  // Submit search directly to /products?search=...
  const handleSubmit = (e) => {
    e.preventDefault();
    if (trimmed) {
      onClose();
      router.push(`/products?search=${encodeURIComponent(trimmed)}`);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-12 sm:pt-20 px-3 sm:px-4 bg-black/50"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Search products"
        className="w-full max-w-3xl bg-white border border-crown-line rounded-panel overflow-hidden flex flex-col max-h-[85vh]"
      >
        {/* Search field */}
        <form onSubmit={handleSubmit} className="relative flex items-center px-5 sm:px-7 h-[72px] sm:h-20 border-b border-crown-line gap-4">
          <svg className="w-6 h-6 text-crown-green shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>

          <label htmlFor="site-search" className="sr-only">
            Search gifts and products
          </label>
          <div className="relative flex-1 min-w-0">
            <input
              id="site-search"
              ref={inputRef}
              type="text"
              inputMode="search"
              enterKeyHint="search"
              autoComplete="off"
              value={query}
              onChange={(e) => handleChange(e.target.value)}
              className="w-full bg-transparent text-base sm:text-xl text-crown-green placeholder-crown-ink/45 focus:outline-none font-semibold"
            />
            {/* Types suggestions while the field is empty (decorative; the label above names the field) */}
            {!query && (
              <TypingPlaceholder
                phrases={SEARCH_PHRASES}
                className="pointer-events-none absolute inset-y-0 left-0 right-0 flex items-center truncate text-base sm:text-xl font-semibold text-crown-ink/45"
              />
            )}
          </div>

          {/* One cross only: clears the text when there is some, closes the popup when the field is empty */}
          <button
            type="button"
            onClick={() => {
              if (query) {
                handleChange("");
                inputRef.current?.focus();
              } else {
                onClose();
              }
            }}
            className="w-9 h-9 shrink-0 flex items-center justify-center rounded-control text-crown-ink/60 hover:text-crown-green border border-crown-line focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold"
            aria-label={query ? "Clear search" : "Close search"}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </form>

        <div className="overflow-y-auto flex-1" aria-live="polite">
          {/* Before typing: trending searches and category shortcuts */}
          {!hasSearched && (
            <div className="p-5 sm:p-7 space-y-8">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.24em] text-crown-gold-hover mb-3.5">Trending Searches</div>
                <div className="flex flex-wrap gap-2">
                  {TRENDING_SEARCHES.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => {
                        handleChange(term);
                        inputRef.current?.focus();
                      }}
                      className="px-4 py-2 rounded-control text-xs font-semibold text-crown-green bg-white border border-crown-line hover:bg-crown-green hover:text-white hover:border-crown-green transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.24em] text-crown-gold-hover mb-1">Browse by Category</div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-8">
                  {QUICK_CATEGORIES.map((cat) => (
                    <li key={cat.slug} className="border-b border-crown-line">
                      <Link
                        href={`/products?category=${cat.slug}`}
                        onClick={onClose}
                        className="group flex items-center justify-between py-3.5 text-sm font-semibold text-crown-green hover:text-crown-gold-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold"
                      >
                        <span>{cat.name}</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* While typing: results */}
          {hasSearched && (
            <div className="p-5 sm:p-7">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.24em] text-crown-gold-hover mb-2">
                <span>
                  {loading
                    ? "Searching..."
                    : results.length > 0
                    ? `Found ${totalCount} ${totalCount === 1 ? "Product" : "Products"}`
                    : "No Results"}
                </span>
                {results.length > 0 && (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="text-crown-green normal-case tracking-normal font-bold text-xs border-b border-crown-green/40 pb-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold"
                  >
                    View all results &rarr;
                  </button>
                )}
              </div>

              {!loading && results.length === 0 && (
                <div className="py-10">
                  <p className="text-base font-semibold text-crown-green">No products matching &ldquo;{trimmed}&rdquo;</p>
                  <p className="text-sm text-crown-ink/70 mt-1.5">
                    Try searching for &ldquo;sleeve&rdquo;, &ldquo;gift&rdquo;, &ldquo;bag&rdquo;, or &ldquo;leather&rdquo;.
                  </p>
                  <EnquiryLink onBeforeOpen={onClose} className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-crown-green border-b border-crown-green/40 pt-3.5 sm:pt-0 pb-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold">
                    <span>Ask us for a custom gift</span>
                    <span aria-hidden="true">→</span>
                  </EnquiryLink>
                </div>
              )}

              <div className="divide-y divide-crown-line">
                {results.map((product) => {
                  const imageSrc = product.images?.[0] || null;
                  const price = product.price ? formatINR(product.price) : null;
                  const regularPrice =
                    product.regular_price && product.regular_price !== product.price ? formatINR(product.regular_price) : null;
                  const categoryName = product.categories?.[0]?.name || null;

                  return (
                    <Link
                      key={product.id}
                      href={productHref(product)}
                      onClick={onClose}
                      className="flex items-center gap-4 sm:gap-5 py-3.5 group hover:bg-crown-canvas px-2 -mx-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold"
                    >
                      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-crown-surface overflow-hidden shrink-0 relative">
                        {imageSrc ? (
                          <WpImage image={imageSrc} display={96} alt={product.name} fill sizes="80px" className="object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-crown-ink/40 text-[11px]">No img</div>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        {categoryName && (
                          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-crown-gold-hover">{categoryName}</span>
                        )}
                        <h4 className="text-sm sm:text-base font-semibold text-crown-green group-hover:text-crown-gold-hover truncate">
                          {product.name}
                        </h4>
                        <div className="flex items-center gap-2 mt-0.5">
                          {price ? (
                            <span className="text-sm font-bold text-crown-ink">{price}</span>
                          ) : (
                            <span className="text-xs text-crown-ink/60">
                              {hidesPrice(product) ? "Enquire for bulk order" : "Price on request"}
                            </span>
                          )}
                          {regularPrice && <span className="text-[11px] text-crown-ink/50 line-through">{regularPrice}</span>}
                        </div>
                      </div>

                      <span className="text-crown-gold-hover shrink-0" aria-hidden="true">
                        →
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {results.length > 0 ? (
          <div className="bg-crown-surface border-t border-crown-line px-5 sm:px-7 py-3.5 flex items-center justify-between gap-4 text-xs">
            <span className="text-crown-ink/60 text-[11px] hidden sm:inline">
              Press <kbd className="font-semibold text-crown-green bg-white px-1.5 py-0.5 border border-crown-line">Enter</kbd> to see all
            </span>
            <button
              type="button"
              onClick={handleSubmit}
              className="h-10 px-5 rounded-control bg-crown-green hover:bg-crown-green-dark text-white font-bold text-[11px] uppercase tracking-[0.16em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold focus-visible:ring-offset-2"
            >
              See all results ({totalCount}) &rarr;
            </button>
          </div>
        ) : (
          !hasSearched && (
            <div className="bg-crown-surface border-t border-crown-line px-5 sm:px-7 py-3.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-xs">
              <span className="text-crown-ink/70">Ordering for a team?</span>
              <EnquiryLink onBeforeOpen={onClose} className="font-bold uppercase tracking-[0.16em] text-crown-green border-b border-crown-green/40 pb-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold">
                Enquire for Bulk Order &rarr;
              </EnquiryLink>
            </div>
          )
        )}
      </div>
    </div>
  );
}
