import { cache } from "react";
import { wcApi } from "@/lib/woocommerce";
import { isMokobara } from "@/lib/brands";
import { attachImageSizes } from "@/lib/wpImages";

// The Mokobara store's categories, in the order they are shown. `id` is the WooCommerce category id.
export const MOKOBARA_CATEGORIES = [
  { slug: "backpacks", name: "Backpacks", id: "56" },
  { slug: "luggage", name: "Luggage", id: "124" },
  { slug: "travel-accessories", name: "Travel Accessories", id: "123" },
  { slug: "briefcases-duffles", name: "Briefcases & Duffles", id: "151" },
  { slug: "kids-luggage", name: "Kids Luggage", id: "182" },
  { slug: "luggage-covers", name: "Luggage Covers", id: "181" },
];

export const findMokobaraCategory = (slug) => MOKOBARA_CATEGORIES.find((c) => c.slug === slug) || null;

// The page address that lists a category. Backpacks (the first category) is the store's home.
export const categoryPath = (slug) => (slug === MOKOBARA_CATEGORIES[0].slug ? "/mokobara" : `/mokobara/category/${slug}`);

// In-stock, published Mokobara products of one category, newest first.
// A failed WooCommerce request THROWS, so the error page shows instead of an empty (and cached) page.
const LIST_FIELDS = "id,name,slug,price,regular_price,sale_price,on_sale,images,categories,brands,short_description,stock_status,type";

const getCategoryProducts = cache(async (categoryId) => {
  try {
    const response = await wcApi.get("products", {
      category: categoryId,
      status: "publish", // Strictly published products only
      stock_status: "instock",
      per_page: 100,
      _fields: LIST_FIELDS, // only what the cards use: about half the data, so WordPress answers faster
    });
    return (response.data || []).filter(isMokobara);
  } catch (err) {
    console.error("Error fetching Mokobara category products:", err?.message);
    throw new Error("Unable to load the Mokobara range right now.");
  }
});

// One category with its products, or null for an unknown slug.
export async function getMokobaraCategory(slug) {
  const category = findMokobaraCategory(slug);
  if (!category) return null;
  const products = await getCategoryProducts(category.id);
  // WordPress's own image sizes for the photos on this category page (one request)
  await attachImageSizes(products);
  return { ...category, products };
}

// All categories with their products (counts and cover photos for the category row).
export const getMokobaraCategories = cache(async () => {
  const categories = await Promise.all(MOKOBARA_CATEGORIES.map(async (c) => ({ ...c, products: await getCategoryProducts(c.id) })));
  // The category row only shows each category's first photo, so only those get their sizes (one request)
  await attachImageSizes(categories.map((c) => c.products[0]).filter(Boolean));
  return categories;
});
