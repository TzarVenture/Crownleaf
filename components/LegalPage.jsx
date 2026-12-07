import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LEGAL_CONTENT } from "@/lib/legalContent";

// The four policy pages, used for the "Other policies" row at the bottom of each page
export const POLICY_PAGES = [
  { key: "privacy", href: "/privacy-policy", label: "Privacy Policy" },
  { key: "refund", href: "/refund-and-returns-policy", label: "Refund and Returns Policy" },
  { key: "shipping", href: "/shipping-policy", label: "Shipping Policy" },
  { key: "terms", href: "/terms-conditions", label: "Terms & Conditions" },
];

const linkClass =
  "text-crown-gold-hover underline underline-offset-2 hover:text-crown-green focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold";

// Turns e-mail addresses and web addresses inside a paragraph into links; everything else stays text.
function linkify(text) {
  return text.split(/([\w.+-]+@[\w-]+(?:\.[\w-]+)+|https?:\/\/[^\s]+)/g).map((part, i) => {
    if (i % 2 === 0) return part;
    if (part.includes("@")) {
      return (
        <a key={i} href={`mailto:${part}`} className={linkClass}>
          {part}
        </a>
      );
    }
    const url = part.replace(/[.,;]+$/, "");
    return (
      <a key={i} href={url} target="_blank" rel="noopener noreferrer" className={linkClass}>
        {part}
      </a>
    );
  });
}

/**
 * LegalPage: shared layout for the policy pages. A cream title band, then the text in a
 * narrow readable column, then links to the other policies.
 * `contentKey` picks the text from lib/legalContent.js.
 */
export default function LegalPage({ contentKey, eyebrow = "Policies", title, intro }) {
  const blocks = LEGAL_CONTENT[contentKey] || [];
  const others = POLICY_PAGES.filter((p) => p.key !== contentKey);

  return (
    <div className="min-h-screen flex flex-col bg-crown-canvas">
      <Navbar />
      <main id="main-content" className="flex-1">
        <section className="bg-crown-surface border-b border-crown-line">
          <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
            <nav aria-label="Breadcrumb" className="mb-5 text-xs font-medium text-crown-ink/70">
              <Link href="/" className="inline-block py-2.5 sm:py-0 hover:text-crown-green">
                Home
              </Link>
              <span className="mx-2 text-crown-ink/40">/</span>
              <span className="text-crown-green font-semibold">{title}</span>
            </nav>
            <span className="block text-[11px] font-bold uppercase tracking-[0.24em] text-crown-gold-hover mb-3">
              {eyebrow}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-crown-green leading-[1.1] text-balance">
              {title}
            </h1>
            {intro && <p className="mt-4 max-w-2xl text-sm sm:text-base text-crown-ink/75 leading-relaxed">{intro}</p>}
          </div>
        </section>

        <section className="bg-white">
          <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
            <article className="max-w-3xl text-sm sm:text-[15px] text-crown-ink/80 leading-relaxed">
              {blocks.map((block, i) => {
                if (block.t === "h") {
                  return (
                    <h2 key={i} className="mt-9 first:mt-0 mb-3 text-lg sm:text-xl font-bold tracking-tight text-crown-green">
                      {block.x}
                    </h2>
                  );
                }
                if (block.t === "sub") {
                  return (
                    <h3 key={i} className="mt-6 mb-2 text-base font-bold text-crown-green">
                      {block.x}
                    </h3>
                  );
                }
                if (block.t === "ul") {
                  return (
                    <ul key={i} className="mb-4 list-disc pl-5 space-y-1.5">
                      {block.x.map((item) => (
                        <li key={item}>{linkify(item)}</li>
                      ))}
                    </ul>
                  );
                }
                return (
                  <p key={i} className="mb-4 whitespace-pre-line">
                    {linkify(block.x)}
                  </p>
                );
              })}
            </article>

            <div className="mt-12 pt-8 border-t border-crown-line max-w-3xl">
              <span className="block text-[11px] font-bold uppercase tracking-[0.24em] text-crown-gold-hover mb-4">
                Other policies
              </span>
              <ul className="flex flex-wrap gap-x-8 gap-y-3">
                {others.map((p) => (
                  <li key={p.key}>
                    <Link
                      href={p.href}
                      className="text-xs font-bold uppercase tracking-[0.16em] text-crown-green border-b border-crown-green/40 pt-3.5 sm:pt-0 pb-1 hover:text-crown-gold-hover hover:border-crown-gold-hover transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold"
                    >
                      {p.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
