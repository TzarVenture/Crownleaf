import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import BulkOrdersBand from "@/components/BulkOrdersBand";
import { categoryPath } from "@/lib/mokobara";

// Search engine details for one category list page
export function categoryMetadata(category) {
  const path = categoryPath(category.slug);
  const title = `Mokobara ${category.name} for Corporate Gifting | CrownLeaf`;
  const description = `${category.products.length} Mokobara ${category.name.toLowerCase()}, available in bulk with your branding from CrownLeaf.`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, type: "website", url: path },
  };
}

/**
 * MokobaraProducts: the products of the selected category (heading, then the grid), followed by
 * the bulk orders band. `category` comes from getMokobaraCategory().
 */
export default function MokobaraProducts({ category }) {
  const { name, products } = category;

  return (
    <>
      <section aria-label={`Mokobara ${name}`} className="bg-crown-canvas">
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 lg:py-16">
          <SectionHeading
            eyebrow="Mokobara"
            title={name}
            intro={`${products.length} ${products.length === 1 ? "product" : "products"}, all available with your logo.`}
          />

          {products.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4 lg:gap-5">
              {products.map((product, i) => (
                <Reveal key={product.id} index={i % 4} className="h-full">
                  <ProductCard product={product} variant="showcase" aspectRatio="aspect-square" />
                </Reveal>
              ))}
            </div>
          ) : (
            <p className="py-10 text-sm text-crown-ink/70">No products in this category right now.</p>
          )}
        </div>
      </section>

      <BulkOrdersBand />
    </>
  );
}
