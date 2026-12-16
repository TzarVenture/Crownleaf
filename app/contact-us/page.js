import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnquiryCard from "@/components/EnquiryCard";
import { SALES_PHONE_DISPLAY, SALES_PHONE_TEL, whatsappLink } from "@/lib/site";

export const metadata = {
  title: "Contact Us",
  description:
    "Contact CrownLeaf in Mumbai for bulk corporate gifting, custom branded hampers, and bespoke business gift enquiries across India.",
  alternates: { canonical: "/contact-us" },
};

const DIRECT_LINES = [
  { label: "Bulk & Corporate Gifting", display: SALES_PHONE_DISPLAY, href: `tel:${SALES_PHONE_TEL}` },
  { label: "Direct Order Desk", display: "+91 7304056607", href: "tel:+917304056607" },
  { label: "Direct Order Desk", display: "+91 9004250252", href: "tel:+919004250252" },
];

const ADDRESS =
  "B, Ground Floor, Andheri E, Saki Vihar Rd, behind Finch Restaurant, Ganesh Nagar, Marol, Andheri East, Mumbai, Maharashtra 400072";

const eyebrowClass = "block text-[11px] font-bold uppercase tracking-[0.24em] mb-3";
const wrap = "max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8";

export default function ContactUsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-crown-canvas">
      <Navbar />
      <main id="main-content" className="flex-1">
        {/* Title band */}
        <section className="bg-crown-surface border-b border-crown-line">
          <div className={`${wrap} py-10 sm:py-14 lg:py-16`}>
            <nav aria-label="Breadcrumb" className="mb-5 text-xs font-medium text-crown-ink/70">
              <Link href="/" className="inline-block py-2.5 sm:py-0 hover:text-crown-green">
                Home
              </Link>
              <span className="mx-2 text-crown-ink/40">/</span>
              <span className="text-crown-green font-semibold">Contact Us</span>
            </nav>
            <span className={`${eyebrowClass} text-crown-gold-hover`}>CrownLeaf</span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-crown-green leading-[1.1] text-balance">
              Contact Us
            </h1>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-crown-ink/80 max-w-2xl">
              Let&apos;s craft something special. Reach our corporate gifting consultants directly or send your requirements for a volume quotation.
            </p>
          </div>
        </section>

        {/* Direct contact details + enquiry form */}
        <section aria-label="Contact details and enquiry form" className="bg-white">
          <div className={`${wrap} py-12 sm:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start`}>
            {/* Left column: official address, phones, email, WhatsApp */}
            <div className="lg:col-span-6 space-y-8">
              <div>
                <span className={`${eyebrowClass} text-crown-gold-hover`}>Get In Touch</span>
                <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold tracking-tight text-crown-green leading-[1.15] text-balance">
                  Speak with our gifting team
                </h2>
              </div>

              <dl className="divide-y divide-crown-line border-y border-crown-line">
                <div className="py-5">
                  <dt className="text-[11px] font-bold uppercase tracking-[0.2em] text-crown-gold-hover">
                    Studio &amp; Office Address
                  </dt>
                  <dd className="mt-2 text-sm sm:text-[15px] leading-relaxed text-crown-ink/85 max-w-lg">
                    {ADDRESS}
                  </dd>
                </div>

                <div className="py-5">
                  <dt className="text-[11px] font-bold uppercase tracking-[0.2em] text-crown-gold-hover">
                    Phone &amp; Bulk Inquiries
                  </dt>
                  <dd className="mt-2 space-y-2 text-sm sm:text-[15px]">
                    {DIRECT_LINES.map((line) => (
                      <div key={line.href} className="flex flex-wrap items-baseline justify-between gap-2 max-w-md">
                        <span className="text-crown-ink/70 text-xs sm:text-sm">{line.label}</span>
                        <a
                          href={line.href}
                          className="font-semibold text-crown-green hover:text-crown-gold-hover transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold"
                        >
                          {line.display}
                        </a>
                      </div>
                    ))}
                  </dd>
                </div>

                <div className="py-5">
                  <dt className="text-[11px] font-bold uppercase tracking-[0.2em] text-crown-gold-hover">
                    Email
                  </dt>
                  <dd className="mt-2">
                    <a
                      href="mailto:info@crownleaf.co"
                      className="text-sm sm:text-[15px] font-semibold text-crown-green hover:text-crown-gold-hover underline-offset-4 hover:underline transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold"
                    >
                      info@crownleaf.co
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap gap-3">
                <a
                  href={whatsappLink("Hi Crownleaf, I would like to connect regarding corporate gifting.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-control px-6 py-3.5 bg-crown-green hover:bg-crown-green-dark text-white text-xs font-bold uppercase tracking-[0.14em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold focus-visible:ring-offset-2"
                >
                  <span>Chat on WhatsApp</span>
                  <span aria-hidden="true">→</span>
                </a>
                <a
                  href={`tel:${SALES_PHONE_TEL}`}
                  className="inline-flex items-center justify-center rounded-control px-6 py-3.5 border border-crown-green/40 text-crown-green hover:border-crown-green hover:bg-crown-green hover:text-white text-xs font-bold uppercase tracking-[0.14em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold focus-visible:ring-offset-2"
                >
                  Call {SALES_PHONE_DISPLAY}
                </a>
              </div>
            </div>

            {/* Right column: shared Contact Form 7 enquiry card */}
            <div className="lg:col-span-6 w-full max-w-[600px] lg:ml-auto">
              <EnquiryCard source="contact-us" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
