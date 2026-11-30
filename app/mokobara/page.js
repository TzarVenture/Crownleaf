import { notFound } from "next/navigation";
import ProductDetailView from "@/components/ProductDetailView";
import { getMokobaraProducts, getVariations, productMetadata } from "@/lib/catalog";

export const revalidate = 60;

// /mokobara shows the newest backpack; its search engine address is that backpack's own page.
export async function generateMetadata() {
  try {
    const [first] = await getMokobaraProducts();
    if (first) return productMetadata(first, `/mokobara/${first.slug}`);
  } catch {
    // fall through to the generic title
  }
  return { title: "Mokobara Backpacks for Corporate Gifting" };
}

export default async function MokobaraPage() {
  const [first] = await getMokobaraProducts();
  if (!first) notFound();

  const variations = await getVariations(first);

  return (
    <ProductDetailView
      product={first}
      variations={variations}
      path={`/mokobara/${first.slug}`}
      brandName="Mokobara"
      breadcrumb={[{ label: "Mokobara", href: "/mokobara" }]}
    />
  );
}
