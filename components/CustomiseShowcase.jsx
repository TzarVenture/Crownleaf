import EnquiryLink from "@/components/EnquiryLink";
import EngravedBox from "@/components/EngravedBox";
import Reveal from "@/components/Reveal";

/**
 * CustomiseShowcase
 *
 * "What we do: customise". Three calm columns on large screens: the heading and one line on the left,
 * the welcome kit (logo engraved on live) in the centre, and a short line with the quote button
 * on the right. On smaller screens they stack in the same order.
 */
export default function CustomiseShowcase() {
  return (
    <section aria-label="Custom logo branding" className="pt-4 pb-16 sm:pt-6 sm:pb-20 lg:pt-8 lg:pb-24 bg-crown-canvas">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)_minmax(0,1fr)] lg:gap-14 lg:items-center">
        <Reveal className="lg:max-w-[340px]">
          <h2 className="text-2xl sm:text-3xl lg:text-[30px] font-bold tracking-tight leading-[1.2] text-crown-green text-balance">
            Your logo,<br className="hidden lg:block" /> on everything<br className="hidden lg:block" /> in the box
          </h2>
          <p className="mt-4 text-base lg:text-[17px] leading-relaxed text-crown-ink/75">
            Send us your logo and we brand the whole set, from the product to the packing.
          </p>
        </Reveal>

        <EngravedBox />

        <Reveal className="lg:max-w-[300px] lg:justify-self-end w-full">
          <h3 className="text-xl lg:text-2xl font-semibold leading-snug text-crown-green">Ordering for your team?</h3>
          <p className="mt-3 text-base lg:text-[17px] leading-relaxed text-crown-ink/75">
            Tell us the quantity and your budget. We send a volume quotation.
          </p>
          <EnquiryLink className="mt-7 inline-flex w-full sm:w-auto items-center justify-center min-h-12 px-8 rounded-control bg-crown-green hover:bg-crown-green-dark text-white text-[15px] font-semibold tracking-wide transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold focus-visible:ring-offset-2">
            Request a bulk quote
          </EnquiryLink>
        </Reveal>
      </div>
    </section>
  );
}
