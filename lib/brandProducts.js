import { wcApi } from "@/lib/woocommerce";

const TTL = 5 * 60_000;
let cached = null; // { at, ids }

// Ids of every published brand product (server only). Price filters, price sorting and the budget
// photos leave these out, so a price range never gives away a price that is not shown.
export async function getBrandProductIds() {
  if (cached && Date.now() - cached.at < TTL) return cached.ids;

  const brands = await wcApi.get("products/brands", { per_page: 100 });
  const brandIds = (brands.data || []).filter((b) => b.slug !== "crownleaf" && b.count > 0).map((b) => b.id);

  const ids = [];
  for (let page = 1; brandIds.length > 0; page += 1) {
    const res = await wcApi.get("products", {
      brand: brandIds.join(","),
      status: "publish",
      per_page: 100,
      page,
      _fields: "id",
    });
    ids.push(...(res.data || []).map((p) => p.id));
    if (page >= Number.parseInt(res.headers["x-wp-totalpages"] || "1", 10)) break;
  }

  cached = { at: Date.now(), ids };
  return ids;
}
