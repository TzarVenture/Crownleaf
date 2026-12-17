import Reveal from "@/components/Reveal";
import ProcessRail from "@/components/ProcessRail";

// Copy follows the details on the live CrownLeaf product pages.
const STEPS = [
  { icon: "choose", title: "Choose", text: "Pick from the catalogue, or tell us your budget and we suggest a set." },
  { icon: "brand", title: "Brand", text: "Share your logo and we apply it across the products and packing." },
  { icon: "pack", title: "Pack", text: "Each hamper is packed in a gift box with a personal note card." },
  { icon: "deliver", title: "Deliver", text: "Shipped across India without pricing or billing details inside." },
];

/**
 * ProcessSteps
 *
 * "What we do: process". A centred heading, then four verb-first steps on a forest green band, joined by a
 * rail that fills with gold as the visitor scrolls (see ProcessRail). Each step is centred on its dot.
 */
export default function ProcessSteps() {
  return (
    <section aria-label="How bulk gifting works" className="py-14 sm:py-16 lg:py-20 bg-crown-green">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 sm:mb-12 lg:mb-14 text-center">
          <h2 className="mx-auto max-w-3xl text-3xl sm:text-4xl lg:text-[40px] font-bold tracking-tight leading-[1.15] text-white text-balance">
            From first enquiry to delivered, in four steps
          </h2>
        </Reveal>
        <ProcessRail steps={STEPS} />
      </div>
    </section>
  );
}
