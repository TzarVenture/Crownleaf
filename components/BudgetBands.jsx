"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import WpImage from "@/components/WpImage";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { BUDGET_BANDS } from "@/lib/budgets";

const SWAP_OUT_MS = 260; // how long the current photos take to leave before the new set rises in
const AUTO_MS = 6000; // gentle auto-advance until the visitor touches anything
const EASE = "cubic-bezier(0.22, 0.61, 0.36, 1)";

// True when the visitor asks for less motion
const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";
function subscribeReducedMotion(onChange) {
  const query = window.matchMedia(REDUCED_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
const usePrefersReducedMotion = () =>
  useSyncExternalStore(subscribeReducedMotion, () => window.matchMedia(REDUCED_QUERY).matches, () => false);

/**
 * BudgetBands ("Shop by budget")
 *
 * Left: the four price bands (the same list as the main menu, from lib/budgets.js) as large type
 * rows beside a thin rail with a gold marker. Right: a mosaic of six product photos for the chosen
 * band, photos only, each one a link. Choosing a band swaps the photos with a short out-and-in
 * animation. `showcase` is one array of photos per band, in the same order as the bands.
 */
export default function BudgetBands({ showcase = [] }) {
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState(0); // the band chosen on the left
  const [shown, setShown] = useState(0); // the band whose photos are on screen (lags while swapping)
  const [phase, setPhase] = useState("rest"); // "rest" | "out" | "in"
  const [auto, setAuto] = useState(true); // gentle auto-advance, off for good after any interaction
  const [seen, setSeen] = useState(false); // the section has scrolled into view
  const activeRef = useRef(0);
  const swapTimer = useRef(null);
  const sectionRef = useRef(null);

  const select = useCallback(
    (index) => {
      if (index === activeRef.current) return;
      activeRef.current = index;
      setActive(index);
      clearTimeout(swapTimer.current);
      if (reduced) {
        setShown(index);
        setPhase("rest");
        return;
      }
      setPhase("out");
      swapTimer.current = setTimeout(() => {
        setShown(index);
        setPhase("in");
      }, SWAP_OUT_MS);
    },
    [reduced]
  );

  const choose = (index) => {
    setAuto(false);
    select(index);
  };
  const stopAuto = () => setAuto(false);

  // Start the auto-advance only once the section is on screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !seen || reduced) return undefined;
    const id = setInterval(() => select((activeRef.current + 1) % BUDGET_BANDS.length), AUTO_MS);
    return () => clearInterval(id);
  }, [auto, seen, reduced, select]);

  useEffect(() => () => clearTimeout(swapTimer.current), []);

  const band = BUDGET_BANDS[active];
  const photos = showcase[shown] || [];

  return (
    <section
      aria-label="Shop by budget"
      className="py-10 sm:py-12 lg:py-14 bg-crown-surface"
      onPointerEnter={stopAuto}
      onFocusCapture={stopAuto}
      onTouchStart={stopAuto}
    >
      <div ref={sectionRef} className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_520px] gap-8 lg:gap-16 items-center">
        {/* Left: the price ranges. The rows run the full width of the column, so the list reaches the photos. */}
        <div>
          <Reveal>
            <span className="block text-[11px] font-bold uppercase tracking-[0.24em] text-crown-gold-hover mb-3">Shop by Budget</span>
            <h2 className="max-w-xl text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight leading-[1.1] text-crown-green text-balance">
              Start from what you plan to spend per gift
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-crown-ink/75">Choose a price range and see the gifts that fit it.</p>
          </Reveal>

          <div role="group" aria-label="Price range" className="relative mt-6 sm:mt-8 pl-5 sm:pl-6">
            {/* The rail and its gold marker */}
            <span aria-hidden="true" className="absolute left-0 top-0 bottom-0 w-px bg-crown-line" />
            <span
              aria-hidden="true"
              className="absolute left-0 top-0 h-1/4 w-[3px] -ml-px bg-crown-gold"
              style={{ transform: `translateY(${active * 100}%)`, transition: reduced ? "none" : `transform 520ms ${EASE}` }}
            />
            <ul className="border-t border-crown-line">
              {BUDGET_BANDS.map((item, i) => (
                <li key={item.menuLabel} className="border-b border-crown-line">
                  <button
                    type="button"
                    aria-pressed={i === active}
                    onClick={() => choose(i)}
                    className="group flex h-[60px] sm:h-16 w-full items-center gap-4 sm:gap-5 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-crown-gold"
                  >
                    <span className="w-6 shrink-0 text-xs font-bold tabular-nums text-crown-gold-hover">{String(i + 1).padStart(2, "0")}</span>
                    <span
                      className={`text-2xl sm:text-3xl lg:text-[34px] font-bold leading-tight tracking-tight transition-colors duration-300 ${
                        i === active ? "text-crown-green" : "text-crown-green/55 group-hover:text-crown-green"
                      }`}
                    >
                      {item.menuLabel}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`ml-auto pr-1 text-xl transition-all duration-300 ${
                        i === active ? "text-crown-gold-hover translate-x-0 opacity-100" : "text-crown-green/30 -translate-x-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-0"
                      }`}
                    >
                      →
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 pl-5 sm:pl-6">
            {/* Announces the chosen range to screen readers */}
            <p aria-live="polite" className="sr-only">
              Showing gifts {band.menuLabel}
            </p>
            <Link
              href={band.href}
              className="inline-flex items-center gap-2 border-b border-crown-green/40 pt-3.5 sm:pt-0 pb-1 text-xs font-bold uppercase tracking-[0.16em] text-crown-green hover:text-crown-gold-hover hover:border-crown-gold-hover transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold"
            >
              <span>View all gifts in this range</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        {/* Right: the photos for the chosen range */}
        <div>
          {photos.length > 0 ? (
            <div key={shown} role="group" aria-label={`Gifts ${BUDGET_BANDS[shown].menuLabel}`} className="grid aspect-square w-full max-w-[520px] mx-auto lg:mx-0 lg:ml-auto grid-cols-3 grid-rows-3 gap-2 sm:gap-3">
              {photos.map((photo, i) => (
                <Reveal key={photo.id} index={i} className={i === 0 ? "col-span-2 row-span-2" : ""}>
                  <Link
                    href={photo.href}
                    data-phase={phase}
                    style={{ "--i": i }}
                    className="bs-tile relative block h-full w-full overflow-hidden bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-crown-gold"
                  >
                    <WpImage
                      image={photo.image}
                      display={i === 0 ? 340 : 170}
                      alt={photo.name}
                      fill
                      sizes="(max-width: 1024px) 66vw, 420px"
                      className="object-cover"
                    />
                  </Link>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="flex aspect-square w-full max-w-[520px] mx-auto lg:mx-0 lg:ml-auto items-center justify-center bg-white border border-crown-line p-8 text-center">
              <Link href={band.href} className="text-xs font-bold uppercase tracking-[0.16em] text-crown-green underline underline-offset-4">
                Browse gifts {band.menuLabel.toLowerCase()}
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
