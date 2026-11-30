import { notFound } from "next/navigation";
import ProductDetailView from "@/components/ProductDetailView";
import { getProductBySlug, getVariations, productMetadata } from "@/lib/catalog";
import { isMokobara } from "@/lib/brands";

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
    return { title: "Mokobara Backpacks | CrownLeaf" };
  }
  if (!product || !isMokobara(product)) {
    return { title: "Product Not Found", robots: { index: false } };
  }
  return productMetadata(product, `/mokobara/${product.slug}`);
}

export default async function MokobaraBackpackPage({ params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  // Only Mokobara products belong here; anything else is a normal "not found"
  if (!product || !isMokobara(product)) notFound();

  const variations = await getVariations(product);

  return (
    <ProductDetailView
      product={product}
      variations={variations}
      path={`/mokobara/${product.slug}`}
      brandName="Mokobara"
      breadcrumb={[{ label: "Mokobara", href: "/mokobara" }]}
    />
  );
}
