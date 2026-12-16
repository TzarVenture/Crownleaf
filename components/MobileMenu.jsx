"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { OCCASIONS, PRODUCTS, BUDGETS, BRANDS } from "@/components/MegaMenu";
import { useFocusTrap } from "@/lib/useFocusTrap";
import { SALES_PHONE_TEL, whatsappLink } from "@/lib/site";

// Second level of the menu: the same groups as the desktop mega menu, from the same data.
const bySlug = (items) => items.map((item) => ({ name: item.name, href: `/products?category=${item.slug}` }));
const SECTIONS = [
  { title: "By Occasion", items: bySlug(OCCASIONS) },
  { title: "By Product", items: bySlug(PRODUCTS) },
  { title: "By Budget", items: BUDGETS },
  { title: "By Brand", items: BRANDS },
];

// First level, below "Corporate Gifts" (which opens the second level). Category slugs match WooCommerce.
const PRIMARY_LINKS = [
  { name: "Welcome Kits", href: "/products?category=welcome-kit" },
  { name: "Drinkware", href: "/products?category=drinkware" },
  { name: "Executive Gifts", href: "/products?category=executive-gifts" },
  { name: "Journals", href: "/products?category=journals" },
  { name: "Mokobara", href: "/mokobara" },
  { name: "About Us", href: "/about-us" },
  { name: "Contact Us", href: "/contact-us" },
];

// Motion: the panel eases out quickly and settles softly on the way in, and leaves a little faster.
const SLIDE_MS = 320;
const CLOSE_RESET_MS = 400; // wait until the panel is fully gone before returning to the first level
const SWIPE_CLOSE_PX = 100;

const focusRing =
  "focus:outline-none focus-visible:bg-crown-surface focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-crown-gold";
const primaryRow = `flex items-center justify-between gap-3 w-full min-h-14 px-6 text-left text-[15px] font-bold uppercase tracking-[0.1em] text-crown-green transition-colors active:bg-crown-surface ${focusRing}`;
const linkRow = `flex items-center justify-between gap-3 w-full min-h-12 px-6 text-sm text-crown-ink transition-colors active:bg-crown-surface ${focusRing}`;
const contactButton = `inline-flex items-center justify-center gap-2 h-12 rounded-control border border-crown-border text-xs font-bold uppercase tracking-[0.14em] text-crown-green transition-colors active:bg-crown-surface hover:bg-crown-surface ${focusRing}`;

function Chevron({ direction = "right", className = "w-4 h-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d={direction === "right" ? "M9 5l7 7-7 7" : "M15 19l-7-7 7-7"} />
    </svg>
  );
}

/**
 * Menu for phones and tablets: a panel that slides in from the right. The first level lists the main
 * items; "Corporate Gifts" slides over to a second level. `onClose` must be a stable function.
 */
export default function MobileMenu({ open, onClose }) {
  const [shopOpen, setShopOpen] = useState(false);
  const drawerRef = useRef(null);
  const backdropRef = useRef(null);
  const shopRowRef = useRef(null);
  const backRef = useRef(null);
  const lastShopOpen = useRef(false);
  const drag = useRef(null);

  // Keep keyboard focus inside the panel while it is open; Escape closes it
  useFocusTrap(drawerRef, open, onClose);

  // Lock page scroll while open, and close if the window grows into the desktop layout
  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = (event) => {
      if (event.matches) onClose();
    };
    desktop.addEventListener("change", onChange);
    return () => {
      document.body.style.overflow = "";
      desktop.removeEventListener("change", onChange);
    };
  }, [open, onClose]);

  // After the panel has left, go back to the first level so it opens the same way every time
  useEffect(() => {
    if (open) return undefined;
    const timer = setTimeout(() => setShopOpen(false), CLOSE_RESET_MS);
    return () => clearTimeout(timer);
  }, [open]);

  // Moving between levels moves keyboard focus with it (preventScroll: the second level is still sliding in)
  useEffect(() => {
    if (lastShopOpen.current === shopOpen) return;
    lastShopOpen.current = shopOpen;
    if (!open) return;
    (shopOpen ? backRef : shopRowRef).current?.focus({ preventScroll: true });
  }, [shopOpen, open]);

  // Swipe right to dismiss: the panel follows the finger, then either leaves or springs back
  const onTouchStart = (event) => {
    const touch = event.touches[0];
    drag.current = { x: touch.clientX, y: touch.clientY, dx: 0, axis: null };
  };
  const onTouchMove = (event) => {
    const d = drag.current;
    const drawer = drawerRef.current;
    const backdrop = backdropRef.current;
    if (!d || !drawer || !backdrop) return;
    const touch = event.touches[0];
    const dx = touch.clientX - d.x;
    const dy = touch.clientY - d.y;
    if (!d.axis) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      d.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      if (d.axis === "x") {
        drawer.style.transition = "none";
        backdrop.style.transition = "none";
      }
    }
    if (d.axis !== "x") return;
    d.dx = Math.max(0, dx);
    drawer.style.transform = `translateX(${d.dx}px)`;
    backdrop.style.opacity = String(1 - Math.min(1, d.dx / drawer.offsetWidth));
  };
  const onTouchEnd = () => {
    const d = drag.current;
    drag.current = null;
    const drawer = drawerRef.current;
    const backdrop = backdropRef.current;
    if (!d || d.axis !== "x" || !drawer || !backdrop) return;
    drawer.style.transition = "";
    drawer.style.transform = "";
    backdrop.style.transition = "";
    backdrop.style.opacity = "";
    if (d.dx > SWIPE_CLOSE_PX) onClose();
  };

  return (
    <div
      // overflow-clip, not overflow-hidden: a hidden box can still be scrolled by focus(), which would
      // drag the off-screen panel into view instantly and cancel the slide
      className={`lg:hidden fixed inset-0 z-[60] overflow-clip ${
        // Visible straight away when opening (so focus can move in); hidden only once the slide-out has ended
        open ? "visible" : "invisible pointer-events-none transition-[visibility] duration-[250ms]"
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Main menu"
    >
      <div
        ref={backdropRef}
        onClick={onClose}
        aria-hidden="true"
        className={`absolute inset-0 bg-crown-green-dark/50 transition-opacity motion-reduce:transition-none ${
          open
            ? "opacity-100 duration-[350ms] ease-[cubic-bezier(0.32,0.72,0,1)]"
            : "opacity-0 duration-[250ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
        }`}
      />

      <div
        id="mobile-menu"
        ref={drawerRef}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onTouchCancel={onTouchEnd}
        className={`absolute inset-y-0 right-0 w-[88vw] max-w-sm bg-white shadow-2xl flex flex-col touch-pan-y will-change-transform transition-transform motion-reduce:transition-none ${
          open
            ? "translate-x-0 duration-[350ms] ease-[cubic-bezier(0.32,0.72,0,1)]"
            : "translate-x-full duration-[250ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
        }`}
      >
        {/* Close */}
        <div className="h-14 shrink-0 px-6 border-b border-crown-line flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className={`w-11 h-11 -mr-3 rounded-control flex items-center justify-center text-crown-green hover:bg-crown-surface ${focusRing}`}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Two levels side by side; the strip slides one panel-width to the left to reveal the second */}
        <div className="relative flex-1 min-h-0 overflow-clip">
          <div
            style={{ transitionDuration: `${SLIDE_MS}ms` }}
            className={`flex h-full w-[200%] transition-transform ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${
              shopOpen ? "-translate-x-1/2" : "translate-x-0"
            }`}
          >
            {/* Level 1 */}
            <nav aria-label="Main" inert={shopOpen} className="w-1/2 h-full overflow-y-auto overscroll-contain">
              <ul className="divide-y divide-crown-line border-b border-crown-line">
                <li>
                  <button ref={shopRowRef} type="button" onClick={() => setShopOpen(true)} className={primaryRow}>
                    <span>Corporate Gifts</span>
                    <Chevron />
                  </button>
                </li>
                {PRIMARY_LINKS.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} onClick={onClose} className={primaryRow}>
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Level 2 */}
            <div inert={!shopOpen} className="w-1/2 h-full overflow-y-auto overscroll-contain">
              <button
                ref={backRef}
                type="button"
                onClick={() => setShopOpen(false)}
                className={`sticky top-0 z-10 bg-white border-b border-crown-line ${primaryRow}`}
              >
                <span className="flex items-center gap-3">
                  <Chevron direction="left" />
                  Corporate Gifts
                </span>
              </button>

              <Link href="/products" onClick={onClose} className={`${linkRow} font-bold text-crown-green border-b border-crown-line`}>
                <span>View all products</span>
                <span aria-hidden="true">→</span>
              </Link>

              {SECTIONS.map((section) => (
                <section key={section.title} className="pt-6 last:pb-6">
                  <h3 className="px-6 pb-2 text-[11px] font-bold uppercase tracking-[0.24em] text-crown-gold-hover">
                    {section.title}
                  </h3>
                  <ul>
                    {section.items.map((item) => (
                      <li key={item.name}>
                        <Link href={item.href} onClick={onClose} className={linkRow}>
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="shrink-0 grid grid-cols-2 gap-3 px-6 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] border-t border-crown-line">
          <a href={`tel:${SALES_PHONE_TEL}`} className={contactButton}>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.95.68l1.5 4.5a1 1 0 01-.5 1.2l-2.26 1.13a11 11 0 005.52 5.52l1.13-2.26a1 1 0 011.2-.5l4.5 1.5a1 1 0 01.68.95V19a2 2 0 01-2 2h-1C9.72 21 3 14.28 3 6V5z"
              />
            </svg>
            <span>Call</span>
          </a>
          <a
            href={whatsappLink("Hi Crownleaf, I would like to enquire about corporate gifting.")}
            target="_blank"
            rel="noopener noreferrer"
            className={contactButton}
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
            </svg>
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
