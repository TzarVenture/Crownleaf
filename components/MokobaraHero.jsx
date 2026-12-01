import Image from "next/image";
import Link from "next/link";

/**
 * MokobaraHero: split banner at the top of the Mokobara store. Solid forest green panel with the
 * headline on the left, the photo on the right (above the text on phones). The text never sits
 * on the photo, so it is always readable.
 */
export default function MokobaraHero() {
  return (
    <section aria-label="Mokobara brand store" className="grid grid-cols-1 lg:grid-cols-2 bg-crown-green">
      <div className="relative order-first aspect-4/3 sm:aspect-16/9 lg:aspect-auto lg:min-h-[460px] lg:order-last">
        <Image
          src="/images/mokobara/hero.webp"
          alt="Backpack, cabin suitcase, briefcase, passport holder and packing cubes laid out on a linen surface"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </div>

      <div className="flex items-center">
        <div className="w-full max-w-[650px] lg:ml-auto px-4 sm:px-6 lg:pl-8 lg:pr-14 py-10 sm:py-12 lg:py-16">
          <span className="block text-[11px] font-bold uppercase tracking-[0.24em] text-crown-gold-soft mb-4">
            Brand Store
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] text-white">Mokobara</h1>
          <p className="mt-5 max-w-md text-balance text-sm sm:text-base text-white/80 leading-relaxed">
            Backpacks, luggage and travel gear. Branded for your team.
          </p>
          <div className="mt-8">
            <Link
              href="/#enquiry"
              className="inline-flex items-center justify-center gap-2 h-12 px-7 bg-crown-gold hover:bg-crown-gold-hover text-white text-xs font-bold uppercase tracking-[0.16em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-crown-green"
            >
              <span>Get bulk pricing</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
