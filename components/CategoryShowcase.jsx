import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { WP_URL } from "@/lib/site";

// `slug` must match the WooCommerce category slug (note: the live site spells eco-friendly "eco-freindly").
const TILES = [
  {
    slug: "welcome-kit",
    title: "Employee Welcome Kits",
    note: "Onboarding kits for new joiners",
    image: "/images/bento/bento-welcome-kit.webp",
    large: true,
  },
  {
    slug: "executive-gifts",
    title: "Executive Gifts",
    image: "/images/bento/bento-executive-gifts.webp",
  },
  {
    slug: "drinkware",
    title: "Drinkware",
    image: "/images/bento/bento-drinkware.webp",
  },
  {
    slug: "client-gifts",
    title: "Client Gifts",
    image: `${WP_URL}/wp-content/uploads/2026/02/No_Respansabilities_1b28863f-8fe2-4a61-9c34-2a80329e1000_480x480.webp`,
  },
  {
    slug: "eco-freindly",
    title: "Eco-friendly Gifts",
    image: "/images/bento/bento-eco-friendly.webp",
  },
];

/**
 * CategoryShowcase
 *
 * "Shop by category" mosaic: one large tile and four smaller ones, each captioned below its
 * photograph with the live product count from WooCommerce (`counts` maps slug to number).
 */
export default function CategoryShowcase({ counts = {} }) {
  return (
    <section aria-label="Shop by category" className="py-14 sm:py-16 lg:py-20 bg-crown-canvas">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Shop by Category"
          title="Gifts for every team, client and milestone"
          intro="Browse the collections our corporate customers order most."
          href="/products"
          linkLabel="All products"
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
          {TILES.map((tile, i) => {
            const count = counts[tile.slug];
            return (
              <Reveal
                key={tile.slug}
                index={i}
                className={tile.large ? "col-span-2 lg:row-span-2" : "col-span-1"}
              >
                <Link
                  href={`/products?category=${tile.slug}`}
                  className="group flex flex-col h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold focus-visible:ring-offset-2 focus-visible:ring-offset-crown-canvas"
                >
                  <div
                    className={`relative w-full overflow-hidden bg-crown-surface flex-1 ${
                      tile.large ? "aspect-4/3 lg:aspect-auto lg:min-h-[440px]" : "aspect-4/3"
                    }`}
                  >
                    <Image
                      src={tile.image}
                      alt={tile.title}
                      fill
                      sizes={tile.large ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 50vw, 25vw"}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="pt-3.5 pb-3 flex items-start justify-between gap-3 border-b border-crown-sand transition-colors group-hover:border-crown-gold">
                    <div>
                      <h3 className="text-[13px] sm:text-sm font-bold uppercase tracking-[0.08em] text-crown-green leading-snug">
                        {tile.title}
                      </h3>
                      <p className="mt-1 text-xs text-crown-ink/70">
                        {tile.note ? `${tile.note}` : ""}
                        {tile.note && count ? " · " : ""}
                        {count ? `${count} products` : ""}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="text-crown-gold-hover leading-none mt-0.5 transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
