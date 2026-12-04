"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

// Occasions as listed on crownleaf.co. Each links to the matching catalogue view.
const OCCASIONS = [
  { title: "Employee Onboarding", text: "Welcome kits for new joiners", href: "/products?category=welcome-kit", image: "/images/bento/bento-welcome-kit.webp" },
  { title: "Client Appreciation", text: "Executive sets for key accounts", href: "/products?category=client-gifts", image: "/images/bento/bento-executive-gifts.webp" },
  { title: "Work Anniversary", text: "Mark every year of service", href: "/products?category=work-anniversary-gifts", image: "/images/bespoke-gift-box.webp" },
  { title: "Reward & Recognition", text: "Thank high performers properly", href: "/products?category=rewards-and-recognition", image: "/images/bento/bento-drinkware.webp" },
  { title: "Birthday Gifts", text: "Personal touches for your team", href: "/products?search=birthday", image: "/images/bento/bento-festive-hampers.webp" },
  { title: "Thank You Gifts", text: "Say it with a considered gift", href: "/products?search=thank%20you", image: "/images/bento/bento-eco-friendly.webp" },
];

/**
 * OccasionShowcase ("Shop by occasion")
 *
 * An editorial list of occasions. On large screens a photograph on the right changes as a row
 * is hovered or focused; on small screens it is the list alone.
 */
export default function OccasionShowcase() {
  const [active, setActive] = useState(0);

  return (
    <section aria-label="Shop by occasion" className="py-14 sm:py-16 lg:py-20 bg-crown-canvas">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Shop by Occasion"
          title="A gift for every reason to say thank you"
          intro="Start from the moment you are marking and we will show the right sets."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <Reveal as="ul" className="lg:col-span-7 border-t border-crown-sand">
            {OCCASIONS.map((occasion, i) => (
              <li key={occasion.title} className="border-b border-crown-sand">
                <Link
                  href={occasion.href}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group flex items-center gap-4 sm:gap-6 py-5 sm:py-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold"
                >
                  <span
                    className={`w-8 text-sm font-bold tabular-nums transition-colors ${
                      active === i ? "text-crown-gold-hover" : "text-crown-ink/40"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1">
                    <span className="block text-lg sm:text-2xl font-bold tracking-tight text-crown-green group-hover:text-crown-gold-hover transition-colors">
                      {occasion.title}
                    </span>
                    <span className="block mt-1 text-xs sm:text-[13px] text-crown-ink/70">{occasion.text}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-crown-gold-hover transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </Reveal>

          <div className="hidden lg:block lg:col-span-5 sticky top-28">
            <div className="relative aspect-4/5 w-full overflow-hidden bg-crown-surface">
              {OCCASIONS.map((occasion, i) => (
                <Image
                  key={occasion.title}
                  src={occasion.image}
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="40vw"
                  className={`object-cover transition-opacity duration-500 ease-out ${active === i ? "opacity-100" : "opacity-0"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
