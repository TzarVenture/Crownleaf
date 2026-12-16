import SectionHeading from "@/components/SectionHeading";
import OccasionChapter from "@/components/OccasionChapter";
import { OCCASIONS } from "@/lib/occasions";

/**
 * OccasionShowcase ("Shop by occasion")
 *
 * Four chapters, one per occasion, each with a scene that assembles itself as the visitor scrolls
 * (components/OccasionChapter.jsx). The scenes alternate sides from 1024px. The pictures sit
 * straight on the page colour, with no panels behind them. Content lives in lib/occasions.js.
 */
export default function OccasionShowcase() {
  return (
    <section aria-label="Shop by occasion" className="py-8 sm:py-10 lg:py-12 bg-crown-canvas">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Shop by Occasion"
          title="A gift for every reason to say thank you"
          intro="Four moments worth marking, and what we pack for each."
          href="/products"
          linkLabel="View all gifts"
          className="mb-4 sm:mb-6"
        />

        {/* The scene alternates sides: left, right, left, right */}
        {OCCASIONS.map((occasion, i) => (
          <OccasionChapter key={occasion.id} occasion={occasion} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
