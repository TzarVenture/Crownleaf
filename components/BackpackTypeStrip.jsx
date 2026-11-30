"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";

const arrowClass =
  "hidden md:flex absolute top-[38%] -translate-y-1/2 z-10 w-10 h-10 items-center justify-center bg-white border border-crown-line text-crown-green hover:bg-crown-green hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold cursor-pointer";

/**
 * BackpackTypeStrip
 *
 * The row of backpack types at the top of the Mokobara store pages. Each card links to that
 * backpack's page. The strip lives in the shared layout, so it stays in place (and keeps its
 * scroll position) while only the product below it changes.
 *
 * `items` are { slug, name, price, image }. The selected type comes from the address; on
 * /mokobara itself the first one is selected.
 */
export default function BackpackTypeStrip({ items }) {
  const segment = useSelectedLayoutSegment();
  const activeSlug = segment || items[0]?.slug;
  const scroller = useRef(null);

  // Bring the selected type into view, centred, without moving the page itself
  useEffect(() => {
    const box = scroller.current;
    const card = box?.querySelector('[aria-current="page"]')?.parentElement;
    if (!box || !card) return;
    box.scrollTo({ left: card.offsetLeft - (box.clientWidth - card.clientWidth) / 2, behavior: "auto" });
  }, [activeSlug]);

  const scrollBy = (direction) => {
    const box = scroller.current;
    if (box) box.scrollBy({ left: direction * box.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <nav aria-label="Mokobara backpack types" className="relative">
      <button type="button" aria-label="Show earlier backpack types" onClick={() => scrollBy(-1)} className={`${arrowClass} left-2`}>
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <path d="M15 5l-7 7 7 7" />
        </svg>
      </button>
      <button type="button" aria-label="Show more backpack types" onClick={() => scrollBy(1)} className={`${arrowClass} right-2`}>
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div ref={scroller} className="overflow-x-auto scrollbar-none">
        <ul className="flex gap-3 sm:gap-4 w-max pb-1">
          {items.map((item) => {
            const active = item.slug === activeSlug;
            return (
              <li key={item.slug} className="shrink-0 w-[128px] sm:w-[148px]">
                <Link
                  href={`/mokobara/${item.slug}`}
                  scroll={false}
                  aria-current={active ? "page" : undefined}
                  className={`block border-b-[3px] focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold ${
                    active ? "border-crown-gold" : "border-transparent"
                  }`}
                >
                  <span className="relative block aspect-square overflow-hidden">
                    {item.image && (
                      <Image src={item.image} alt="" fill sizes="148px" className="object-cover" />
                    )}
                  </span>
                  <span
                    className={`block mt-2.5 text-xs sm:text-[13px] leading-snug line-clamp-2 min-h-[2.75em] ${
                      active ? "font-bold text-crown-green" : "font-semibold text-crown-ink/80"
                    }`}
                  >
                    {item.name}
                  </span>
                  {item.price && <span className="block mt-0.5 mb-2 text-xs text-crown-ink/60">{item.price}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
