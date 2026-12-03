import EnquiryCard from "@/components/EnquiryCard";
import Reveal from "@/components/Reveal";

const NEXT_STEPS = [
  "Tell us what you need, how many and your budget.",
  "We reply with suggestions and a volume quotation.",
  "You approve, and we brand, pack and deliver.",
];

/**
 * The bulk and corporate enquiry section of the home page (target of every "Request Quote" and
 * "Bulk Enquiry" link, through id="enquiry"). The form itself is the shared EnquiryCard.
 */
export default function OccasionEnquiryForm() {
  return (
    <section id="enquiry" aria-label="Bulk gifting enquiry" className="bg-crown-green py-14 sm:py-16 lg:py-20">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Left: what happens next and direct contact */}
        <div className="lg:col-span-6 max-w-lg text-white">
          <span className="block text-[11px] font-bold uppercase tracking-[0.24em] text-crown-gold-soft mb-3">
            Bulk and Corporate Enquiry
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-bold tracking-tight leading-[1.15] text-balance">
            Tell us what you need. We will send a volume quotation.
          </h2>

          <ol className="mt-8 border-t border-white/20">
            {NEXT_STEPS.map((step, i) => (
              <li key={step} className="flex gap-4 py-4 border-b border-white/20">
                <span className="text-lg font-bold text-crown-gold-soft leading-none tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-sm text-white/85 leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>

          <p className="mt-8 text-sm text-white/75">Prefer to talk? Reach us directly:</p>
          <ul className="mt-3 space-y-2 text-sm font-semibold">
            <li>
              <a href="tel:+917760775875" className="hover:text-crown-gold-soft transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold-soft">
                +91 77607 75875
              </a>
            </li>
            <li>
              <a href="mailto:info@crownleaf.co" className="hover:text-crown-gold-soft transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold-soft">
                info@crownleaf.co
              </a>
            </li>
          </ul>
        </div>

        {/* Right: the form */}
        <Reveal className="lg:col-span-6 w-full max-w-[600px] lg:ml-auto">
          <EnquiryCard />
        </Reveal>
      </div>
    </section>
  );
}
