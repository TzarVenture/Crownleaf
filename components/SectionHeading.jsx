import Link from "next/link";
import Reveal from "@/components/Reveal";

/**
 * SectionHeading
 *
 * The one heading used by every home page section: gold eyebrow, large title, optional
 * one-line intro and an optional "view all" link on the right.
 * Use tone="light" when the section sits on the forest green background.
 * `aside` is an optional small control (for example a pause button) placed in the link's row.
 */
export default function SectionHeading({
  eyebrow,
  title,
  intro,
  href,
  linkLabel = "View all",
  tone = "dark",
  as: Heading = "h2",
  aside,
  // Bottom spacing is the default class; pass your own to change it
  className = "mb-8 sm:mb-10 lg:mb-12",
}) {
  const light = tone === "light";
  const link = href && (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 shrink-0 text-xs font-bold uppercase tracking-[0.16em] pt-3.5 sm:pt-0 pb-1 border-b transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold ${
        light
          ? "text-white border-white/40 hover:border-crown-gold-soft hover:text-crown-gold-soft"
          : "text-crown-green border-crown-green/30 hover:border-crown-gold-hover hover:text-crown-gold-hover"
      }`}
    >
      <span>{linkLabel}</span>
      <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </Link>
  );
  return (
    <Reveal className={`flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 ${className}`}>
      <div className="max-w-2xl">
        {eyebrow && (
          <span
            className={`block text-[11px] font-bold uppercase tracking-[0.24em] mb-3 ${
              light ? "text-crown-gold-soft" : "text-crown-gold-hover"
            }`}
          >
            {eyebrow}
          </span>
        )}
        <Heading
          className={`text-2xl sm:text-3xl lg:text-[38px] font-bold tracking-tight leading-[1.15] text-balance ${
            light ? "text-white" : "text-crown-green"
          }`}
        >
          {title}
        </Heading>
        {intro && (
          <p className={`mt-3 text-sm sm:text-[15px] leading-relaxed max-w-xl ${light ? "text-white/75" : "text-crown-ink/75"}`}>
            {intro}
          </p>
        )}
      </div>
      {aside ? (
        // Phones: link on the left, control on the right. Larger screens: the control just before the link.
        <div className="flex shrink-0 items-end justify-between gap-6 sm:flex-row-reverse sm:justify-start sm:gap-4">
          {link}
          {aside}
        </div>
      ) : (
        link
      )}
    </Reveal>
  );
}
