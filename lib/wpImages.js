import { WP_URL } from "@/lib/site";

// WordPress already makes several sizes of every upload (about 130, 250, 600, 768, 853, 1280, 1707 and
// 2000 pixels wide) and lists them in the public WooCommerce Store API as a "srcset" for each product
// image. The product list calls the site makes (WooCommerce REST v3) only return the full-size file, so
// this helper adds the size list to the images of products the page already has.
//
// After it runs, each product image looks like { id, src, alt, ..., sizes: [{ w: 250, url }, ...] },
// smallest first. components/WpImage.jsx then picks the right size for where the picture is shown.
// If the lookup fails for any reason the products are returned untouched (the full-size file still works).

const CHUNK = 100; // the Store API returns at most 100 products per request
const TIMEOUT_MS = 8000;

// "https://.../a-250x300.jpg 250w, https://.../a.jpg 2000w" -> [{ w: 250, url }, { w: 2000, url }]
function parseSrcset(srcset) {
  if (!srcset) return [];
  return srcset
    .split(/,\s+(?=https?:)/)
    .map((part) => {
      const [url, descriptor] = part.trim().split(/\s+/);
      return { w: Number.parseInt(descriptor, 10), url };
    })
    .filter((entry) => entry.url && Number.isFinite(entry.w))
    .sort((a, b) => a.w - b.w);
}

/**
 * attachImageSizes(products): returns the same products with `sizes` added to every image that has them.
 * One Store API request per 100 products. Never throws.
 */
export async function attachImageSizes(products) {
  const list = (products || []).filter(Boolean);
  const ids = [...new Set(list.map((p) => p.id).filter(Boolean))];
  if (ids.length === 0) return products;

  const byProduct = new Map(); // product id -> [{ src, sizes }]
  try {
    for (let i = 0; i < ids.length; i += CHUNK) {
      const chunk = ids.slice(i, i + CHUNK);
      const url = `${WP_URL}/wp-json/wc/store/v1/products?include=${chunk.join(",")}&per_page=${CHUNK}&_fields=id,images`;
      const response = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS), headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error(`Store API answered ${response.status}`);
      const data = await response.json();
      for (const item of data || []) {
        byProduct.set(
          item.id,
          (item.images || []).map((img) => ({ src: img.src, sizes: parseSrcset(img.srcset) }))
        );
      }
    }
  } catch (err) {
    console.error("Image sizes lookup failed (using full-size images):", err?.message);
    return products;
  }

  for (const product of list) {
    const known = byProduct.get(product.id);
    if (!known || !Array.isArray(product.images)) continue;
    product.images = product.images.map((img, index) => {
      const match = known.find((k) => k.src === img.src) || known[index];
      return match && match.sizes.length > 0 ? { ...img, sizes: match.sizes } : img;
    });
  }
  return products;
}
