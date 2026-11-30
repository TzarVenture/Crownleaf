"use client";

import { useState, useEffect } from "react";

/**
 * Types a phrase, waits, deletes it, then moves to the next, in a loop. Holds the first phrase
 * still when the visitor prefers reduced motion. Purely decorative, so it is hidden from screen
 * readers; the field it sits in must carry its own label.
 *
 * Pass `className` to style the text; position it over a field with absolute classes.
 */
export default function TypingPlaceholder({ phrases, className = "" }) {
  const [text, setText] = useState(phrases[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let phraseIndex = 0;
    let length = phrases[0].length;
    let deleting = false;
    let timer;

    const tick = () => {
      const phrase = phrases[phraseIndex];
      if (!deleting) {
        if (length < phrase.length) {
          length += 1;
          setText(phrase.slice(0, length));
          timer = setTimeout(tick, 70);
        } else {
          deleting = true;
          timer = setTimeout(tick, 1600); // hold the finished phrase
        }
      } else if (length > 0) {
        length -= 1;
        setText(phrase.slice(0, length));
        timer = setTimeout(tick, 35);
      } else {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        timer = setTimeout(tick, 300);
      }
    };

    timer = setTimeout(tick, 1200);
    return () => clearTimeout(timer);
  }, [phrases]);

  return (
    <span aria-hidden="true" className={className}>
      {text}
    </span>
  );
}
