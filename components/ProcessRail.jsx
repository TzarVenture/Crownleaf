"use client";

import { useEffect, useRef } from "react";

// Simple line icons (24 x 24), drawn with a stroke so they can draw themselves in.
const ICONS = {
  choose: [
    "M6 3.5h12a1 1 0 011 1v15a1 1 0 01-1 1H6a1 1 0 01-1-1v-15a1 1 0 011-1z",
    "M8.5 8l1.2 1.2L12 7",
    "M13.5 8.5h3",
    "M8.5 13l1.2 1.2L12 12",
    "M13.5 13.5h3",
  ],
  brand: [
    "M12 3a3 3 0 013 3c0 1.6-.8 2.4-1.2 3.5h-3.6C9.8 8.4 9 7.6 9 6a3 3 0 013-3z",
    "M6 13h12a1 1 0 011 1v3H5v-3a1 1 0 011-1z",
    "M5 20.5h14",
  ],
  pack: ["M3.5 8L12 4l8.5 4v8L12 20l-8.5-4V8z", "M3.5 8L12 12l8.5-4", "M12 12v8", "M7.8 6l8.4 4"],
  deliver: [
    "M2.5 6.5h11v9h-11z",
    "M13.5 9.5h4l3 3v3h-7",
    "M7 15.7a1.8 1.8 0 100 3.6 1.8 1.8 0 000-3.6z",
    "M17 15.7a1.8 1.8 0 100 3.6 1.8 1.8 0 000-3.6z",
  ],
};

/**
 * ProcessRail
 *
 * The four steps as a rail. As the visitor scrolls, a gold line travels from step to step, each step
 * lights up when the line reaches it and its icon draws itself in. It follows the scroll position, so
 * scrolling back up reverses it. `steps` is [{ icon, title, text }].
 *
 * The finished state is the default (no JavaScript, or reduced motion). Only once this script has marked
 * the rail with data-scrub, and only for visitors who accept motion, do the unlit styles in
 * app/globals.css (.process-*) apply.
 */
export default function ProcessRail({ steps }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const list = root.querySelector("ol");
    const items = [...list.children];
    let frame = 0;
    let lit = -1;

    const update = () => {
      frame = 0;
      const rect = list.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the list top reaches 88% of the screen height, 1 once its bottom reaches 68%
      const p = Math.min(1, Math.max(0, (vh * 0.88 - rect.top) / (rect.height + vh * 0.2)));
      const count = p <= 0 ? 0 : Math.min(items.length, Math.ceil(p * items.length));
      if (count === lit) return;
      lit = count;
      items.forEach((item, i) => {
        if (i < count) item.dataset.on = "1";
        else delete item.dataset.on;
        if (i < count - 1) item.dataset.seg = "1";
        else delete item.dataset.seg;
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    root.dataset.scrub = "1";
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
      delete root.dataset.scrub;
    };
  }, []);

  return (
    <div ref={rootRef} className="process-rail">
      <ol className="grid grid-cols-1 gap-y-12 lg:grid-cols-4 lg:gap-x-10">
        {steps.map((step, i) => (
          <li key={step.title} className="process-step text-left lg:pt-9 lg:text-center" data-on="1" data-seg="1">
            <span aria-hidden="true" className="process-node" />
            {i < steps.length - 1 && <span aria-hidden="true" className="process-seg" />}
            <div className="process-body flex items-start gap-4 lg:block">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center lg:contents">
                <svg viewBox="0 0 24 24" className="process-icon h-8 w-8 lg:h-12 lg:w-12 lg:mx-auto text-crown-gold-soft" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {ICONS[step.icon].map((d) => (
                    <path key={d} d={d} pathLength="1" />
                  ))}
                </svg>
              </span>
              <div className="min-w-0 lg:pt-0">
              <div className="lg:mt-5 flex items-baseline justify-start lg:justify-center gap-3">
                <span className="text-base font-semibold text-crown-gold-soft tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-xl font-bold text-white">{step.title}</h3>
              </div>
              <p className="mt-2 lg:mt-2.5 lg:mx-auto text-[15px] leading-relaxed text-white/75 max-w-[270px]">{step.text}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
