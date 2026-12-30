import ProductCard from "@/components/ProductCard";
import SectionHeading from "@/components/SectionHeading";
import { wcApi } from "@/lib/woocommerce";
import { attachImageSizes } from "@/lib/wpImages";
import { withoutPrice } from "@/lib/brands";

// Other in-stock products from the same category
async function getRelatedProducts(categoryId, currentProductId) {
  if (!categoryId) return [];
  try {
    const response = await wcApi.get("products", {
      category: categoryId,
      status: "publish",
      stock_status: "instock", // Strictly in-stock products
      per_page: 4,
    });
    const related = (response.data || []).filter((p) => p.id !== currentProductId).slice(0, 3);
    return (await attachImageSizes(related)).map(withoutPrice);
  } catch (err) {
    console.error("Error fetching related products:", err?.message);
    return [];
  }
}

/**
 * RelatedProducts: a row of up to three more products from the same category, shown under a
 * product page. Streamed (wrap it in <Suspense>) so it never delays the product itself.
 */
export default async function RelatedProducts({
  categoryId,
  currentProductId,
  eyebrow = "More From This Collection",
  title = "You may also like",
  href = "/products",
  linkLabel = "View collection",
}) {
  const relatedProducts = await getRelatedProducts(categoryId, currentProductId);
  if (!relatedProducts || relatedProducts.length === 0) return null;

  return (
    <section className="py-14 sm:py-16 lg:py-20">
      <SectionHeading eyebrow={eyebrow} title={title} href={href} linkLabel={linkLabel} />

      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-4 lg:gap-5">
        {relatedProducts.map((rel) => (
          <ProductCard key={rel.id} product={rel} variant="showcase" aspectRatio="aspect-square" />
        ))}
      </div>
    </section>
  );
}
