import { SALES_PHONE_DISPLAY, SALES_PHONE_TEL } from "@/lib/site";
import EnquiryLink from "@/components/EnquiryLink";
import { MIN_ORDER_QTY } from "@/lib/commerce";

/** The green "Bulk and Corporate Orders" band shown at the bottom of product and Mokobara pages. */
export default function BulkOrdersBand() {
  return (
    <section aria-label="Bulk and corporate orders" className="bg-crown-green">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 lg:py-16">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 lg:gap-12">
          <div className="max-w-xl">
            <span className="block text-[11px] font-bold uppercase tracking-[0.24em] text-crown-gold-soft mb-3">
              Bulk and Corporate Orders
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-[1.15] text-balance">
              Ordering for a team? We brand and pack it for you.
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] text-white/75 leading-relaxed">
              Minimum order {MIN_ORDER_QTY} units. Volume pricing, corporate logo engraving, custom packaging, and sample kits available.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <EnquiryLink className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-control bg-crown-gold hover:bg-crown-gold-soft text-crown-green-dark text-xs font-bold uppercase tracking-[0.16em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-crown-green">
              <span>Enquire for Bulk Order</span>
              <span aria-hidden="true">→</span>
            </EnquiryLink>
            <a
              href={`tel:${SALES_PHONE_TEL}`}
              className="text-xs font-bold uppercase tracking-[0.16em] text-white border-b border-white/40 pt-3.5 sm:pt-0 pb-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold-soft"
            >
              Call {SALES_PHONE_DISPLAY}
            </a>
          </div>
        </div>
  
        <ul className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-3 border-t border-white/20">
          {[
            ["Custom Branding", "Laser and UV print"],
            ["Quality Assured", "Verified materials"],
            ["Pan-India Dispatch", "Insured transit"],
          ].map(([title, sub]) => (
            <li key={title} className="py-5 sm:py-6 sm:pr-6 border-b sm:border-b-0 border-white/15 last:border-b-0">
              <span className="block text-lg sm:text-xl font-bold text-crown-gold-soft">{title}</span>
              <span className="block mt-1 text-sm text-white/75">{sub}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
