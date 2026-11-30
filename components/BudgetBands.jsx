import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

// These match the price tiers already used by the filter on /products.
const BANDS = [
  { label: "Under", figure: "₹1,000", note: "Notebooks, pens, desk essentials", href: "/products?max_price=1000" },
  { label: "From", figure: "₹1,000 to ₹2,500", note: "Drinkware, sets and journals", href: "/products?min_price=1000&max_price=2500" },
  { label: "From", figure: "₹2,500 to ₹5,000", note: "Executive and premium hampers", href: "/products?min_price=2500&max_price=5000" },
];

/**
 * BudgetBands ("Shop by budget")
 *
 * Three price bands that link into the catalogue with the price filter applied.
 */
export default function BudgetBands() {
  return (
    <section aria-label="Shop by budget" className="py-14 sm:py-16 lg:py-20 bg-crown-surface">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Shop by Budget"
          title="Start from what you plan to spend per gift"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
          {BANDS.map((band, i) => (
            <Reveal key={band.figure} index={i} className="h-full">
              <Link
                href={band.href}
                className="group flex h-full flex-col justify-between gap-10 p-6 sm:p-8 bg-white border border-crown-line hover:border-crown-gold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold"
              >
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.24em] text-crown-gold-hover">
                    {band.label}
                  </span>
                  <span className="block mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-crown-green">{band.figure}</span>
                  <span className="block mt-2 text-sm text-crown-ink/70">{band.note}</span>
                </div>
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-crown-green group-hover:text-crown-gold-hover transition-colors">
                  View gifts
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
