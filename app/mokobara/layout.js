import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackpackTypeStrip from "@/components/BackpackTypeStrip";
import { getMokobaraProducts, decodeEntities } from "@/lib/catalog";
import { formatINR } from "@/lib/site";

export const revalidate = 60; // refreshed every 60 seconds, like the other catalogue pages

// "Transit Backpack – 30L by Mokobara" becomes "Transit Backpack – 30L" (the whole page is Mokobara)
const shortName = (name) => decodeEntities(name).replace(/\s+by\s+Mokobara\s*$/i, "");

/**
 * Shared frame of the Mokobara store: title band, the row of backpack types, then the selected
 * backpack (the page). Because this is a layout, the header, footer and the type row stay in
 * place when a type is clicked and only the product below changes.
 */
export default async function MokobaraLayout({ children }) {
  const products = await getMokobaraProducts();
  const items = products.map((p) => ({
    slug: p.slug,
    name: shortName(p.name),
    price: p.price ? formatINR(p.price) : null,
    image: p.images?.[0]?.src || null,
  }));

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main id="main-content" className="flex-1 w-full">
        <section aria-label="Mokobara store" className="bg-crown-surface border-b border-crown-line">
          <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            <span className="block text-[11px] font-bold uppercase tracking-[0.24em] text-crown-gold-hover mb-2">
              Brand Store
            </span>
            <p className="text-2xl sm:text-3xl font-bold tracking-tight text-crown-green">Mokobara Backpacks</p>
            <p className="mt-1.5 text-sm text-crown-ink/70">
              Pick a type below. Every backpack can be ordered in bulk with your branding.
            </p>
          </div>
        </section>

        {items.length > 0 && (
          <section aria-label="Choose a backpack type" className="bg-white border-b border-crown-line">
            <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4">
              <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.24em] text-crown-ink/60">
                {items.length} backpack types
              </p>
              <BackpackTypeStrip items={items} />
            </div>
          </section>
        )}

        {children}
      </main>
      <Footer />
    </div>
  );
}
