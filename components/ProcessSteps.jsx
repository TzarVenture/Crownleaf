import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const STEPS = [
  { title: "Choose", text: "Pick from the catalogue, or tell us your budget and we suggest a set." },
  { title: "Brand", text: "Share your logo and we apply it across the products and packing." },
  { title: "Pack", text: "Each hamper is packed in a gift box with a personal note card." },
  { title: "Deliver", text: "Shipped across India without pricing or billing details inside." },
];

/**
 * ProcessSteps
 *
 * "What we do: process". Four verb-first steps with large numerals on a forest green band.
 * Copy follows the details on the live CrownLeaf product pages.
 */
export default function ProcessSteps() {
  return (
    <section aria-label="How bulk gifting works" className="py-14 sm:py-16 lg:py-20 bg-crown-green">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tone="light"
          eyebrow="How It Works"
          title="From first enquiry to delivered, in four steps"
        />
        <Reveal as="ol" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-8">
          {STEPS.map((step, i) => (
            <li key={step.title} className="border-t border-crown-gold pt-5">
              <span className="block text-5xl lg:text-6xl font-bold text-crown-gold-soft leading-none tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 text-lg font-bold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75 max-w-[280px]">{step.text}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
