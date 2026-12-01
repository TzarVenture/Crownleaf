import { Suspense } from "react";
import { notFound, permanentRedirect } from "next/navigation";
import Navbar from "@/components/Navbar";
import ProductDetailView from "@/components/ProductDetailView";
import RelatedProducts from "@/components/RelatedProducts";
import Footer from "@/components/Footer";
import { getProductBySlug, getVariations, productMetadata } from "@/lib/catalog";
import { isMokobara } from "@/lib/brands";

export const revalidate = 60; // ISR cache revalidation every 60 seconds

// Product pages are NOT pre-rendered at build time. They are generated on the first visit and then
// cached and refreshed every 60 seconds (revalidate above).
// Why: pre-rendering made every deploy depend on the WordPress server answering, from the build
// machine, for each product at that moment. One timeout failed the whole build and blocked the release.
// Returning an empty list keeps the build independent of WordPress; pages still render on demand.
export const dynamicParams = true;

export async function generateStaticParams() {
  return [];
}

// Dynamic SEO metadata from WordPress
export async function generateMetadata({ params }) {
  const { slug } = await params;
  let product = null;
  try {
    product = await getProductBySlug(slug);
  } catch {
    return { title: "CrownLeaf Corporate Gifting" };
  }

  if (!product) {
    return { title: "Product Not Found", robots: { index: false } };
  }

  // Mokobara backpacks live on the Mokobara store pages
  if (isMokobara(product)) return productMetadata(product, `/mokobara/${product.slug}`);

  return productMetadata(product, `/product/${product.slug}`);
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  // One page per Mokobara backpack: the Mokobara store page
  if (isMokobara(product)) {
    permanentRedirect(`/mokobara/${product.slug}`);
  }

  const variations = await getVariations(product);
  const primaryCategory = product.categories && product.categories.length > 0 ? product.categories[0] : null;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main id="main-content" className="flex-1 w-full">
        <ProductDetailView
          product={product}
          variations={variations}
          path={`/product/${product.slug}`}
          breadcrumb={
            primaryCategory
              ? [{ label: primaryCategory.name, href: `/products?category=${primaryCategory.slug}` }]
              : []
          }
        />

        {/* Related products (same category), streamed asynchronously */}
        {primaryCategory && (
          <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
            <Suspense fallback={null}>
              <RelatedProducts
                categoryId={primaryCategory.id}
                currentProductId={product.id}
                href={primaryCategory.slug ? `/products?category=${primaryCategory.slug}` : "/products"}
              />
            </Suspense>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
