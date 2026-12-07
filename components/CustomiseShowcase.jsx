import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import EnquiryLink from "@/components/EnquiryLink";

// Branding methods to be confirmed with the CrownLeaf team before launch.
const METHODS = [
  { title: "Logo printing", text: "Your mark on drinkware, notebooks and bags." },
  { title: "Engraving and embossing", text: "A lasting finish on metal, leather and cork." },
  { title: "Gift box and note card", text: "Branded packing with a personal note in every hamper." },
];

/**
 * CustomiseShowcase
 *
 * "What we do: customise". One large photograph of a branded set beside a short numbered
 * list of branding methods and a link to the enquiry form.
 */
export default function CustomiseShowcase() {
  return (
    <section aria-label="Custom logo branding" className="py-14 sm:py-16 lg:py-20 bg-crown-surface">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <Reveal className="lg:col-span-7">
          <div className="relative aspect-4/3 w-full overflow-hidden bg-crown-sand">
            <Image
              src="/images/bento/bento-welcome-kit.webp"
              alt="A pine green welcome hamper with a notebook, bottle, mug, pen and note card, each printed with the same company name"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </div>
          <p className="mt-3 text-xs text-crown-ink/60">Illustration: one logo applied across a complete welcome kit.</p>
        </Reveal>

        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Custom Logo Branding"
            title="Your logo, on everything in the box"
            intro="Send us your logo and we brand the set, from the product to the packing."
            className="mb-6 sm:mb-8"
          />
          <Reveal as="ol" className="border-t border-crown-sand">
            {METHODS.map((method, i) => (
              <li key={method.title} className="flex gap-5 py-5 border-b border-crown-sand">
                <span className="text-2xl font-bold text-crown-gold-hover leading-none tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-sm sm:text-base font-semibold text-crown-green">{method.title}</h3>
                  <p className="mt-1 text-xs sm:text-[13px] text-crown-ink/70 leading-relaxed">{method.text}</p>
                </div>
              </li>
            ))}
          </Reveal>
          <Reveal className="mt-8">
            <EnquiryLink className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-control bg-crown-green hover:bg-crown-green-dark text-white text-xs font-bold uppercase tracking-[0.16em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold focus-visible:ring-offset-2">
              <span>Request branding quote</span>
              <span aria-hidden="true">→</span>
            </EnquiryLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
