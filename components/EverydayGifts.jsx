import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

/**
 * EverydayGifts ("Gifts people actually use")
 *
 * One product from each kind of gift (diary, mug, bag, tumbler, desk, gift set, travel, eco hamper), each card linking
 * to its own product page. `items` comes from getEverydayGifts() in lib/everydayGifts.js. Phones swipe sideways;
 * from 768px the eight cards sit in a grid of four. Renders nothing when there are no products.
 */
export default function EverydayGifts({ items = [] }) {
  if (!items.length) return null;
  return (
    <section aria-label="Everyday corporate gifts" className="pt-14 pb-6 sm:pt-16 sm:pb-8 lg:pt-20 lg:pb-8 bg-crown-canvas">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Everyday corporate gifts"
          title="Gifts people actually use"
          intro="Pick a product. Every one can carry your logo."
          href="/products"
          linkLabel="All products"
        />
        <ul className="-mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 md:mx-0 md:grid md:grid-cols-4 md:gap-4 md:overflow-visible md:px-0 md:pb-0 lg:gap-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map(({ product }, i) => (
            <li key={product.id} className="w-[58%] shrink-0 snap-start sm:w-[38%] md:w-auto">
              <Reveal index={i % 4} className="h-full">
                <ProductCard product={product} variant="showcase" aspectRatio="aspect-square" />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
