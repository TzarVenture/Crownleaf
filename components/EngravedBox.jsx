"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

// The packed welcome kit: the same tray and product placement as the onboarding chapter in lib/occasions.js.
// x and y are the product's centre, as a share of the tray width; size is its width as a share of the tray width.
// `mark` places the wordmark on the product, as shares of the product's own box (cx, cy: centre, w: width).
const TRAY = { src: "/images/occasions/onboarding-box.webp", width: 1600, height: 1076 };
const ITEMS = [
  { id: "diary", src: "/images/customise/blank-diary.webp", alt: "Green notebook", w: 731, h: 1124, x: 0.2337, y: 0.3327, size: 0.3513, mark: { cx: 0.495, cy: 0.4, w: 0.43 } },
  { id: "bottle", src: "/images/customise/blank-bottle.webp", alt: "Black bottle", w: 365, h: 1180, x: 0.535, y: 0.327, size: 0.1755, mark: { cx: 0.5, cy: 0.619, w: 0.88, turn: -90 } },
  { id: "mug", src: "/images/customise/blank-mug.webp", alt: "Cream mug", w: 564, h: 492, x: 0.8135, y: 0.1941, size: 0.2711, mark: { cx: 0.35, cy: 0.524, w: 0.42, cream: true } },
  { id: "pen", src: "/images/customise/blank-pen.webp", alt: "Brass pen", w: 660, h: 72, x: 0.808, y: 0.3654, size: 0.3173, mark: { cx: 0.762, cy: 0.61, w: 0.19, cream: true } },
  { id: "card", src: "/images/customise/blank-card.webp", alt: "Welcome card", w: 592, h: 372, x: 0.8149, y: 0.5159, size: 0.2846, mark: { cx: 0.498, cy: 0.22, w: 0.37, cream: true } },
];
// Engraving order, one product after another
const ORDER = { diary: 0, bottle: 1, mug: 2, pen: 3, card: 4 };

const WORDMARK = { src: "/images/customise/wordmark-gold.png", width: 520, height: 94 };

// One engraved wordmark. It is the finished state by default; the .eng rules in globals.css hide it and draw it in
// (left to right, with a fine line travelling along) once the scene is on screen and the visitor accepts motion.
function Mark({ n, className = "", style, cream = false }) {
  return (
    <div aria-hidden="true" className={`absolute ${className}`} style={style}>
      <div className="relative">
        <Image
          src={WORDMARK.src}
          alt=""
          width={WORDMARK.width}
          height={WORDMARK.height}
          unoptimized
          className={`eng block w-full h-auto ${cream ? "brightness-[0.82]" : ""}`}
          style={{ "--n": n }}
        />
        <span className={`eng-line absolute inset-y-[-12%] w-px ${cream ? "bg-crown-gold-hover" : "bg-white"}`} style={{ "--n": n }} />
      </div>
    </div>
  );
}

/**
 * EngravedBox
 *
 * A packed welcome kit on the page colour (no panel): a fitted tray with a notebook, bottle, mug, pen and welcome card. The products are the real photos with the logo taken off; the CrownLeaf wordmark is
 * engraved on each product in turn, one after another, once, when the scene scrolls into view.
 * Without JavaScript or with reduced motion the finished scene is shown at once.
 */
export default function EngravedBox() {
  const sceneRef = useRef(null);

  useEffect(() => {
    const el = sceneRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    el.dataset.engrave = "idle";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.engrave = "run";
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sceneRef} className="engrave-scene mx-auto w-full max-w-[520px]">
      <div className="[container-type:inline-size]">
        {/* Tray with the products */}
        <div className="relative w-full overflow-hidden rounded-[6px] shadow-[0_34px_46px_-30px_rgba(5,56,39,0.55)]" style={{ aspectRatio: `${TRAY.width} / ${TRAY.height}` }}>
          <Image src={TRAY.src} alt="" fill sizes="(max-width: 640px) 100vw, 520px" className="object-cover" />
          {ITEMS.map((item) => (
            <div
              key={item.id}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${item.x * 100}%`,
                top: `${item.y * (TRAY.width / TRAY.height) * 100}%`,
                width: `${item.size * 100}%`,
                aspectRatio: `${item.w} / ${item.h}`,
              }}
            >
              <Image src={item.src} alt={item.alt} fill sizes="(max-width: 1024px) 40vw, 400px" />
              {item.mark && (
                <Mark
                  n={ORDER[item.id]}
                  cream={item.mark.cream}
                  className="-translate-x-1/2 -translate-y-1/2"
                  style={{
                    left: `${item.mark.cx * 100}%`,
                    top: `${item.mark.cy * 100}%`,
                    width: `${item.mark.w * 100}%`,
                    ...(item.mark.turn ? { rotate: `${item.mark.turn}deg` } : {}),
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
