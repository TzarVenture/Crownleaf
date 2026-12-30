"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import EnquiryLink from "@/components/EnquiryLink";

// True when the visitor asks for less motion
const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";
function subscribeReducedMotion(onChange) {
  const query = window.matchMedia(REDUCED_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
const usePrefersReducedMotion = () =>
  useSyncExternalStore(subscribeReducedMotion, () => window.matchMedia(REDUCED_QUERY).matches, () => false);

// False in the server render and while hydrating, true afterwards: the motion is only attached in the browser
const subscribeNothing = () => () => {};
const useHydrated = () => useSyncExternalStore(subscribeNothing, () => true, () => false);

// The scene is assembled while its centre travels from 90% to 40% of the way down the screen (p from 0 to 1)
const SCROLL_FROM = 0.9;
const SCROLL_TO = 0.4;
const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

// The stage layouts of lib/occasions.js: t phones, w from 768px (see "Shop by occasion" in app/globals.css)
const LAYOUTS = ["t", "w"];
const round = (n) => Math.round(n * 100) / 100;

function stageStyle(stage) {
  return Object.fromEntries(
    LAYOUTS.flatMap((key) => {
      const layout = stage[key];
      return [
        [`--ar-${key}`, layout.aspect],
        [`--bx-${key}`, String(layout.frame.x)],
        [`--by-${key}`, String(layout.frame.y)],
        [`--bw-${key}`, String(layout.frame.w)],
        [`--k0-${key}`, String(layout.k0)],
      ];
    })
  );
}

// Where a product waits on one layout, in stage units: a fixed place (rest), or its own place pushed outwards from the
// frame's centre and lifted (spread), kept inside the stage.
function waitingPlace(item, i, layout, frameRatio) {
  if (layout.rest) return layout.rest[i];
  const { frame } = layout;
  const [aw, ah] = layout.aspect.split("/").map(Number);
  const stageHeight = (100 * ah) / aw;
  const x = frame.x + item.x * frame.w;
  const y = frame.y + item.y * frame.w;
  const centreX = frame.x + frame.w / 2;
  const centreY = frame.y + frame.w / frameRatio / 2;
  const halfW = (item.size * frame.w * layout.k0) / 2;
  const halfH = (halfW * item.height) / item.width;
  return {
    x: clamp(x + (x - centreX) * layout.spread, halfW + 2, 98 - halfW),
    y: clamp(y + (y - centreY) * layout.spread - layout.lift, halfH + 2, stageHeight - halfH - 2),
    turn: layout.turns[i],
  };
}

// Per product: its place in the frame (as a share of the frame), and for each layout where it waits (--dx, --dy, relative
// to its place) and the angle it waits at (--r0). --r1 is its final angle.
function itemStyle(item, i, occasion) {
  const ratio = occasion.frame.width / occasion.frame.height;
  const style = {
    left: `${round(item.x * 100)}%`,
    top: `${round(item.y * ratio * 100)}%`,
    width: `${round(item.size * 100)}%`,
    aspectRatio: `${item.width} / ${item.height}`,
    "--i": String(i),
    "--r1": `${item.turn}deg`,
  };
  for (const key of LAYOUTS) {
    const layout = occasion.stage[key];
    const waits = waitingPlace(item, i, layout, ratio);
    style[`--dx-${key}`] = `${round(waits.x - (layout.frame.x + item.x * layout.frame.w))}cqw`;
    style[`--dy-${key}`] = `${round(waits.y - (layout.frame.y + item.y * layout.frame.w))}cqw`;
    style[`--r0-${key}`] = `${waits.turn}deg`;
  }
  return style;
}

/**
 * OccasionChapter: one occasion of "Shop by occasion" (components/OccasionShowcase.jsx).
 *
 * The scene large on one side, and on the other a gold rule that fills as the scene assembles, the title, a line, a
 * strip of three facts and two buttons: "Enquire for Bulk Order" (the site-wide enquiry popup) and "View the range" (the
 * occasion's category). From 1024px the scene is on the left, or on the right when
 * `flip` is set, so the chapters alternate. On phones and tablets: title, scene, buttons. The scene sits straight on
 * the page, with no panel behind it.
 * It assembles itself as the visitor scrolls: five products wait above the frame and glide into place one after
 * another (into the tray's compartments, a box, a basket, or a flat-lay). Scrolling back up reverses it. Nothing is pinned.
 * - This file only measures: while the chapter is near the screen it writes the progress p on the chapter, and the
 *   stylesheet turns p into positions (app/globals.css). Without JavaScript or with reduced motion, the finished scene.
 * - Hovering a product shows its name and clicking it opens its category. The scene is hidden from screen readers;
 *   a visually hidden line lists what is in it instead.
 */
export default function OccasionChapter({ occasion, flip = false }) {
  const reduced = usePrefersReducedMotion();
  const hydrated = useHydrated();
  const scrub = hydrated && !reduced;
  const chapterRef = useRef(null);
  const stageRef = useRef(null);

  useEffect(() => {
    const chapter = chapterRef.current;
    const stage = stageRef.current;
    if (!scrub || !chapter || !stage) return undefined;
    let frame = 0;
    let listening = false;
    const update = () => {
      frame = 0;
      const rect = stage.getBoundingClientRect();
      const centre = (rect.top + rect.height / 2) / window.innerHeight;
      const p = clamp((SCROLL_FROM - centre) / (SCROLL_FROM - SCROLL_TO), 0, 1);
      chapter.style.setProperty("--p", String(Math.round(p * 1000) / 1000));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    // The page above can change height (late pictures) without a scroll
    const resizes = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(schedule);
    const start = () => {
      if (listening) return;
      listening = true;
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      resizes?.observe(document.body);
      update();
    };
    const stop = () => {
      if (!listening) return;
      listening = false;
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      resizes?.disconnect();
      update(); // leave it fully assembled (above the screen) or fully waiting (below)
    };
    // Only listen while the chapter is within about a screen of the viewport
    let near = null;
    if (typeof IntersectionObserver === "undefined") start();
    else {
      near = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()), { rootMargin: "100% 0px" });
      near.observe(stage);
    }
    update();
    return () => {
      near?.disconnect();
      stop();
      cancelAnimationFrame(frame);
      chapter.style.removeProperty("--p");
    };
  }, [scrub]);

  const { frame, items } = occasion;
  const shopHref = `/products?category=${occasion.slug}`;
  const titleId = `${occasion.id}-title`;
  // Default stagger (step 0.12, span 0.5) fits up to 5 items; compress cadence automatically when a box holds more
  const occSpan = items.length > 5 ? 0.44 : 0.5;
  const occStep =
    items.length > 5
      ? Math.round(((0.98 - occSpan) / (items.length - 1)) * 1000) / 1000
      : 0.12;
  const scrubVars =
    scrub && items.length > 5
      ? { "--occ-step": String(occStep), "--occ-span": String(occSpan) }
      : undefined;

  return (
    <article
      ref={chapterRef}
      id={occasion.id}
      aria-labelledby={titleId}
      data-occ-scrub={scrub ? "" : undefined}
      style={scrubVars}
      className={`scroll-mt-20 border-t border-crown-line py-4 sm:py-5 lg:py-6 grid gap-y-4 sm:gap-y-6 [grid-template-areas:'head'_'scene'_'body'] lg:grid-rows-[1fr_1fr] lg:gap-x-10 lg:gap-y-6 xl:gap-x-20 ${
        flip
          ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:[grid-template-areas:'head_scene'_'body_scene']"
          : "lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:[grid-template-areas:'scene_head'_'scene_body']"
      }`}
    >
      {/* The scene. Decorative: a hidden line in the text lists what is in it. */}
      <div className="[grid-area:scene] lg:self-center">
        <div ref={stageRef} aria-hidden="true" style={stageStyle(occasion.stage)} className="occ-stage relative overflow-x-clip [container-type:inline-size]">
          <div className="occ-box">
            {frame.src ? (
              <Image src={frame.src} width={frame.width} height={frame.height} alt="" sizes="(min-width: 1024px) 680px, 95vw" className="occ-box-img block h-auto w-full" />
            ) : (
              <div style={{ aspectRatio: `${frame.width} / ${frame.height}` }} />
            )}
            <ul className="occ-items">
              {items.map((item, i) => (
                <li key={item.id} style={itemStyle(item, i, occasion)} className="occ-item">
                  <Link href={item.href ?? shopHref} tabIndex={-1} className="occ-track group">
                    <span className="occ-hop">
                      <span className="occ-turn">
                        <Image src={item.src} width={item.width} height={item.height} alt="" sizes="(min-width: 1024px) 280px, 40vw" className="occ-picture" />
                      </span>
                    </span>
                    <span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap bg-crown-green px-2 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <Reveal className="[grid-area:head] lg:self-end">
        {/* A short gold rule that fills as the scene assembles */}
        <span aria-hidden="true" className="occ-rule block h-0.5 w-14 bg-crown-gold" />
        <h3 id={titleId} className="mt-5 sm:mt-6 text-[30px] sm:text-[40px] lg:text-[44px] xl:text-[48px] font-bold leading-[1.05] tracking-tight text-balance text-crown-green">
          {occasion.title}
        </h3>
        <p className="mt-3 text-[15px] sm:text-base text-crown-ink/65">{occasion.line}</p>
      </Reveal>

      {/* The facts in a strip, then two ways on: an enquiry for a bulk order, or the occasion's range */}
      <Reveal index={1} className="[grid-area:body] lg:self-start">
        <dl className="grid max-w-md grid-cols-3 divide-x divide-crown-line border-y border-crown-line">
          {[
            ["Curation", "Custom-built"],
            ["Branding", "Your logo"],
            ["Delivery", "Pan-India"],
          ].map(([label, value]) => (
            <div key={label} className="py-3.5 pl-4 pr-2 first:pl-0">
              <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-crown-gold-hover">{label}</dt>
              <dd className="mt-1 text-sm font-semibold text-crown-green">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="sr-only">
          {frame.src ? "In this box" : "In this set"}: {items.map((item) => item.label).join(", ")}.
        </p>
        {/* Side by side from 640px; one above the other on phones */}
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <EnquiryLink className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-control bg-crown-green px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-crown-green-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold focus-visible:ring-offset-2 lg:px-4 lg:text-[11px] lg:tracking-[0.12em] xl:px-6 xl:text-xs xl:tracking-[0.14em]">
            <span>Enquire for Bulk Order</span>
            <span aria-hidden="true">→</span>
          </EnquiryLink>
          <Link
            href={shopHref}
            aria-label={`View the range of ${occasion.shop}`}
            className="inline-flex items-center justify-center whitespace-nowrap rounded-control border border-crown-green/40 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-crown-green transition-colors hover:border-crown-green hover:bg-crown-green hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold focus-visible:ring-offset-2 lg:px-4 lg:text-[11px] lg:tracking-[0.12em] xl:px-6 xl:text-xs xl:tracking-[0.14em]"
          >
            View the range
          </Link>
        </div>
      </Reveal>
    </article>
  );
}
