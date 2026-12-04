import Image from "next/image";

/**
 * pickWpImage(image, display): the address of the WordPress size that suits a picture shown about
 * `display` pixels wide. `image` is a product image with a `sizes` list (added by lib/wpImages.js) or
 * just an address. It takes the smallest size that is at least 1.5 times the display width (sharp on
 * high-density screens), the largest one when none is big enough, and the original file when the
 * image has no size list.
 */
export function pickWpImage(image, display = 400) {
  if (!image) return null;
  if (typeof image === "string") return image;
  const sizes = image.sizes;
  if (!Array.isArray(sizes) || sizes.length === 0) return image.src || null;
  const wanted = display * 1.5;
  const hit = sizes.find((entry) => entry.w >= wanted) || sizes[sizes.length - 1];
  return hit.url;
}

/**
 * WpImage: next/image for WordPress pictures. Pass `image` (and `display`, the on-screen width in
 * pixels) instead of `src`; everything else (alt, fill, className, priority, sizes) is as for next/image.
 * Images are served directly (no Vercel optimiser), so choosing a sensible size here is what keeps
 * pages light.
 */
export default function WpImage({ image, display = 400, alt, ...props }) {
  const src = pickWpImage(image, display);
  if (!src) return null;
  return <Image src={src} alt={alt} unoptimized {...props} />;
}
