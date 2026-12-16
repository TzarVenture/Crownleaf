"use client";

import { useState, useEffect, useMemo, useCallback, useRef, useId, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";

// Standard Corporate Budget Tiers matching CrownLeaf catalog
const PRICE_TIERS = [
  { label: "All Prices", min: null, max: null },
  { label: "Under ₹1,000", min: null, max: 1000 },
  { label: "₹1,000 to ₹2,500", min: 1000, max: 2500 },
  { label: "₹2,500 to ₹5,000", min: 2500, max: 5000 },
  { label: "Above ₹5,000", min: 5000, max: null },
];

// Sort Options
const SORT_OPTIONS = [
  { value: "latest", label: "Latest Additions" },
  { value: "popularity", label: "Best Sellers" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "title_asc", label: "Alphabetical (A–Z)" },
];

// 24 divides evenly into the 2, 3 and 4 column grids, so the last row is never ragged.
const PER_PAGE = "24";

const formatRupees = (value) => `₹${Number(value).toLocaleString("en-IN")}`;

const controlFocus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crown-green";

function Chevron({ open }) {
  return (
    <svg
      className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}

// -------------------------------------------------------------
// Dropdown used by the Price and Sort controls. It lives at module level on purpose: a component
// defined inside the page component is rebuilt on every render, which made the price boxes lose
// focus after each keystroke. `children` is a function that receives { close }.
// -------------------------------------------------------------
function FilterDropdown({ label, value, active = false, className = "", panelClassName = "", children }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        className={`w-full h-10 px-3.5 inline-flex items-center justify-between gap-2.5 rounded-control border bg-white text-xs transition-colors hover:bg-crown-surface ${controlFocus} ${
          active || open ? "border-crown-green text-crown-green" : "border-crown-border text-crown-ink"
        }`}
      >
        <span className="flex items-baseline gap-1.5 min-w-0">
          <span className="text-stone-500 font-medium shrink-0">{label}</span>
          <span className="font-semibold truncate">{value}</span>
        </span>
        <Chevron open={open} />
      </button>

      {open && (
        <div
          id={panelId}
          className={`absolute top-full mt-2 z-30 w-[min(22rem,calc(100vw-2rem))] bg-white border border-crown-line rounded-panel shadow-lg ${panelClassName}`}
        >
          {children({ close })}
        </div>
      )}
    </div>
  );
}

// -------------------------------------------------------------
// Horizontal category strip: chips that scroll sideways, with arrow buttons on wider screens.
// The selected chip is centred whenever the selection changes.
// -------------------------------------------------------------
function CategoryStrip({ categories, loading, allCount, currentCategory, onSelect }) {
  const scrollerRef = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  const updateEdges = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft <= 1,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 1,
    });
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return undefined;
    updateEdges();
    const observer = new ResizeObserver(updateEdges);
    observer.observe(el);
    return () => observer.disconnect();
  }, [updateEdges, categories, loading]);

  // Keep the selected chip in view (a shared link or the mega menu can land on a category far to the right).
  useEffect(() => {
    const el = scrollerRef.current;
    const chip = el?.querySelector('[aria-pressed="true"]');
    if (!el || !chip) return;
    el.scrollTo({ left: chip.offsetLeft - (el.clientWidth - chip.offsetWidth) / 2, behavior: "auto" });
  }, [currentCategory, categories, loading]);

  const scrollByPage = (direction) => {
    const el = scrollerRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  };

  const isAll = currentCategory === "all" || !currentCategory;
  const chipBase = `shrink-0 snap-start h-10 sm:h-9 px-3.5 inline-flex items-center gap-1.5 rounded-control border text-xs whitespace-nowrap transition-colors ${controlFocus}`;
  const chipOn = "bg-crown-green border-crown-green text-white font-semibold";
  const chipOff = "bg-white border-crown-border text-crown-ink hover:bg-crown-surface";
  const arrowClass = `hidden sm:inline-flex shrink-0 w-9 h-9 items-center justify-center rounded-control border border-crown-border bg-white text-crown-ink transition-colors hover:bg-crown-surface disabled:opacity-30 disabled:hover:bg-white ${controlFocus}`;

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        aria-label="Scroll categories left"
        onClick={() => scrollByPage(-1)}
        disabled={edges.start}
        className={arrowClass}
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <div
        ref={scrollerRef}
        onScroll={updateEdges}
        role="group"
        aria-label="Filter by category"
        className="relative flex-1 min-w-0 flex gap-2 overflow-x-auto scrollbar-none snap-x scroll-px-4 -mx-4 px-4 sm:mx-0 sm:px-0 sm:scroll-px-0"
      >
        {loading ? (
          [88, 120, 104, 96, 132, 110, 92].map((w, i) => (
            <span
              key={i}
              aria-hidden="true"
              style={{ width: w }}
              className="shrink-0 h-10 sm:h-9 rounded-control bg-crown-surface"
            />
          ))
        ) : (
          <>
            <button
              type="button"
              aria-pressed={isAll}
              onClick={() => onSelect(null)}
              className={`${chipBase} ${isAll ? chipOn : chipOff}`}
            >
              <span>All Gifts</span>
              {allCount != null && (
                <span className={isAll ? "text-white/75" : "text-stone-400"}>{allCount}</span>
              )}
            </button>

            {categories.map((cat) => {
              const selected = currentCategory === cat.slug || currentCategory === String(cat.id);
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onSelect(cat.slug)}
                  className={`${chipBase} ${selected ? chipOn : chipOff}`}
                >
                  <span>{cat.name}</span>
                  <span className={selected ? "text-white/75" : "text-stone-400"}>{cat.count}</span>
                </button>
              );
            })}
          </>
        )}
      </div>

      <button
        type="button"
        aria-label="Scroll categories right"
        onClick={() => scrollByPage(1)}
        disabled={edges.end}
        className={arrowClass}
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}

function ProductsCatalogContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Read current filter state from URL search params
  const currentCategory = searchParams.get("category") || "all";
  const currentMinPrice = searchParams.get("min_price") || "";
  const currentMaxPrice = searchParams.get("max_price") || "";
  const currentSort = searchParams.get("sort") || "latest";
  const currentSearch = searchParams.get("search") || "";
  const currentPage = parseInt(searchParams.get("page") || "1", 10);

  // Local state
  const [categories, setCategories] = useState([]);
  const [allProductsCount, setAllProductsCount] = useState(null);
  const [categoriesLoading, setCategoriesLoading] = useState(true);

  // Results are stored together with the query they belong to, so "loading" is simply
  // "the results on screen are for an older query".
  const queryKey = searchParams.toString();
  const [result, setResult] = useState({ key: null, products: [], total: 0, totalPages: 1, failed: false });
  const productsLoading = result.key !== queryKey;
  const { products, total: totalProducts, totalPages } = result;

  // Search and price boxes are editable drafts. They reset whenever the URL changes
  // (state adjusted while rendering, the React-recommended pattern for this).
  const [searchInput, setSearchInput] = useState(currentSearch);
  const [syncedSearch, setSyncedSearch] = useState(currentSearch);
  if (syncedSearch !== currentSearch) {
    setSyncedSearch(currentSearch);
    setSearchInput(currentSearch);
  }

  const [customMin, setCustomMin] = useState(currentMinPrice);
  const [customMax, setCustomMax] = useState(currentMaxPrice);
  const [syncedPrice, setSyncedPrice] = useState(`${currentMinPrice}|${currentMaxPrice}`);
  if (syncedPrice !== `${currentMinPrice}|${currentMaxPrice}`) {
    setSyncedPrice(`${currentMinPrice}|${currentMaxPrice}`);
    setCustomMin(currentMinPrice);
    setCustomMax(currentMaxPrice);
  }

  // Fetch Categories from WooCommerce API
  useEffect(() => {
    async function loadCategories() {
      try {
        const res = await fetch("/api/products/categories");
        if (res.ok) {
          const data = await res.json();
          setCategories(data.categories || []);
          setAllProductsCount(data.totalProducts || null);
        }
      } catch (err) {
        console.error("Failed to load WooCommerce categories:", err);
      } finally {
        setCategoriesLoading(false);
      }
    }
    loadCategories();
  }, []);

  // Update URL helper
  const updateQuery = useCallback(
    (updates) => {
      const params = new URLSearchParams(searchParams.toString());

      Object.entries(updates).forEach(([key, value]) => {
        if (value === null || value === undefined || value === "" || value === "all") {
          params.delete(key);
        } else {
          params.set(key, String(value));
        }
      });

      // Reset page to 1 whenever any filter other than page changes
      if (!("page" in updates)) {
        params.delete("page");
      }

      router.push(`/products?${params.toString()}`, { scroll: false });
    },
    [router, searchParams]
  );

  // Fetch products from WooCommerce whenever the URL parameters change
  useEffect(() => {
    let ignore = false;

    async function loadProducts() {
      const params = new URLSearchParams(queryKey);
      if (!params.has("per_page")) {
        params.set("per_page", PER_PAGE);
      }

      try {
        const res = await fetch(`/api/products?${params.toString()}`);
        if (!res.ok) {
          throw new Error("Failed to load products");
        }
        const data = await res.json();
        if (!ignore) {
          setResult({
            key: queryKey,
            products: data.products || [],
            total: data.total || 0,
            totalPages: data.totalPages || 1,
            failed: false,
          });
        }
      } catch (err) {
        console.error("Failed to load products:", err);
        if (!ignore) setResult({ key: queryKey, products: [], total: 0, totalPages: 1, failed: true });
      }
    }

    loadProducts();
    return () => {
      ignore = true;
    };
  }, [queryKey]);

  // Handle live search submission
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    updateQuery({ search: searchInput.trim() });
  };

  const handleClearSearch = () => {
    setSearchInput("");
    updateQuery({ search: null });
  };

  // Handle custom price apply
  const handleApplyCustomPrice = (e) => {
    e.preventDefault();
    updateQuery({
      min_price: customMin ? parseFloat(customMin) : null,
      max_price: customMax ? parseFloat(customMax) : null,
    });
  };

  // Check which price tier is active (-1 means a custom range)
  const activePriceTierIndex = useMemo(() => {
    const minVal = currentMinPrice ? parseFloat(currentMinPrice) : null;
    const maxVal = currentMaxPrice ? parseFloat(currentMaxPrice) : null;

    if (minVal === null && maxVal === null) return 0;
    const idx = PRICE_TIERS.findIndex(
      (t) => t.min === minVal && t.max === maxVal
    );
    return idx !== -1 ? idx : -1;
  }, [currentMinPrice, currentMaxPrice]);

  // Text shown on the Price button
  const priceButtonValue = useMemo(() => {
    if (activePriceTierIndex > 0) return PRICE_TIERS[activePriceTierIndex].label;
    if (activePriceTierIndex === 0) return "Any";
    if (currentMinPrice && currentMaxPrice) {
      return `${formatRupees(currentMinPrice)} – ${formatRupees(currentMaxPrice)}`;
    }
    return currentMinPrice ? `Above ${formatRupees(currentMinPrice)}` : `Under ${formatRupees(currentMaxPrice)}`;
  }, [activePriceTierIndex, currentMinPrice, currentMaxPrice]);

  const currentSortLabel = (SORT_OPTIONS.find((o) => o.value === currentSort) || SORT_OPTIONS[0]).label;

  // Active Category Name
  const activeCategoryObj = useMemo(() => {
    if (!currentCategory || currentCategory === "all") return null;
    return categories.find(
      (c) => c.slug === currentCategory || String(c.id) === currentCategory
    );
  }, [categories, currentCategory]);

  const activeCategoryTitle = activeCategoryObj
    ? activeCategoryObj.name
    : "All Corporate Gifts";

  // Total active filter count
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (currentCategory && currentCategory !== "all") count++;
    if (currentMinPrice || currentMaxPrice) count++;
    if (currentSearch) count++;
    return count;
  }, [currentCategory, currentMinPrice, currentMaxPrice, currentSearch]);

  // Clear all filters
  const handleClearAll = () => {
    router.push("/products", { scroll: false });
  };

  const gridClass =
    "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-7 sm:gap-x-6 sm:gap-y-9";

  return (
    <div className="min-h-screen bg-white text-stone-900 flex flex-col justify-between">
      <Navbar />

      <main id="main-content" className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20 w-full">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="text-xs text-stone-500 mb-3 sm:mb-5 flex items-center gap-1.5">
          <Link href="/" className="inline-block py-2.5 sm:py-0 hover:underline text-stone-600">
            Home
          </Link>
          <span>&gt;</span>
          <Link href="/products" className="inline-block py-2.5 sm:py-0 hover:underline text-stone-600">
            Corporate Gifts
          </Link>
          {activeCategoryObj && (
            <>
              <span>&gt;</span>
              <span className="text-stone-900 font-semibold">{activeCategoryObj.name}</span>
            </>
          )}
        </nav>

        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-crown-gold-hover">
              Corporate Catalog
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-crown-green mt-1 tracking-tight">
              {activeCategoryTitle}
            </h1>
            <p className="text-xs text-stone-500 mt-1 max-w-xl">
              Curated corporate gifts, bespoke employee welcome hampers, and branded executive sets.
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="text-stone-500" aria-live="polite">
              {productsLoading ? "Loading products..." : `Showing ${products.length} of ${totalProducts} items`}
            </span>
            {activeFiltersCount > 0 && (
              <button
                type="button"
                onClick={handleClearAll}
                className={`font-semibold text-crown-gold-hover underline underline-offset-2 hover:text-crown-gold-deep rounded-control ${controlFocus}`}
              >
                Clear all filters
              </button>
            )}
          </div>
        </div>

        {/* ======================================================== */}
        {/* Filter bar: category chips on top, search / price / sort */}
        {/* underneath. Everything is visible, nothing is in a drawer. */}
        {/* ======================================================== */}
        <div className="border-y border-crown-line py-4 space-y-3 mb-8">
          <CategoryStrip
            categories={categories}
            loading={categoriesLoading}
            allCount={allProductsCount}
            currentCategory={currentCategory}
            onSelect={(slug) => updateQuery({ category: slug })}
          />

          <div className="flex flex-col lg:flex-row lg:items-center gap-3">
            {/* Search */}
            <form onSubmit={handleSearchSubmit} role="search" className="relative lg:flex-1 lg:max-w-sm">
              <input
                type="text"
                aria-label="Search products"
                placeholder="Search gifts, journals, bottles..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full h-10 pl-9 pr-9 bg-white border border-crown-border rounded-control text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:border-crown-green"
              />
              <svg
                className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>

              {searchInput && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={handleClearSearch}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-control text-stone-400 hover:text-stone-700 text-xs font-bold"
                >
                  ✕
                </button>
              )}
            </form>

            <div className="flex items-center gap-2 lg:ml-auto">
              {/* Price */}
              <FilterDropdown
                label="Price"
                value={priceButtonValue}
                active={activePriceTierIndex !== 0}
                className="flex-1 lg:flex-none lg:w-56"
                panelClassName="left-0 lg:left-auto lg:right-0"
              >
                {({ close }) => (
                  <div className="p-4">
                    <div role="radiogroup" aria-label="Price range" className="space-y-0.5">
                      {PRICE_TIERS.map((tier, idx) => {
                        const selected = activePriceTierIndex === idx;
                        return (
                          <button
                            key={tier.label}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => {
                              updateQuery({ min_price: tier.min, max_price: tier.max });
                              close();
                            }}
                            className={`w-full flex items-center gap-2.5 px-2.5 h-9 rounded-control text-xs text-left transition-colors ${controlFocus} ${
                              selected
                                ? "bg-crown-surface text-crown-green font-semibold"
                                : "text-stone-700 hover:bg-crown-surface"
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                                selected ? "border-crown-green bg-crown-green" : "border-crown-border bg-white"
                              }`}
                            >
                              {selected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                            </span>
                            {tier.label}
                          </button>
                        );
                      })}
                    </div>

                    <form
                      onSubmit={(e) => {
                        handleApplyCustomPrice(e);
                        close();
                      }}
                      className="mt-3 pt-3 border-t border-crown-line"
                    >
                      <p className="text-[11px] font-bold uppercase tracking-wider text-stone-900 mb-2">
                        Custom range
                      </p>
                      <div className="flex items-center gap-2">
                        <div className="relative flex-1">
                          <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-stone-400 text-xs" aria-hidden="true">₹</span>
                          <input
                            type="number"
                            min="0"
                            inputMode="numeric"
                            aria-label="Minimum price"
                            placeholder="Min"
                            value={customMin}
                            onChange={(e) => setCustomMin(e.target.value)}
                            className="w-full h-9 pl-6 pr-2 text-xs border border-crown-border rounded-control bg-white focus:outline-none focus:border-crown-green"
                          />
                        </div>
                        <span className="text-stone-400 text-xs" aria-hidden="true">–</span>
                        <div className="relative flex-1">
                          <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-stone-400 text-xs" aria-hidden="true">₹</span>
                          <input
                            type="number"
                            min="0"
                            inputMode="numeric"
                            aria-label="Maximum price"
                            placeholder="Max"
                            value={customMax}
                            onChange={(e) => setCustomMax(e.target.value)}
                            className="w-full h-9 pl-6 pr-2 text-xs border border-crown-border rounded-control bg-white focus:outline-none focus:border-crown-green"
                          />
                        </div>
                      </div>
                      <button
                        type="submit"
                        className={`mt-2.5 w-full h-9 bg-crown-green hover:bg-crown-forest text-white text-xs font-semibold rounded-control transition-colors ${controlFocus}`}
                      >
                        Apply price
                      </button>
                    </form>
                  </div>
                )}
              </FilterDropdown>

              {/* Sort */}
              <FilterDropdown
                label="Sort"
                value={currentSortLabel}
                className="flex-1 lg:flex-none lg:w-64"
                panelClassName="right-0"
              >
                {({ close }) => (
                  <div role="radiogroup" aria-label="Sort products" className="p-2 space-y-0.5">
                    {SORT_OPTIONS.map((opt) => {
                      const selected = currentSort === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => {
                            updateQuery({ sort: opt.value === "latest" ? null : opt.value });
                            close();
                          }}
                          className={`w-full flex items-center justify-between gap-3 px-3 h-9 rounded-control text-xs text-left transition-colors ${controlFocus} ${
                            selected
                              ? "bg-crown-surface text-crown-green font-semibold"
                              : "text-stone-700 hover:bg-crown-surface"
                          }`}
                        >
                          <span>{opt.label}</span>
                          {selected && (
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </FilterDropdown>
            </div>
          </div>
        </div>

        {/* Products */}
        <section className="space-y-6">
          {productsLoading ? (
            /* Static skeleton matching ProductCard dimensions */
            <div className={gridClass} aria-hidden="true">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="flex flex-col">
                  <div className="aspect-square bg-crown-surface w-full" />
                  <div className="pt-2.5 space-y-2">
                    <div className="h-3.5 bg-crown-surface rounded w-4/5" />
                    <div className="h-3 bg-crown-surface rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            /* Empty State */
            <div className="border border-stone-200 rounded p-12 text-center my-6">
              <h3 className="text-base font-bold text-crown-green mb-1">
                {result.failed ? "We couldn't load the products" : "No products found"}
              </h3>
              <p className="text-xs text-stone-600 max-w-sm mx-auto mb-5">
                {result.failed
                  ? "Something went wrong while loading the catalogue. Please try again in a moment."
                  : "We couldn't find any items matching your selected criteria. Try adjusting your filters."}
              </p>
              <button
                type="button"
                onClick={result.failed ? () => window.location.reload() : handleClearAll}
                className="px-6 py-2.5 bg-crown-gold-hover hover:bg-crown-gold-deep text-white text-xs font-semibold rounded-control transition"
              >
                {result.failed ? "Try Again" : "Reset Filters"}
              </button>
            </div>
          ) : (
            /* Native ProductCard Grid */
            <div className={gridClass}>
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="pt-10 flex items-center justify-center gap-1.5 border-t border-stone-200 mt-10">
              <button
                type="button"
                onClick={() => updateQuery({ page: Math.max(1, currentPage - 1) })}
                disabled={currentPage <= 1 || productsLoading}
                className="px-3 py-2.5 sm:py-1.5 border border-stone-300 rounded-control text-xs text-stone-800 hover:bg-stone-50 disabled:opacity-30 transition font-medium"
              >
                ← Prev
              </button>

              <div className="flex items-center gap-1 px-2">
                {[...Array(totalPages)].map((_, i) => {
                  const pageNum = i + 1;
                  const isActive = pageNum === currentPage;

                  if (
                    pageNum === 1 ||
                    pageNum === totalPages ||
                    (pageNum >= currentPage - 1 && pageNum <= currentPage + 1)
                  ) {
                    return (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => updateQuery({ page: pageNum })}
                        disabled={productsLoading}
                        className={`w-9 h-9 sm:w-7 sm:h-7 rounded-control text-xs font-medium transition flex items-center justify-center ${
                          isActive
                            ? "bg-crown-green text-white"
                            : "border border-stone-300 text-stone-700 hover:bg-stone-50"
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  }

                  if (pageNum === currentPage - 2 || pageNum === currentPage + 2) {
                    return (
                      <span key={pageNum} className="text-stone-400 text-xs px-0.5">
                        ...
                      </span>
                    );
                  }

                  return null;
                })}
              </div>

              <button
                type="button"
                onClick={() => updateQuery({ page: Math.min(totalPages, currentPage + 1) })}
                disabled={currentPage >= totalPages || productsLoading}
                className="px-3 py-2.5 sm:py-1.5 border border-stone-300 rounded-control text-xs text-stone-800 hover:bg-stone-50 disabled:opacity-30 transition font-medium"
              >
                Next →
              </button>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center">
          <div className="flex flex-col items-center gap-2">
            <div className="w-8 h-8 border-2 border-stone-300 border-t-crown-green rounded-full animate-spin" />
            <span className="text-xs text-stone-500 uppercase tracking-wider">
              Loading Products...
            </span>
          </div>
        </div>
      }
    >
      <ProductsCatalogContent />
    </Suspense>
  );
}
