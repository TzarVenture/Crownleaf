import { wcApi } from "@/lib/woocommerce";
import { attachImageSizes } from "@/lib/wpImages";
import { withoutPrice } from "@/lib/brands";

// The home page "Everyday gifts" row: one product from each kind of gift, picked by hand.
// `id` is the WooCommerce product id (the kind of gift is noted after it).
// To swap a product, change its id (the card, price and link all come from the live store).
export const EVERYDAY_GIFTS = [
  { id: 664 }, // diary
  { id: 1711 }, // mug
  { id: 1717 }, // bag
  { id: 1648 }, // tumbler
  { id: 1719 }, // desk
  { id: 2604 }, // gift set
  { id: 319 }, // travel
  { id: 850 }, // eco hamper
];

const LIST_FIELDS = "id,name,slug,price,regular_price,sale_price,on_sale,images,categories,brands,short_description,stock_status,type";

// The picked products in the order above. Out-of-stock or missing ones are left out,
// and a failed request returns an empty list (the section then hides, the page still loads).
export async function getEverydayGifts() {
  try {
    const res = await wcApi.get("products", {
      include: EVERYDAY_GIFTS.map((g) => g.id).join(","),
      status: "publish",
      per_page: EVERYDAY_GIFTS.length,
      _fields: LIST_FIELDS,
    });
    const byId = new Map((res.data || []).map((p) => [p.id, withoutPrice(p)]));
    const items = EVERYDAY_GIFTS.map((g) => ({ product: byId.get(g.id) })).filter(
      (g) => g.product && g.product.stock_status === "instock"
    );
    await attachImageSizes(items.map((g) => g.product));
    return items;
  } catch (err) {
    console.error("Everyday gifts fetch error:", err?.response?.data || err?.message);
    return [];
  }
}
