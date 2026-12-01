"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { formatINR, SALES_PHONE_DISPLAY, SALES_PHONE_TEL, whatsappLink } from "@/lib/site";
import ProductEnquiryModal from "@/components/ProductEnquiryModal";

const sameOption = (a, b) => String(a || "").trim().toLowerCase() === String(b || "").trim().toLowerCase();

export const DIRECT_CHECKOUT_KEY = "crownleaf_direct_checkout";

/**
 * Add to cart / Buy now / quote request for one product.
 * - Simple products: quantity + add to cart.
 * - Variable products (e.g. colour): the shopper's choice is matched to a WooCommerce variation,
 *   and that variation (price, stock) is what is added to the cart.
 * - Products without an online price (not purchasable): a quote request instead of buy buttons.
 * - mode="enquiry" (Mokobara): colour options plus Request Bulk Pricing (form popup) and Contact to Buy
 *   (WhatsApp / call). No quantity, cart or checkout.
 */
export default function ProductActions({ product, variations = [], mode = "buy" }) {
  const router = useRouter();
  const { addToCart, openCart, isLoading } = useCart();

  const isVariable = product.type === "variable";
  const variationAttributes = (product.attributes || []).filter((attr) => attr.variation);

  const [quantity, setQuantity] = useState(1);
  const [selected, setSelected] = useState(() => {
    const initial = {};
    variationAttributes.forEach((attr) => {
      if (attr.options?.length) initial[attr.name] = attr.options[0];
    });
    return initial;
  });
  const [addedNotice, setAddedNotice] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  // The variation that matches the shopper's current choices
  const selectedVariation = isVariable
    ? variations.find((v) =>
        variationAttributes.every((attr) => {
          const va = (v.attributes || []).find((x) => sameOption(x.name, attr.name));
          // A blank option on a variation means "any value"
          return !va || !va.option || sameOption(va.option, selected[attr.name]);
        })
      ) || null
    : null;

  const unitPrice = Number.parseFloat(isVariable ? selectedVariation?.price : product.price);
  const hasOnlinePrice = isVariable ? variations.length > 0 : Number.isFinite(unitPrice) && unitPrice > 0;
  const isInStock = isVariable
    ? selectedVariation?.stock_status !== "outofstock" && product.stock_status === "instock"
    : product.stock_status === "instock";
  const canBuyOnline = product.purchasable !== false && hasOnlinePrice;
  const optionMissing = isVariable && !selectedVariation;
  const canOrder = canBuyOnline && isInStock && !optionMissing;
  const maxStock = selectedVariation?.stock_quantity || product.stock_quantity || 9999;

  const variationPayload = Object.entries(selected).map(([attribute, value]) => ({ attribute, value }));

  const setClamped = (value) => {
    const n = Number.parseInt(value, 10);
    if (Number.isNaN(n) || n < 1) setQuantity(1);
    else setQuantity(Math.min(n, maxStock));
  };

  const handleAddToCart = async () => {
    if (!canOrder) return;
    const ok = await addToCart(product, quantity, {
      variationId: selectedVariation?.id,
      variation: variationPayload,
    });
    if (ok) {
      setAddedNotice(true);
      setTimeout(() => setAddedNotice(false), 3500);
    }
  };

  const handleBuyNow = () => {
    if (!canOrder) return;
    try {
      sessionStorage.setItem(
        DIRECT_CHECKOUT_KEY,
        JSON.stringify({
          product: {
            id: product.id,
            name: product.name,
            slug: product.slug,
            sku: product.sku,
            image: product.images?.[0]?.src || null,
          },
          quantity,
          variationId: selectedVariation?.id || 0,
          variation: variationPayload,
          unitPrice,
        })
      );
    } catch (err) {
      console.warn("Direct checkout storage notice:", err);
    }
    router.push("/checkout?direct=1");
  };


  const primaryButton =
    "inline-flex items-center justify-center h-12 px-6 text-xs font-bold uppercase tracking-[0.16em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold focus-visible:ring-offset-2 disabled:bg-stone-300 disabled:text-stone-500 disabled:cursor-not-allowed";

  // Options (colour etc.) for variable products, shared by the buy and enquiry layouts
  const optionsBlock =
    isVariable && variationAttributes.length > 0 ? (
    <div className="space-y-5">
      {variationAttributes.map((attr) => (
        <div key={attr.id || attr.name} className="space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="uppercase tracking-[0.14em] font-bold text-crown-green">Select {attr.name}</span>
            <span className="font-semibold text-crown-gold-hover">{selected[attr.name]}</span>
          </div>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={attr.name}>
            {(attr.options || []).map((opt) => {
              const isSelected = sameOption(selected[attr.name], opt);
              return (
                <button
                  key={opt}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setSelected((prev) => ({ ...prev, [attr.name]: opt }))}
                  className={`px-4 py-2.5 text-xs font-semibold border focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold ${
                    isSelected
                      ? "bg-crown-green text-white border-crown-green"
                      : "bg-white text-crown-ink border-crown-line"
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      <p className="text-sm text-crown-ink/80" aria-live="polite">
        {selectedVariation ? (
          <>
            Selected option: <strong className="text-crown-green">{formatINR(selectedVariation.price)}</strong>
            {!isInStock && <span className="ml-2 text-rose-700">Out of stock</span>}
          </>
        ) : (
          <span className="text-rose-700">This combination is not available. Please choose another option.</span>
        )}
      </p>
    </div>
    ) : null;

  // ---- Enquiry mode (Mokobara): no quantity, cart or checkout; enquire or contact instead ------
  if (mode === "enquiry") {
    const colour = variationAttributes.length ? selected[variationAttributes[0].name] : "";
    const optionPrice = selectedVariation ? formatINR(selectedVariation.price) : formatINR(product.price);
    const buyText = `Hi Crownleaf, I would like to buy "${product.name}"${colour ? ` (Colour: ${colour})` : ""}. Quantity: ____ .`;
    return (
      <div className="space-y-6">
        {optionsBlock}

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => setEnquiryOpen(true)}
            disabled={optionMissing}
            className={`${primaryButton} flex-1 cursor-pointer bg-crown-green hover:bg-crown-green-dark text-white`}
          >
            Request Bulk Pricing
          </button>
          <a
            href={whatsappLink(buyText)}
            target="_blank"
            rel="noopener noreferrer"
            className={`${primaryButton} flex-1 border border-crown-green text-crown-green hover:bg-crown-green hover:text-white`}
          >
            Contact to Buy
          </a>
        </div>

        <p className="text-xs text-crown-ink/70">
          Or call{" "}
          <a href={`tel:${SALES_PHONE_TEL}`} className="font-semibold text-crown-green underline underline-offset-2">
            {SALES_PHONE_DISPLAY}
          </a>
        </p>

        {enquiryOpen && (
          <ProductEnquiryModal
            productName={product.name}
            option={colour}
            price={optionPrice}
            onClose={() => setEnquiryOpen(false)}
          />
        )}
      </div>
    );
  }

  // ---- Products that cannot be bought online: request a quote ------------------------------
  if (!canBuyOnline) {
    const quoteText = `Hi Crownleaf, I would like a quote for "${product.name}". Quantity: ____ . Branding required: ____ .`;
    return (
      <div className="border-t border-crown-line pt-6">
        <span className="block text-[11px] font-bold uppercase tracking-[0.24em] text-crown-gold-hover">Available on request</span>
        <p className="mt-2 text-sm text-crown-ink/75 leading-relaxed max-w-md">
          This item is quoted per order, based on quantity and branding. Tell us what you need and we will reply with
          pricing.
        </p>
        <div className="mt-5 flex flex-col sm:flex-row gap-3">
          <a
            href={whatsappLink(quoteText)}
            target="_blank"
            rel="noopener noreferrer"
            className={`${primaryButton} bg-crown-green hover:bg-crown-green-dark text-white`}
          >
            Request Quote on WhatsApp
          </a>
          <Link
            href="/#enquiry"
            className={`${primaryButton} border border-crown-green text-crown-green hover:bg-crown-green hover:text-white`}
          >
            Send an Enquiry
          </Link>
        </div>
        <p className="mt-4 text-xs text-crown-ink/70">
          Or call{" "}
          <a href={`tel:${SALES_PHONE_TEL}`} className="font-semibold text-crown-green underline underline-offset-2">
            {SALES_PHONE_DISPLAY}
          </a>
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Options (colour etc.) for variable products */}
      {optionsBlock}

      {/* Quantity & primary actions */}
      <div>
        <span className="block mb-2.5 text-xs uppercase tracking-[0.14em] font-bold text-crown-green">Quantity</span>

        <div className="space-y-3">
          <div className="flex items-stretch gap-3">
            <div className="inline-flex items-center justify-between border border-crown-line bg-white px-2 h-12 w-32 sm:w-36 shrink-0">
              <button
                type="button"
                onClick={() => setClamped(quantity - 1)}
                disabled={!canOrder || quantity <= 1}
                className="w-8 h-8 flex items-center justify-center text-crown-ink disabled:opacity-30 disabled:cursor-not-allowed font-bold text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold"
                aria-label="Decrease quantity"
              >
                &minus;
              </button>
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                value={quantity}
                onChange={(e) => setClamped(e.target.value)}
                disabled={!canOrder}
                className="w-10 text-center text-sm font-bold text-crown-green bg-transparent border-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold"
                aria-label="Item quantity"
              />
              <button
                type="button"
                onClick={() => setClamped(quantity + 1)}
                disabled={!canOrder || quantity >= maxStock}
                className="w-8 h-8 flex items-center justify-center text-crown-ink disabled:opacity-30 disabled:cursor-not-allowed font-bold text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!canOrder || isLoading}
              className={`${primaryButton} flex-1 bg-crown-green hover:bg-crown-green-dark text-white`}
            >
              {isLoading ? "Adding..." : isInStock ? "Add to Cart" : "Out of Stock"}
            </button>
          </div>

          <button
            type="button"
            onClick={handleBuyNow}
            disabled={!canOrder}
            className={`${primaryButton} w-full bg-crown-gold-hover hover:bg-crown-gold-deep text-white`}
          >
            Buy Now
          </button>
        </div>

        {addedNotice && (
          <div
            role="status"
            className="mt-3 p-3 bg-crown-surface border border-crown-sand text-xs font-semibold text-crown-green flex items-center justify-between"
          >
            <span>
              Added <strong>{quantity} unit{quantity > 1 ? "s" : ""}</strong> of {product.name} to your bag.
            </span>
            <button
              type="button"
              onClick={openCart}
              className="text-[11px] text-crown-green underline font-bold uppercase tracking-[0.14em] ml-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold"
            >
              View Bag
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
