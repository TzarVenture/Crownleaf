import MokobaraHero from "@/components/MokobaraHero";
import MokobaraCategoryRow from "@/components/MokobaraCategoryRow";
import { getMokobaraCategories, categoryPath } from "@/lib/mokobara";

export const revalidate = 60;

/**
 * The Mokobara store list pages: hero, then the category row, then the selected category's
 * products (the page). A layout, so the hero and row stay in place when a category is clicked
 * and only the products change.
 */
export default async function MokobaraStoreLayout({ children }) {
  const categories = await getMokobaraCategories();

  const items = categories.map((c) => ({
    slug: c.slug,
    name: c.name,
    count: c.products.length,
    image: c.products[0]?.images?.[0] || null, // { src, sizes }
    href: categoryPath(c.slug),
  }));

  return (
    <>
      <MokobaraHero />

      <section aria-label="Shop Mokobara by category" className="bg-white border-b border-crown-line">
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 pt-7 sm:pt-8 pb-3">
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.24em] text-crown-ink/60">Shop by category</p>
          <MokobaraCategoryRow items={items} />
        </div>
      </section>

      {children}
    </>
  );
}
