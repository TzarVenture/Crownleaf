"use client";

import { useState } from "react";
import Link from "next/link";
import { SALES_PHONE_DISPLAY, SALES_PHONE_TEL, whatsappLink } from "@/lib/site";
import { BUDGET_BANDS } from "@/lib/budgets";
import EnquiryLink from "@/components/EnquiryLink";

/**
 * Mega menu content: the four link columns and the bulk bar.
 *
 * To change the menu, edit the data below. Category slugs must match WooCommerce
 * (the live site spells eco-friendly "eco-freindly"). Brands have no products in WooCommerce
 * yet, so every brand links to the full catalogue; when brand products exist, change each
 * `href` (for example "/products?brand=philips") and nothing else.
 */
export const OCCASIONS = [
  { name: "Employee Welcome Kits", slug: "welcome-kit" },
  { name: "Work Anniversary Gifts", slug: "work-anniversary-gifts" },
  { name: "Rewards and Recognition", slug: "rewards-and-recognition" },
  { name: "Client Gifts", slug: "client-gifts" },
  { name: "Employee Gifts", slug: "employee-gifts" },
  { name: "Executive Gifts", slug: "executive-gifts" },
];

export const PRODUCTS = [
  { name: "Drinkware", slug: "drinkware" },
  { name: "Journals", slug: "journals" },
  { name: "Desk Essentials", slug: "desk-essentials" },
  { name: "Travel Gifts", slug: "travel-gifts" },
  { name: "Eco-friendly Gifts", slug: "eco-freindly" },
  { name: "Vegan Free", slug: "vegan-free" },
  { name: "Promotional Gifts", slug: "promotional-gifts" },
];

// The same price bands as the home page "Shop by budget" section (lib/budgets.js)
export const BUDGETS = BUDGET_BANDS.map((band) => ({ name: band.menuLabel, href: band.href }));

// Shown in this order. The first VISIBLE_BRANDS are always visible; the rest sit behind "View more".
const VISIBLE_BRANDS = 6;
export const BRANDS = [
  { name: "Mokobara", href: "/mokobara" },
  { name: "Philips", href: "/products" },
  { name: "Carnival", href: "/products" },
  { name: "Cello", href: "/products" },
  { name: "Boat", href: "/products" },
  { name: "Panasonic", href: "/products" },
  { name: "Borosil", href: "/products" },
  { name: "Morify", href: "/products" },
];

const linkClass =
  "flex items-baseline justify-between gap-3 py-2 text-sm text-crown-ink hover:text-crown-gold-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold";

function ColumnTitle({ children }) {
  return (
    <h3 className="text-[11px] font-bold uppercase tracking-[0.24em] text-crown-gold-hover mb-3 pb-3 border-b border-crown-line">
      {children}
    </h3>
  );
}

function CategoryLinks({ items, onNavigate }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.slug}>
          <Link href={`/products?category=${item.slug}`} onClick={onNavigate} className={linkClass}>
            <span>{item.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function MegaMenu({ onNavigate, layout = "desktop" }) {
  const [showAllBrands, setShowAllBrands] = useState(false);
  const brands = showAllBrands ? BRANDS : BRANDS.slice(0, VISIBLE_BRANDS);
  const hasMoreBrands = BRANDS.length > VISIBLE_BRANDS;
  const desktop = layout === "desktop";

  return (
    <div>
      <div className={desktop ? "grid grid-cols-4 gap-10" : "space-y-7"}>
        <div>
          <ColumnTitle>By Occasion</ColumnTitle>
          <CategoryLinks items={OCCASIONS} onNavigate={onNavigate} />
        </div>

        <div>
          <ColumnTitle>By Product</ColumnTitle>
          <CategoryLinks items={PRODUCTS} onNavigate={onNavigate} />
        </div>

        <div>
          <ColumnTitle>By Budget</ColumnTitle>
          <ul>
            {BUDGETS.map((budget) => (
              <li key={budget.name}>
                <Link href={budget.href} onClick={onNavigate} className={linkClass}>
                  <span>{budget.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <ColumnTitle>By Brand</ColumnTitle>
          <ul>
            {brands.map((brand) => (
              <li key={brand.name}>
                <Link href={brand.href} onClick={onNavigate} className={linkClass}>
                  <span>{brand.name}</span>
                </Link>
              </li>
            ))}
          </ul>
          {hasMoreBrands && (
            <button
              type="button"
              onClick={() => setShowAllBrands((open) => !open)}
              aria-expanded={showAllBrands}
              className="mt-2 inline-flex items-center gap-2 py-1 text-xs font-bold uppercase tracking-[0.16em] text-crown-green border-b border-crown-green/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold"
            >
              {showAllBrands ? "View less" : "View more"}
            </button>
          )}
        </div>
      </div>

      {/* Bulk and custom orders bar */}
      <div
        className={`mt-8 pt-5 border-t border-crown-line flex flex-wrap items-center gap-x-8 gap-y-3 text-xs font-bold uppercase tracking-[0.14em] ${
          desktop ? "justify-between" : ""
        }`}
      >
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <EnquiryLink onBeforeOpen={onNavigate} className="text-crown-green hover:text-crown-gold-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold">
            Bulk Enquiry
          </EnquiryLink>
          <EnquiryLink onBeforeOpen={onNavigate} className="text-crown-green hover:text-crown-gold-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold">
            Custom Logo Branding
          </EnquiryLink>
          <a
            href={`tel:${SALES_PHONE_TEL}`}
            className="text-crown-green hover:text-crown-gold-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold"
          >
            Call {SALES_PHONE_DISPLAY}
          </a>
          <a
            href={whatsappLink("Hi Crownleaf, I would like to enquire about corporate gifting.")}
            target="_blank"
            rel="noopener noreferrer"
            className="text-crown-green hover:text-crown-gold-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold"
          >
            WhatsApp
          </a>
        </div>
        <Link
          href="/products"
          onClick={onNavigate}
          className="inline-flex items-center gap-2 text-crown-green border-b border-crown-green/40 pb-1 hover:text-crown-gold-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold"
        >
          <span>View all products</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
