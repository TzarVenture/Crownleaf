// Brand helpers that are safe to use anywhere (no server-only imports).

// A product belongs to the Mokobara store when WooCommerce lists it under the Mokobara brand.
// The name check keeps it working if the brand field is ever missing from a response.
export function isMokobara(product) {
  if (!product) return false;
  const byBrand = (product.brands || []).some((b) => b?.slug === "mokobara");
  return byBrand || /mokobara/i.test(product.name || "");
}

// Where a product's page lives: Mokobara backpacks have their own store pages, everything else
// uses the normal product page.
export function productHref(product) {
  const slug = product?.slug;
  if (!slug) return "#";
  return isMokobara(product) ? `/mokobara/${slug}` : `/product/${slug}`;
}

// Products of another company's brand are listed without a price; CrownLeaf's own keep theirs.
export function hidesPrice(product) {
  if (!product) return false;
  return isMokobara(product) || (product.brands || []).some((b) => b?.slug && b.slug !== "crownleaf");
}

// Store fields that carry a price, including the SEO data WordPress attaches to each product
const PRICE_FIELDS = ["price", "regular_price", "sale_price", "price_html", "on_sale", "meta_data", "yoast_head", "yoast_head_json"];

// A copy safe to send to the browser: brand products lose every price field.
export function withoutPrice(product) {
  if (!hidesPrice(product)) return product;
  const safe = { ...product };
  for (const field of PRICE_FIELDS) delete safe[field];
  return safe;
}
