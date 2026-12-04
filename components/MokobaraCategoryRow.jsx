"use client";

import { useEffect, useRef } from "react";
import WpImage from "@/components/WpImage";
import Link from "next/link";
import { useSelectedLayoutSegments } from "next/navigation";

/**
 * MokobaraCategoryRow
 *
 * The row of category tiles under the hero. Each tile links to that category's list. It lives in
 * the shared layout, so it stays in place (and keeps its scroll position) while the products
 * below change. The selected category comes from the address: /mokobara is the first category.
 *
 * `items` are { slug, name, count, image, href }.
 */
export default function MokobaraCategoryRow({ items }) {
  const segments = useSelectedLayoutSegments();
  const activeSlug = segments[0] === "category" && segments[1] ? segments[1] : items[0]?.slug;
  const scroller = useRef(null);

  // On phones the row scrolls: bring the selected tile into view without moving the page itself
  useEffect(() => {
    const box = scroller.current;
    const tile = box?.querySelector('[aria-current="page"]')?.parentElement;
    if (!box || !tile || box.scrollWidth <= box.clientWidth) return;
    box.scrollTo({ left: tile.offsetLeft - (box.clientWidth - tile.clientWidth) / 2, behavior: "auto" });
  }, [activeSlug]);

  return (
    <nav aria-label="Mokobara categories">
      <div ref={scroller} className="overflow-x-auto scrollbar-none">
        <ul className="flex gap-3 sm:gap-4 w-max lg:w-full">
          {items.map((item) => {
            const active = item.slug === activeSlug;
            return (
              <li key={item.slug} className="shrink-0 w-[136px] sm:w-[160px] lg:w-auto lg:flex-1 lg:min-w-0">
                <Link
                  href={item.href}
                  scroll={false}
                  aria-current={active ? "page" : undefined}
                  className={`block border-b-[3px] focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold ${
                    active ? "border-crown-gold" : "border-transparent"
                  }`}
                >
                  <span className="relative block aspect-square overflow-hidden bg-crown-surface">
                    {item.image && <WpImage image={item.image} display={200} alt="" fill sizes="(max-width: 1024px) 160px, 200px" className="object-cover" />}
                  </span>
                  <span
                    className={`block mt-3 text-[13px] leading-snug ${
                      active ? "font-bold text-crown-green" : "font-semibold text-crown-ink/80"
                    }`}
                  >
                    {item.name}
                  </span>
                  <span className="block mt-0.5 mb-3 text-xs text-crown-ink/60">
                    {item.count} {item.count === 1 ? "product" : "products"}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
