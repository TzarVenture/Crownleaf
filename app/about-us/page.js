import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "About Us",
  description:
    "CrownLeaf crafts thoughtful, high-quality corporate gifts that express gratitude, strengthen relationships and reflect every brand's values.",
  alternates: { canonical: "/about-us" },
};

// Text copied from the previous crownleaf.co About Us page
const WHO_WE_ARE =
  "At Crown Leaf, we redefine the art of corporate gifting. Every gift is more than a gesture—it’s a reflection of appreciation, connection and care. We believe thoughtful gifting strengthens relationships and leaves lasting impressions. Our mission is to help businesses express gratitude through high-quality, beautifully curated gifts that embody authenticity, craftsmanship and purpose. From elegant designs to sustainable materials, each Crown Leaf creation tells a story of thoughtfulness and excellence, turning every occasion into a meaningful moment of appreciation and connection.";

const OUR_STORY =
  "Founded by the visionary behind Tzar Digital Agency, Crown Leaf was born from a passion for meaningful connections. Blending luxury, design and purpose, our founder set out to redefine corporate gifting—transforming every gesture into an experience of gratitude, elegance and lasting impact.";

const VISION =
  "To be the leading name in purposeful corporate gifting, creating meaningful, sustainable and memorable experiences that reflect every brand’s values and gratitude.";

const MISSION =
  "To create thoughtful, high-quality corporate gifts that express gratitude, strengthen relationships and reflect every brand’s values.";

const WHAT_WE_DO =
  "From luxury hampers to eco-friendly merchandise, Crown Leaf crafts bespoke gifting experiences that reflect your brand’s values. Perfect for onboarding, client appreciation or celebrations, we ensure seamless service, timely delivery and custom branding for gifts that truly stand out.";

const WHY_CHOOSE = [
  "Premium, handpicked products from trusted partners",
  "Fully customizable gifting solutions",
  "Sustainable and ethically sourced materials",
  "Pan-India delivery with reliable execution",
  "Dedicated gifting consultants for personalized service",
];

const eyebrowClass = "block text-[11px] font-bold uppercase tracking-[0.24em] mb-3";
const headingClass = "text-2xl sm:text-3xl lg:text-[38px] font-bold tracking-tight leading-[1.15] text-balance";
const wrap = "max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8";

export default function AboutUsPage() {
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
              <span className="text-crown-green font-semibold">About Us</span>
            </nav>
            <span className={`${eyebrowClass} text-crown-gold-hover`}>CrownLeaf</span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-crown-green leading-[1.1] text-balance">
              About Us
            </h1>
          </div>
        </section>

        {/* Who we are: text with the gift box photo */}
        <section aria-label="Who we are" className="bg-white">
          <div className={`${wrap} py-12 sm:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center`}>
            <div>
              <h2 className={`${headingClass} text-crown-green mb-5`}>Who We Are</h2>
              <p className="text-sm sm:text-[15px] leading-relaxed text-crown-ink/80">{WHO_WE_ARE}</p>
            </div>
            <div className="relative aspect-4/3 overflow-hidden">
              <Image
                src="/images/about/banner.webp"
                alt="A CrownLeaf gift box tied with a gold ribbon"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Our story: founder photo and note */}
        <section aria-label="Our story" className="bg-crown-surface border-y border-crown-line">
          <div className={`${wrap} py-12 sm:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center`}>
            <div className="lg:col-span-5">
              <div className="relative aspect-square overflow-hidden max-w-md">
                <Image
                  src="/images/about/founder.webp"
                  alt="Rahul Rastogi, Founder and CEO of Crown Leaf"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <h2 className={`${headingClass} text-crown-green mb-5`}>Our Story</h2>
              <p className="text-sm sm:text-[15px] leading-relaxed text-crown-ink/80 max-w-xl">{OUR_STORY}</p>
              <div className="mt-7 pt-5 border-t border-crown-line max-w-xl">
                <p className="text-lg font-bold text-crown-green">Rahul Rastogi</p>
                <p className="mt-0.5 text-sm text-crown-ink/70">Founder &amp; CEO</p>
              </div>
            </div>
          </div>
        </section>

        {/* Vision and mission */}
        <section aria-label="Vision and mission" className="bg-crown-green">
          <div className={`${wrap} py-12 sm:py-16 lg:py-20 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-0`}>
            <div className="md:pr-12 lg:pr-16 md:border-r md:border-white/20">
              <h2 className={`${headingClass} text-white mb-4`}>Our Vision</h2>
              <p className="text-sm sm:text-[15px] leading-relaxed text-white/80 max-w-md">{VISION}</p>
            </div>
            <div className="md:pl-12 lg:pl-16 md:border-l-0">
              <h2 className={`${headingClass} text-white mb-4`}>Our Mission</h2>
              <p className="text-sm sm:text-[15px] leading-relaxed text-white/80 max-w-md">{MISSION}</p>
            </div>
          </div>
        </section>

        {/* What we do and why choose us */}
        <section aria-label="What we do" className="bg-white">
          <div className={`${wrap} py-12 sm:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16`}>
            <div>
              <h2 className={`${headingClass} text-crown-green mb-5`}>What we do?</h2>
              <p className="text-sm sm:text-[15px] leading-relaxed text-crown-ink/80 max-w-xl">{WHAT_WE_DO}</p>
            </div>
            <div>
              <h2 className={`${headingClass} text-crown-green mb-5`}>Why Choose Crown Leaf</h2>
              <ul className="border-t border-crown-line">
                {WHY_CHOOSE.map((item, i) => (
                  <li key={item} className="flex gap-4 py-4 border-b border-crown-line text-sm sm:text-[15px] text-crown-ink">
                    <span className="shrink-0 w-6 text-xs font-bold tracking-wider text-crown-gold-hover pt-0.5">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{item}</span>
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
