import { notFound } from "next/navigation";
import MokobaraProducts, { categoryMetadata } from "@/components/MokobaraProducts";
import { getMokobaraCategory, MOKOBARA_CATEGORIES } from "@/lib/mokobara";

export const revalidate = 60;

// /mokobara is the store's first category
const FIRST = MOKOBARA_CATEGORIES[0].slug;

export async function generateMetadata() {
  try {
    const category = await getMokobaraCategory(FIRST);
    if (category) return categoryMetadata(category);
  } catch {
    // fall through to the generic title
  }
  return { title: "Mokobara | CrownLeaf" };
}

export default async function MokobaraPage() {
  const category = await getMokobaraCategory(FIRST);
  if (!category) notFound();
  return <MokobaraProducts category={category} />;
}
