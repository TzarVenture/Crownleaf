import Reveal from "@/components/Reveal";

// Facts taken from the live crownleaf.co product and bulk-enquiry pages.
const FACTS = [
  { figure: "Logo", label: "Custom logo branding on every gift" },
  { figure: "20+", label: "Bulk orders from 20 pieces" },
  { figure: "Note", label: "A personal note card with every hamper" },
  { figure: "India", label: "Delivery across the country" },
];

/**
 * ServiceStrip
 *
 * Slim forest green band directly under the hero. Four short facts set as large type,
 * no icons: it tells a bulk buyer what CrownLeaf does before they scroll.
 */
export default function ServiceStrip() {
  return (
    <section aria-label="What CrownLeaf offers" className="bg-crown-green">
      <Reveal as="ul" className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4">
        {FACTS.map((fact, i) => (
          <li
            key={fact.figure}
            className={`py-6 sm:py-7 ${i < 2 ? "border-b border-white/15 lg:border-b-0" : ""} ${
              i % 2 === 1 ? "pl-4 border-l border-white/15" : "pr-4"
            } ${i > 0 ? "lg:border-l lg:border-white/15 lg:pl-8" : ""}`}
          >
            <span className="block text-2xl sm:text-3xl font-bold tracking-tight text-crown-gold-soft leading-none">
              {fact.figure}
            </span>
            <span className="block mt-2 text-xs sm:text-[13px] text-white/80 leading-snug max-w-[220px]">
              {fact.label}
            </span>
          </li>
        ))}
      </Reveal>
    </section>
  );
}
