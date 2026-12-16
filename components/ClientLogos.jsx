import Image from "next/image";

/**
 * Brands CrownLeaf has worked with: a slim cream strip with a centered caption between two
 * hairlines, above a plain row of gray logos (no cards) that scrolls right to left forever.
 *
 * To add a brand: drop its logo (transparent PNG, trimmed to the artwork) into
 * public/images/clients/ and add one entry below. `src` is the file, `width` and `height`
 * are the file's pixel size, and `size` is the display height class, so logos of different
 * shapes carry a similar visual weight. The scroll itself is CSS (see .client-marquee in
 * app/globals.css) with no hover behaviour. Logos are shown in gray (grayscale + opacity on
 * the image); the files themselves keep their original colors.
 */
const CLIENTS = [
  { name: "9X Media", src: "/images/clients/9x-media.png", width: 233, height: 105, size: "h-9 sm:h-10" },
  { name: "HDFC Bank", src: "/images/clients/hdfc-bank.png", width: 511, height: 100, size: "h-6 sm:h-7" },
  { name: "Toprankers", src: "/images/clients/toprankers.png", width: 399, height: 71, size: "h-6 sm:h-7" },
  { name: "Urban Ladder", src: "/images/clients/urban-ladder.png", width: 443, height: 120, size: "h-9 sm:h-10" },
  { name: "ICICI Bank", src: "/images/clients/icici-bank.png", width: 484, height: 100, size: "h-6 sm:h-7" },
  { name: "Mokobara", src: "/images/clients/mokobara.png", width: 678, height: 100, size: "h-5 sm:h-6" },
  { name: "MRN Digital", src: "/images/clients/mrn-digital.png", width: 520, height: 350, size: "h-10 sm:h-12" },
  { name: "Kotak Mahindra Bank", src: "/images/clients/kotak-bank.png", width: 483, height: 120, size: "h-9 sm:h-10" },
  { name: "LegalEdge", src: "/images/clients/legaledge.png", width: 629, height: 110, size: "h-6 sm:h-7" },
];

// One half of the track: the list shown twice so it is wider than any screen.
// Only the very first copy is read out to screen readers; the rest are decorative.
// Spacing is padding on each item (not flex gap) so the two halves are exactly equal.
function LogoHalf({ decorative }) {
  return (
    <ul
      className={`client-marquee-half flex shrink-0 items-center ${decorative ? "client-marquee-dup" : ""}`}
      aria-hidden={decorative ? "true" : undefined}
    >
      {[0, 1].map((copy) =>
        CLIENTS.map((client) => (
          <li
            key={`${copy}-${client.name}`}
            className={`flex items-center px-6 sm:px-8 lg:px-10 ${copy === 1 ? "client-marquee-dup" : ""}`}
            aria-hidden={copy === 1 ? "true" : undefined}
          >
            <Image
              src={client.src}
              alt={decorative || copy === 1 ? "" : client.name}
              width={client.width}
              height={client.height}
              loading="eager"
              fetchPriority="low"
              className={`${client.size} w-auto max-w-none object-contain grayscale opacity-70`}
            />
          </li>
        ))
      )}
    </ul>
  );
}

export default function ClientLogos() {
  if (CLIENTS.length === 0) return null;

  return (
    <section aria-labelledby="clients-heading" className="bg-crown-surface py-8 sm:py-10">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 mb-6 sm:mb-7 flex items-center gap-4 sm:gap-6">
        <span className="h-px flex-1 bg-crown-sand" aria-hidden="true" />
        <h2
          id="clients-heading"
          className="text-[11px] font-bold uppercase tracking-[0.24em] text-crown-gold-hover text-center"
        >
          Trusted by brands across India
        </h2>
        <span className="h-px flex-1 bg-crown-sand" aria-hidden="true" />
      </div>
      <div className="client-marquee">
        <div className="client-marquee-track">
          <LogoHalf decorative={false} />
          <LogoHalf decorative />
        </div>
      </div>
    </section>
  );
}
