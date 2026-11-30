"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import SearchModal from "@/components/SearchModal";
import MegaMenu from "@/components/MegaMenu";
import { SALES_PHONE_DISPLAY, SALES_PHONE_TEL } from "@/lib/site";

const OPEN_DELAY_MS = 80;
const CLOSE_DELAY_MS = 160;

// The header's call-to-action. It opens the bulk enquiry form on the home page.
const CTA_LABEL = "Get Bulk Pricing";

// Categories shown as main menu items on wide screens. Slugs match WooCommerce.
const MENU_CATEGORIES = [
  { name: "Welcome Kits", slug: "welcome-kit" },
  { name: "Drinkware", slug: "drinkware" },
  { name: "Executive Gifts", slug: "executive-gifts" },
];

// Desktop top-level links fill the bar's height (easy to hit); the underline is drawn on the label,
// directly under the text, in gold on hover, keyboard focus, and for the current section.
const topLinkBase =
  "group whitespace-nowrap text-crown-green hover:text-crown-gold-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-crown-gold";
const topLinkClass = `inline-flex items-center ${topLinkBase}`;
const labelClass = "inline-flex items-center border-b-2 pb-1 border-transparent group-hover:border-crown-gold group-focus-visible:border-crown-gold";

const iconButtonClass =
  "relative w-11 h-11 lg:w-10 lg:h-10 shrink-0 border border-crown-line bg-white text-crown-green hover:border-crown-green flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold";

export default function Navbar() {
  const pathname = usePathname();
  // Menus count as open only on the page where they were opened, so they close by themselves after navigating
  const [menuOpenPath, setMenuOpenPath] = useState(null);
  const mobileMenuOpen = menuOpenPath === pathname;
  const setMobileMenuOpen = (open) => setMenuOpenPath(open ? pathname : null);
  const [shopOpenPath, setShopOpenPath] = useState(null);
  const shopOpen = shopOpenPath === pathname;
  const [mobileShopOpen, setMobileShopOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const { cart, openCart } = useCart();

  const navRef = useRef(null);
  const shopButtonRef = useRef(null);
  const timerRef = useRef(null);

  const closeShop = () => {
    clearTimeout(timerRef.current);
    setShopOpenPath(null);
  };
  const openShop = () => {
    clearTimeout(timerRef.current);
    setShopOpenPath(pathname);
  };
  const scheduleOpen = () => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(openShop, OPEN_DELAY_MS);
  };
  const scheduleClose = () => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(closeShop, CLOSE_DELAY_MS);
  };

  // Close the desktop menu on Escape (focus goes back to its button) or a click outside the header
  useEffect(() => {
    if (!shopOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setShopOpenPath(null);
        shopButtonRef.current?.focus();
      }
    };
    const onPointerDown = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setShopOpenPath(null);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [shopOpen]);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  // Global keyboard shortcut: Cmd+K / Ctrl+K opens search
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setShopOpenPath(null);
        setSearchModalOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Dynamically set --navbar-height CSS variable on root for exact sticky offsets.
  // Only the main bar is sticky (the announcement bar scrolls away), so this is the main bar's height.
  useEffect(() => {
    const updateNavHeight = () => {
      const header = document.getElementById("site-header");
      if (header) {
        document.documentElement.style.setProperty("--navbar-height", `${header.offsetHeight}px`);
      }
    };
    updateNavHeight();
    window.addEventListener("resize", updateNavHeight);
    return () => window.removeEventListener("resize", updateNavHeight);
  }, []);

  const openSearch = () => {
    closeShop();
    setSearchModalOpen(true);
  };
  const openCartDrawer = () => {
    closeShop();
    openCart();
  };

  const shopActive = pathname.startsWith("/products") || pathname.startsWith("/product/");

  return (
    <>
      {/* 1. Announcement bar: scrolls away with the page */}
      <div className="bg-crown-green text-white text-[11px] sm:text-xs">
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-center sm:text-left">
          <p className="tracking-wide text-white/90 sm:whitespace-nowrap">
            <span className="hidden sm:inline font-bold uppercase tracking-[0.2em] text-crown-gold-soft mr-2">Corporate Gifting</span>
            Bulk and custom orders across India
          </p>
          {/* Tablet shows the main number; the two direct lines join it on desktop. Numbers never wrap. */}
          <div className="hidden sm:flex items-center whitespace-nowrap text-white/85">
            <a href={`tel:${SALES_PHONE_TEL}`} className="lg:pr-4 hover:text-white">
              {SALES_PHONE_DISPLAY}
            </a>
            <a href="tel:+917304056607" className="hidden lg:block lg:px-4 lg:border-l lg:border-white/25 hover:text-white">
              +91 7304056607
            </a>
            <a href="tel:+919004250252" className="hidden lg:block lg:pl-4 lg:border-l lg:border-white/25 hover:text-white">
              +91 9004250252
            </a>
          </div>
        </div>
      </div>

      {/* 2. Main bar: sticky */}
      <header id="site-header" className="sticky top-0 z-40 w-full bg-white">
        <nav ref={navRef} aria-label="Main" className="relative border-b border-crown-line bg-white">
          <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[76px] flex items-center justify-between gap-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-4">
            {/* Left: Brand Logo */}
            <Link
              href="/"
              className="inline-flex items-center shrink-0 lg:justify-self-start focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold"
            >
              <Image
                src="/images/logo.png"
                alt="Crown Leaf - Corporate Gifting"
                width={180}
                height={55}
                priority
                className="w-32 sm:w-40 md:w-44 h-auto object-contain"
              />
            </Link>

            {/* Center: Desktop Navigation Links */}
            <div className="hidden lg:flex self-stretch items-stretch gap-7 xl:gap-5 text-[13px] font-bold uppercase tracking-[0.1em]">
              <button
                ref={shopButtonRef}
                type="button"
                aria-expanded={shopOpen}
                aria-controls="mega-menu"
                onClick={() => (shopOpen ? closeShop() : openShop())}
                onMouseEnter={scheduleOpen}
                onMouseLeave={scheduleClose}
                className={`${topLinkClass} uppercase tracking-[0.1em] ${shopActive || shopOpen ? "text-crown-gold-hover" : ""}`}
              >
                <span className={`${labelClass} gap-1.5 ${shopActive || shopOpen ? "border-crown-gold" : ""}`}>
                Corporate Gifts
                <svg
                  className={`w-3 h-3 ${shopOpen ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
                </span>
              </button>
              {/* Wide screens: popular categories straight in the menu (there is no room for them on narrower desktops) */}
              {MENU_CATEGORIES.map((cat) => (
                <Link key={cat.slug} href={`/products?category=${cat.slug}`} className={`hidden xl:inline-flex items-center ${topLinkBase}`}>
                  <span className={labelClass}>{cat.name}</span>
                </Link>
              ))}
              {/* Narrower desktops keep Bulk Enquiry here; on wide screens the Get Bulk Pricing button covers it */}
              <Link href="/#enquiry" className={`inline-flex items-center xl:hidden ${topLinkBase}`}>
                <span className={labelClass}>Bulk Enquiry</span>
              </Link>
            </div>

            {/* Right: search, cart, call to action (tablet and up) */}
            <div className="hidden sm:flex items-center gap-3 lg:gap-2 lg:justify-self-end">
              <button
                type="button"
                onClick={openSearch}
                className={iconButtonClass}
                aria-label="Search products"
                title="Search products"
              >
                <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              <button
                type="button"
                onClick={openCartDrawer}
                className={iconButtonClass}
                aria-label={`Open shopping cart with ${cart.itemsCount} items`}
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {cart.itemsCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-crown-gold-hover text-white text-[10px] font-bold min-w-5 h-5 px-1 flex items-center justify-center">
                    {cart.itemsCount}
                  </span>
                )}
              </button>

              <Link
                href="/#enquiry"
                className="inline-flex items-center gap-2 shrink-0 whitespace-nowrap h-11 px-6 lg:h-10 lg:px-4 text-xs lg:text-[11px] font-bold uppercase tracking-[0.14em] bg-crown-green text-white hover:bg-crown-green-dark transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold focus-visible:ring-offset-2"
              >
                <span>{CTA_LABEL}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            {/* Phone actions: Search + Cart */}
            <div className="flex sm:hidden items-center gap-2 ml-auto">
              <button type="button" onClick={openSearch} className={`${iconButtonClass} w-10 h-10`} aria-label="Search products">
                <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              <button
                type="button"
                onClick={openCartDrawer}
                className={`${iconButtonClass} w-10 h-10`}
                aria-label={`Open shopping cart with ${cart.itemsCount} items`}
              >
                <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {cart.itemsCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-crown-gold-hover text-white text-[9px] font-bold min-w-4.5 h-4.5 px-1 flex items-center justify-center">
                    {cart.itemsCount}
                  </span>
                )}
              </button>
            </div>

            {/* Hamburger: everything below the desktop breakpoint */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden -mr-2 p-2 text-crown-green focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Desktop mega menu panel */}
          {shopOpen && (
            <div
              id="mega-menu"
              role="region"
              aria-label="Corporate gifts menu"
              onMouseEnter={openShop}
              onMouseLeave={scheduleClose}
              className="mega-fade hidden lg:block absolute left-0 right-0 top-full bg-white border-b border-crown-line"
            >
              <div className="max-w-[1300px] mx-auto px-8 py-9">
                <MegaMenu onNavigate={closeShop} layout="desktop" />
              </div>
            </div>
          )}

          {/* Mobile and tablet drawer */}
          {mobileMenuOpen && (
            <div
              id="mobile-menu"
              className="lg:hidden bg-white border-t border-crown-line px-4 sm:px-6 pt-4 pb-6 space-y-3 max-h-[calc(100vh-var(--navbar-height,76px))] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openSearch();
                }}
                className="w-full flex items-center gap-2.5 px-3.5 h-12 bg-crown-canvas border border-crown-line text-crown-ink/60 text-xs text-left sm:hidden"
              >
                <svg className="w-4 h-4 text-crown-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <span>Search gifts, categories...</span>
              </button>

              <div className="divide-y divide-crown-line">
                <button
                  type="button"
                  onClick={() => setMobileShopOpen((open) => !open)}
                  aria-expanded={mobileShopOpen}
                  className="w-full flex items-center justify-between text-sm font-bold uppercase tracking-[0.1em] text-crown-green min-h-12 py-2.5"
                >
                  <span>Corporate Gifts</span>
                  <svg
                    className={`w-4 h-4 ${mobileShopOpen ? "rotate-180" : ""}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {mobileShopOpen && (
                  <div className="py-5">
                    <MegaMenu onNavigate={() => setMobileMenuOpen(false)} layout="mobile" />
                  </div>
                )}
                <Link
                  href="/#enquiry"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center min-h-12 text-sm font-bold uppercase tracking-[0.1em] text-crown-green py-2.5"
                >
                  Bulk Enquiry
                </Link>
              </div>

              <div className="pt-2 text-[11px] text-crown-ink/70 space-y-1">
                <div>
                  Direct Call:{" "}
                  <a href={`tel:${SALES_PHONE_TEL}`} className="font-semibold text-crown-green underline">
                    {SALES_PHONE_DISPLAY}
                  </a>
                </div>
                <div>
                  WhatsApp:{" "}
                  <a href="https://wa.me/917760775875" className="font-semibold text-crown-green underline">
                    {SALES_PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="pt-2 sm:hidden">
                <Link
                  href="/#enquiry"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full h-12 px-5 text-xs font-bold uppercase tracking-[0.14em] bg-crown-green text-white hover:bg-crown-green-dark"
                >
                  <span>{CTA_LABEL}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Global Search Modal */}
      {searchModalOpen && <SearchModal onClose={() => setSearchModalOpen(false)} />}
    </>
  );
}
