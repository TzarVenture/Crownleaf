import { wcApi } from "@/lib/woocommerce";
import { productHref } from "@/lib/brands";
import { decodeEntities } from "@/lib/catalog";
import { BUDGET_BANDS } from "@/lib/budgets";
import { attachImageSizes } from "@/lib/wpImages";
import { getBrandProductIds } from "@/lib/brandProducts";

const PER_BAND = 6; // photos shown for a band
const POOL = 30; // products asked for, so there is room to pick a varied six

// Takes one product from each category in turn, so the six photos are not near-identical items
function pickVaried(products, count) {
  const groups = new Map();
  for (const product of products) {
    if (!product.images?.[0]?.src) continue;
    const key = product.categories?.[0]?.id ?? "none";
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(product);
  }
  const queues = [...groups.values()];
  const picked = [];
  while (picked.length < count && queues.some((queue) => queue.length > 0)) {
    for (const queue of queues) {
      if (queue.length > 0 && picked.length < count) picked.push(queue.shift());
    }
  }
  // The large tile leads with the most valuable gift of the six (the strongest photo to open on)
  const lead = picked.reduce((best, item, i) => (Number(item.price) > Number(picked[best].price) ? i : best), 0);
  if (lead > 0) picked.unshift(picked.splice(lead, 1)[0]);
  return picked;
}

/**
 * The photos for the home page "Shop by budget" section: for each price band (same order as
 * BUDGET_BANDS) up to six in-stock, published products with a photo, newest first and varied by
 * category. A band whose request fails comes back empty, so the page never breaks.
 */
export async function getBudgetShowcase() {
  // One band after another (not all at once): the WordPress host answers about four requests a second
  const bands = [];
  for (const band of BUDGET_BANDS) {
    bands.push(await (async () => {
      try {
        const params = {
          status: "publish", // Strictly published products only
          stock_status: "instock",
          per_page: POOL,
          orderby: "date",
          order: "desc",
          _fields: "id,name,slug,price,images,categories,brands",
        };
        if (band.range.min != null) params.min_price = String(band.range.min);
        if (band.range.max != null) params.max_price = String(band.range.max);
        // Brand products show no price, so they do not appear under a price band
        const brandIds = await getBrandProductIds();
        if (brandIds.length) params.exclude = brandIds.join(",");
        const response = await wcApi.get("products", params);
        const picked = pickVaried(response.data || [], PER_BAND);
        await attachImageSizes(picked); // WordPress's own image sizes (one small request)
        return picked.map((product) => ({
          id: product.id,
          name: decodeEntities(product.name),
          href: productHref(product),
          image: { src: product.images[0].src, sizes: product.images[0].sizes }, // so the photo can use the right size
        }));
      } catch (err) {
        console.error("Budget showcase fetch failed:", err?.message);
        return [];
      }
    })());
  }
  return bands;
}
