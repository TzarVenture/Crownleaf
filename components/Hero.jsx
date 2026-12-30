"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import EnquiryLink from "./EnquiryLink";

// Products placed around the portrait.
// phone: place on screens under 768px (null = not shown there). wide: place from 768px up.
// x and y are percentages of the stage, w is the width in px (scaled by --hero-s in CSS).
// md overrides wide between 768 and 1023px, where the portrait takes more of the width.
// depth: how far the product drifts with the pointer (near products move more).
// card: whether the mini card opens below or above the product on phones and tablets. cardWide: the same from 1024px up, or "out"
// (beside the product, away from the portrait). cardXl: on large and tall screens (1440px wide, 820px tall) the same as cardWide. cardNudge: shifts a wide above/below card 28px to the right, clear of the heading. cardAlign: for above/below, whether the card starts at the product's
// left edge ("start") or ends at its right edge ("end"); default follows side.
const FLOATING_PRODUCTS = [
  {
    id: "tumbler",
    title: "Insulated Handle Tumbler",
    image: "/images/personalise/tumbler.webp",
    width: 600,
    height: 1137,
    href: "/products?category=drinkware",
    side: "left",
    card: "above",
    cardWide: "above",
    cardAlign: "start",
    cardXl: "out",
    cardNudge: true,
    depth: 6,
    turn: -6,
    dot: { x: 40, y: 58 },
    phone: { x: 4, y: 66, w: 70 },
    wide: { x: 27.3, y: 63, w: 100 },
    md: { x: 13.2, y: 70 },
  },
  {
    id: "diary",
    title: "Leather Hardcover Diary",
    image: "/images/occasions/items/diary-tan.webp",
    width: 361,
    height: 460,
    href: "/products?category=journals",
    side: "left",
    card: "below",
    cardWide: "below",
    cardAlign: "start",
    depth: 14,
    turn: 5,
    dot: { x: 56, y: 45 },
    phone: { x: 3, y: 46, w: 72 },
    wide: { x: 26.7, y: 37, w: 106 },
    md: { x: 11.9, y: 46 },
  },
  {
    id: "backpack",
    title: "Mokobara Transit Backpack",
    image: "/images/hero/mokobara-backpack.webp",
    width: 732,
    height: 900,
    href: "/mokobara/transit-backpack-30l-by-mokobara",
    side: "right",
    card: "below",
    cardWide: "below",
    cardAlign: "start",
    depth: 9,
    turn: -4,
    dot: { x: 50, y: 52 },
    phone: { x: 4, y: 28, w: 80 },
    wide: { x: 32.2, y: 12, w: 122 },
    md: { x: 27.2, y: 24 },
  },
  {
    id: "journal",
    title: "Rustic Leather Journal",
    image: "/images/hero/journal-rustic.webp",
    width: 411,
    height: 578,
    href: "/product/rustic-journal",
    side: "left",
    card: "below",
    cardWide: "out",
    depth: 9,
    turn: 4,
    dot: { x: 50, y: 50 },
    phone: { x: 78, y: 28, w: 66 },
    wide: { x: 59.2, y: 12, w: 101 },
    md: { x: 62.2, y: 24 },
  },
  {
    id: "mug",
    title: "Branded Ceramic Mug",
    image: "/images/occasions/items/onboarding-mug.webp",
    width: 564,
    height: 492,
    href: "/products?category=drinkware",
    side: "right",
    card: "below",
    cardWide: "below",
    cardAlign: "start",
    depth: 14,
    turn: 4,
    dot: { x: 30, y: 78 },
    phone: { x: 77, y: 46, w: 68 },
    wide: { x: 64.3, y: 37, w: 146 },
    md: { x: 75.9, y: 46 },
  },
  {
    id: "bottle",
    title: "Matte Vacuum Flask",
    image: "/images/occasions/items/onboarding-bottle.webp",
    width: 365,
    height: 1180,
    href: "/products?category=drinkware",
    side: "right",
    card: "above",
    cardWide: "out",
    depth: 11,
    turn: 6,
    dot: { x: 50, y: 34 },
    phone: { x: 84, y: 66, w: 42 },
    wide: { x: 66.2, y: 60.5, w: 70 },
    md: { x: 78.6, y: 67 },
  },
];

function productStyle(item, order) {
  const style = {
    "--wx": `${item.wide.x}%`,
    "--wy": `${item.wide.y}%`,
    "--wxn": item.wide.x,
    "--wyn": item.wide.y,
    "--ww": `${item.wide.w}px`,
    "--depth": item.depth,
    "--turn": `${item.turn}deg`,
    // Entrance: each product comes out from behind the portrait, one after another
    "--delay": `${250 + order * 110}ms`,
  };
  if (item.phone) {
    style["--px"] = `${item.phone.x}%`;
    style["--py"] = `${item.phone.y}%`;
    style["--pw"] = `${item.phone.w}px`;
    style["--pxn"] = item.phone.x;
    style["--pyn"] = item.phone.y;
  }
  if (item.md) {
    style["--mdx"] = `${item.md.x}%`;
    style["--mdy"] = `${item.md.y}%`;
    style["--mdxn"] = item.md.x;
    style["--mdyn"] = item.md.y;
  }
  return style;
}

// The header is a solid bar above the hero, so the stage fills the rest of the first screen (announcement bar 34px + header 65/77px).
// svh (the height with the browser bars shown) at every width: dvh follows the mobile address bar, so the hero would grow and
// shrink while the visitor scrolls. On desktop svh equals the window height.
const stageHeightClass = "h-[calc(100svh-99px)] sm:h-[calc(100svh-111px)] min-h-[560px] sm:min-h-[600px] max-h-[960px]";
const heroTitleSize = "lg:text-[clamp(26px,2.5vw,40px)]";
const ctaClass =
  "inline-flex items-center justify-center gap-2 rounded-control px-6 py-2.5 sm:py-3 bg-crown-gold hover:bg-crown-gold-soft text-crown-green-dark text-xs font-bold uppercase tracking-[0.14em] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-green focus-visible:ring-offset-2";
// Solid green twin, used for the enquiry button beside the gold one
const greenCtaClass =
  "inline-flex items-center justify-center gap-2 rounded-control px-6 py-2.5 sm:py-3 bg-crown-green hover:bg-crown-forest text-white text-xs font-bold uppercase tracking-[0.14em] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold focus-visible:ring-offset-2";

// Phones: the two buttons share the row equally and are 44px tall (touch size)
const phoneCtaClass = "max-sm:min-h-11 max-sm:px-3 max-sm:text-[11px] min-[375px]:max-sm:text-xs whitespace-nowrap";

/**
 * Hero
 *
 * Full-screen centerpiece stage with a plain arch behind the portrait, surrounding interactive products,
 * and left/right calls to action on desktop.
 */
export default function Hero() {
  const stageRef = useRef(null);
  const frameRef = useRef(0);
  const [openId, setOpenId] = useState(null);

  // Pointer drift: write --hx / --hy (-1 to 1) on the stage, at most once per frame, mouse only.
  const handlePointerMove = (e) => {
    if (e.pointerType !== "mouse" || !stageRef.current) return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      const el = stageRef.current;
      if (!el) return;
      const box = el.getBoundingClientRect();
      el.style.setProperty("--hx", (((clientX - box.left) / box.width) * 2 - 1).toFixed(3));
      el.style.setProperty("--hy", (((clientY - box.top) / box.height) * 2 - 1).toFixed(3));
    });
  };
  const handlePointerLeave = () => {
    cancelAnimationFrame(frameRef.current);
    stageRef.current?.style.setProperty("--hx", "0");
    stageRef.current?.style.setProperty("--hy", "0");
  };
  useEffect(() => () => cancelAnimationFrame(frameRef.current), []);

  // Close a tapped-open card when the visitor taps anywhere else.
  useEffect(() => {
    if (!openId) return undefined;
    const close = (e) => {
      if (!e.target.closest?.(`[data-hero-item="${openId}"]`)) setOpenId(null);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [openId]);

  const handleProductClick = (e, id) => {
    // Tablets with touch have no hover: the first tap shows the card, the second tap opens the category. Phones have no cards, so a tap goes straight to the product.
    if (openId !== id && window.matchMedia("(min-width: 768px) and (hover: none)").matches) {
      e.preventDefault();
      setOpenId(id);
    }
  };

  return (
    <section
      id="hero-section"
      aria-label="Featured corporate gift collections"
      data-current="true"
      className="relative w-full bg-crown-canvas [--nav:0px]"
    >
      <h1 className="sr-only">CrownLeaf corporate gifting: welcome kits, executive gifts and drinkware</h1>

      <div
        ref={stageRef}
        className={`hero-stage relative w-full ${stageHeightClass}`}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        {/* Cream stage with a plain arch and the portrait */}
        <div className="absolute inset-0 overflow-hidden bg-crown-surface">
          {/* Wall: soft leaf shadows at the far edges, kept faint so the portrait and products stay the focus */}
          <Image
            src="/images/hero/hero-wall.webp"
            alt=""
            fill
            priority
            loading="eager"
            sizes="100vw"
            aria-hidden="true"
            draggable={false}
            className="pointer-events-none select-none object-cover opacity-80"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 bottom-0 -translate-x-1/2 h-[66%] md:h-[72%] lg:h-[80%] aspect-[4/5] md:aspect-[5/8] rounded-t-full bg-crown-cream md:bg-crown-canvas"
          />

          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center h-[72%] md:h-[78%] lg:h-[86%] z-10">
            <Image
              src="/images/hero/hero-woman.webp"
              alt="Corporate professional carrying a cream canvas tote bag and tan leather diary"
              width={768}
              height={1024}
              priority
              loading="eager"
              sizes="(max-width: 768px) 92vw, (max-width: 1280px) 50vw, 640px"
              draggable={false}
              className="hero-figure h-full w-auto max-w-[88vw] md:max-w-[100vw] object-contain object-bottom select-none"
            />
          </div>
        </div>

        {/* Text: stacked and centred on top below 1024px; from 1024px the heading and its button sit on the left
            and a quote prompt on the right, both on the vertical middle of the stage */}
        <div className="relative z-20 max-w-[1300px] mx-auto px-4 sm:px-6 pt-7 sm:pt-8 text-center lg:absolute lg:inset-x-0 lg:top-1/2 lg:-translate-y-1/2 lg:flex lg:items-center lg:justify-between lg:px-8 lg:max-[1355px]:px-20 lg:pt-0 lg:text-left">
          <div>
            <h2
              style={{ "--hero-i": 0 }}
              className={`hero-anim mx-auto max-w-2xl lg:mx-0 lg:max-w-[150px] xl:max-w-[340px] text-[26px] min-[360px]:text-[28px] min-[400px]:text-[30px] sm:text-4xl md:text-[40px] ${heroTitleSize} font-bold tracking-tight text-crown-green leading-[1.08] text-balance`}
            >
              Gifts for Every{" "}
              <span className="relative isolate inline-block before:absolute before:inset-x-[-0.06em] before:bottom-[0.06em] before:-z-10 before:h-[0.4em] before:bg-crown-gold/70">
                Workday
              </span>
            </h2>
            <div
              style={{ "--hero-i": 1 }}
              className="hero-anim mt-4 sm:mt-5 lg:mt-6 mx-auto grid max-w-sm grid-cols-2 gap-3 sm:mx-0 sm:flex sm:max-w-none sm:flex-wrap sm:items-center sm:justify-center lg:justify-start"
            >
              <Link href="/products" className={`${ctaClass} ${phoneCtaClass}`}>
                <span>Explore Gifts</span>
                <span aria-hidden="true">→</span>
              </Link>
              {/* Phones and tablets: the quote button sits beside the gold one; from 1024px it moves to the right side */}
              <EnquiryLink className={`${greenCtaClass} ${phoneCtaClass} lg:hidden`}>
                <span className="sm:hidden">Get a Quote</span>
                <span className="hidden sm:inline">Enquire for Bulk Order</span>
              </EnquiryLink>
            </div>
          </div>

          <div style={{ "--hero-i": 2 }} className="hero-anim hidden lg:flex flex-col items-start text-left">
            <p className="hidden xl:block mb-5 text-[clamp(18px,1.7vw,26px)] font-bold tracking-tight leading-[1.15] text-crown-green">
              <span className="block">Planning a</span>
              <span className="block">bulk order?</span>
            </p>
            <EnquiryLink className={greenCtaClass}>
              <span className="xl:hidden">Get a Quote</span>
              <span className="hidden xl:inline">Enquire for Bulk Order</span>
            </EnquiryLink>
          </div>
        </div>

        {/* Products around the portrait, each with a mini card (image + title only) */}
        <ul className="hero-props pointer-events-none absolute inset-0 z-30 max-w-[1300px] mx-auto">
          {FLOATING_PRODUCTS.map((item, order) => {
            const open = openId === item.id;
            const cardAlign = item.side === "left" ? "start" : "end";
            return (
              <li
                key={item.id}
                data-hero-item={item.id}
                data-open={open || undefined}
                style={productStyle(item, order)}
                className={`hero-prod group pointer-events-auto absolute ${item.phone ? "" : "hidden md:block"}`}
              >
                <div className="hero-prod-drift">
                  <Link
                    href={item.href}
                    aria-label={item.title}
                    aria-expanded={open}
                    onClick={(e) => handleProductClick(e, item.id)}
                    className="relative block p-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold"
                  >
                    <Image
                      src={item.image}
                      alt=""
                      width={item.width}
                      height={item.height}
                      loading="eager"
                      sizes="(max-width: 768px) 80px, 160px"
                      draggable={false}
                      className="hero-prod-img w-full h-auto object-contain select-none"
                    />
                    {/* Hotspot dot: shows there is something to open (its ring stops once the card is open) */}
                    <span
                      aria-hidden="true"
                      className="hero-dot"
                      style={{ left: `${item.dot.x}%`, top: `${item.dot.y}%`, "--i": order }}
                    />
                  </Link>

                  {/* Mini card: product image above its title, opens beside the product and is joined to it by a short gold line */}
                  <div
                    aria-hidden="true"
                    data-m={item.card}
                    data-w={item.cardWide}
                    data-xl={item.cardXl}
                    data-nudge={item.cardNudge || undefined}
                    data-align={cardAlign}
                    data-walign={item.cardAlign || cardAlign}
                    data-side={item.wide.x < 50 ? "left" : "right"}
                    className="hero-cardbox pointer-events-none absolute"
                  >
                    <div className="hero-card flex flex-col items-center gap-2.5 bg-white border border-crown-line p-3 shadow-md text-center">
                      <span className="relative block w-full aspect-square">
                        <Image src={item.image} alt="" fill sizes="180px" className="object-contain" />
                      </span>
                      <span className="text-xs sm:text-[13px] font-semibold leading-snug text-crown-green">{item.title}</span>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
