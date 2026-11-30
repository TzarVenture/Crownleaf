import { cache } from "react";
import { wcApi } from "@/lib/woocommerce";
import { SITE_URL } from "@/lib/site";
import { isMokobara } from "@/lib/brands";

// WooCommerce category that holds the Mokobara backpacks ("Backpacks")
const BACKPACKS_CATEGORY_ID = "56";

export const stripTags = (html) => (html || "").replace(/<[^>]*>?/gm, " ").replace(/\s+/g, " ").trim();

// Product names arrive with HTML entities (for example "&#8211;" for a dash)
export function decodeEntities(text) {
  return String(text || "")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

// Memoize per request pass (prevents duplicate API calls between metadata and page render).
// A failed WooCommerce request THROWS (so the error page is shown and the last good page stays cached)
// instead of returning null, which would have been cached as a 404 for a minute.
export const getProductBySlug = cache(async (slug) => {
  try {
    const response = await wcApi.get("products", {
      slug,
      status: "publish", // Strictly published products only
    });
    return response.data && response.data.length > 0 ? response.data[0] : null;
  } catch (err) {
    console.error("Error fetching product by slug:", err?.message);
    throw new Error("Unable to load this product right now.");
  }
});

// Variations for variable products (colour, etc.). Empty for simple products.
export const getVariations = cache(async (product) => {
  if (product.type !== "variable") return [];
  try {
    const response = await wcApi.get(`products/${product.id}/variations`, { per_page: 100 });
    return (response.data || [])
      .filter((v) => v.status === "publish")
      .map((v) => ({
        id: v.id,
        price: v.price,
        regular_price: v.regular_price,
        attributes: (v.attributes || []).map((a) => ({ name: a.name, option: a.option })),
        stock_status: v.stock_status,
        stock_quantity: v.stock_quantity,
        purchasable: v.purchasable,
        image: v.image?.src || null,
      }));
  } catch (err) {
    console.error("Error fetching product variations:", err?.message);
    throw new Error("Unable to load this product right now.");
  }
});

// Every in-stock Mokobara backpack, newest first (the order WooCommerce returns them in).
export const getMokobaraProducts = cache(async () => {
  try {
    const response = await wcApi.get("products", {
      category: BACKPACKS_CATEGORY_ID,
      status: "publish", // Strictly published products only
      stock_status: "instock",
      per_page: 100,
    });
    return (response.data || []).filter(isMokobara);
  } catch (err) {
    console.error("Error fetching Mokobara products:", err?.message);
    throw new Error("Unable to load the Mokobara range right now.");
  }
});

// Search engine and social sharing details for one product page. `path` is where the page lives.
export function productMetadata(product, path) {
  const description =
    stripTags(product.short_description) ||
    stripTags(product.description).slice(0, 160) ||
    "Bespoke corporate gift from CrownLeaf.";
  const title = `${decodeEntities(product.name)} | CrownLeaf Corporate Gifting`;
  const image = product.images?.[0]?.src;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `${SITE_URL}${path}` },
    openGraph: {
      title,
      description,
      type: "website",
      url: `${SITE_URL}${path}`,
      images: image ? [image] : [],
    },
  };
}
