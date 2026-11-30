/**
 * Stats marquee: a slim forest green band directly under the hero. Six short facts scroll
 * continuously from right to left, forever, with no hover behaviour.
 *
 * To change a fact, edit the list below: `figure` is the bold number or word, `label` the short
 * description after it. The scroll itself is CSS and shares the .client-marquee rules in
 * app/globals.css (seamless loop, and a static centered row for visitors who prefer reduced
 * motion). Speed is the --marquee-duration set on the track below.
 */
const STATS = [
  { figure: "2 Lakh+", label: "Gifts Delivered" },
  { figure: "Pan-India", label: "Delivery" },
  { figure: "2K+", label: "Gifting Options" },
  { figure: "500", label: "Corporate Tie-ups" },
  { figure: "100%", label: "Client Satisfaction" },
  { figure: "On-Time", label: "Every Order" },
];

// One half of the track: the list shown twice so it is wider than any screen.
// Only the first copy is read out to screen readers; the rest are decorative.
// Each item carries its own trailing spacing and diamond, so the two halves are exactly equal.
function StatsHalf({ decorative }) {
  return (
    <ul
      className={`client-marquee-half flex shrink-0 items-center ${decorative ? "client-marquee-dup" : ""}`}
      aria-hidden={decorative ? "true" : undefined}
    >
      {[0, 1].map((copy) =>
        STATS.map((stat) => (
          <li
            key={`${copy}-${stat.figure}`}
            className={`flex items-center whitespace-nowrap ${copy === 1 ? "client-marquee-dup" : ""}`}
            aria-hidden={copy === 1 ? "true" : undefined}
          >
            <span className="text-sm font-semibold leading-none text-crown-gold-soft">
              {stat.figure}
            </span>
            <span className="ml-2 text-[11px] font-medium uppercase leading-none tracking-[0.16em] text-white/80">
              {stat.label}
            </span>
            <span aria-hidden="true" className="mx-6 sm:mx-8 w-1 h-1 rotate-45 bg-crown-gold shrink-0" />
          </li>
        ))
      )}
    </ul>
  );
}

export default function StatsMarquee() {
  return (
    <section aria-label="CrownLeaf at a glance" className="bg-crown-green">
      <div className="client-marquee py-2.5">
        <div className="client-marquee-track" style={{ "--marquee-duration": "55s" }}>
          <StatsHalf decorative={false} />
          <StatsHalf decorative />
        </div>
      </div>
    </section>
  );
}
