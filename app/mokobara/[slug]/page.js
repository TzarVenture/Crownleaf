import { Suspense } from "react";
import { notFound } from "next/navigation";
import ProductDetailView from "@/components/ProductDetailView";
import RelatedProducts from "@/components/RelatedProducts";
import { getProductBySlug, getVariations, productMetadata } from "@/lib/catalog";
import { isMokobara } from "@/lib/brands";
import { findMokobaraCategory, categoryPath } from "@/lib/mokobara";

export const revalidate = 60;

// Generated on first visit and then cached, like the normal product pages (no WooCommerce calls at build time)
export const dynamicParams = true;

export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  let product = null;
  try {
    product = await getProductBySlug(slug);
  } catch {
    return { title: "Mokobara | CrownLeaf" };
  }
  if (!product || !isMokobara(product)) {
    return { title: "Product Not Found", robots: { index: false } };
  }
  return productMetadata(product, `/mokobara/${product.slug}`);
}

export default async function MokobaraProductPage({ params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  // Only Mokobara products belong here; anything else is a normal "not found"
  if (!product || !isMokobara(product)) notFound();

  const variations = await getVariations(product);

  // The store category this product sits in (for the breadcrumb and the "more from" row)
  const category = (product.categories || []).map((c) => findMokobaraCategory(c.slug)).find(Boolean) || null;

  const breadcrumb = [{ label: "Mokobara", href: "/mokobara" }];
  if (category) breadcrumb.push({ label: category.name, href: `/mokobara/category/${category.slug}` });

  return (
    <>
      <ProductDetailView
        product={product}
        variations={variations}
        path={`/mokobara/${product.slug}`}
        brandName="Mokobara"
        breadcrumb={breadcrumb}
        purchaseMode="enquiry"
      />

      {/* More from the same category, streamed so it never delays the product */}
      {category && (
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <Suspense fallback={null}>
            <RelatedProducts
              categoryId={category.id}
              currentProductId={product.id}
              eyebrow="More From Mokobara"
              title={`More ${category.name}`}
              href={categoryPath(category.slug)}
              linkLabel={`View all ${category.name}`}
            />
          </Suspense>
        </div>
      )}
    </>
  );
}
