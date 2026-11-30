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
