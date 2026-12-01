import { notFound } from "next/navigation";
import MokobaraProducts, { categoryMetadata } from "@/components/MokobaraProducts";
import { getMokobaraCategory } from "@/lib/mokobara";

export const revalidate = 60;

// Generated on first visit and then cached (no WooCommerce calls at build time for these pages)
export const dynamicParams = true;

export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  try {
    const category = await getMokobaraCategory(slug);
    if (category) return categoryMetadata(category);
  } catch {
    return { title: "Mokobara | CrownLeaf" };
  }
  return { title: "Category Not Found", robots: { index: false } };
}

export default async function MokobaraCategoryPage({ params }) {
  const { slug } = await params;
  const category = await getMokobaraCategory(slug);
  if (!category) notFound();
  return <MokobaraProducts category={category} />;
}
