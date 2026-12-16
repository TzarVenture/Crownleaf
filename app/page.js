import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import CategoryShowcase from "@/components/CategoryShowcase";
import CustomiseShowcase from "@/components/CustomiseShowcase";
import ProcessSteps from "@/components/ProcessSteps";
import OccasionShowcase from "@/components/OccasionShowcase";
import BudgetBands from "@/components/BudgetBands";
import SectionHeading from "@/components/SectionHeading";
import ClientLogos from "@/components/ClientLogos";
import StatsMarquee from "@/components/StatsMarquee";
import OccasionEnquiryForm from "@/components/OccasionEnquiryForm";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { wcApi } from "@/lib/woocommerce";
import { getBudgetShowcase } from "@/lib/budgetShowcase";
import { attachImageSizes } from "@/lib/wpImages";

export const revalidate = 60; // Revalidate inventory cache every 60 seconds (ISR)

const LIST_FIELDS = "id,name,slug,price,regular_price,sale_price,on_sale,images,categories,brands,short_description,stock_status,type"; // only what the cards use

async function getDrinkwareProducts() {
  try {
    const drinkwareRes = await wcApi.get("products", {
      category: "39", // Drinkware collection
      status: "publish",
      stock_status: "instock", // Strictly show in-stock products only
      per_page: 8,
      _fields: LIST_FIELDS,
    });

    const drinkwareProducts = drinkwareRes.data || [];
    await attachImageSizes(drinkwareProducts);
    return drinkwareProducts;
  } catch (err) {
    console.error("WooCommerce API fetch error:", err?.response?.data || err?.message);
    return [];
  }
}

// Live product counts per category slug. Failure only hides the counts, never the page.
async function getCategoryCounts() {
  try {
    const res = await wcApi.get("products/categories", { hide_empty: true, per_page: 50 });
    return Object.fromEntries((res.data || []).map((cat) => [cat.slug, cat.count]));
  } catch (err) {
    console.error("WooCommerce categories fetch error:", err?.response?.data || err?.message);
    return {};
  }
}

export default async function HomePage() {
  const [drinkwareProducts, categoryCounts, budgetShowcase] = await Promise.all([
    getDrinkwareProducts(),
    getCategoryCounts(),
    getBudgetShowcase(),
  ]);

  return (
    <div className="min-h-screen flex flex-col bg-crown-canvas">
      <Navbar overHero />
      <main id="main-content" className="flex-1">
        <Hero />

        {/* Stats marquee: right under the hero */}
        <StatsMarquee />

        {/* Brands we have worked with: directly under the hero */}
        <ClientLogos />

        {/* Shop by category, with live product counts */}
        <CategoryShowcase counts={categoryCounts} />

        {/* What we do: custom logo branding and the four-step process */}
        <CustomiseShowcase />
        <ProcessSteps />

        {/* Browse by occasion and by budget */}
        <OccasionShowcase />
        <BudgetBands showcase={budgetShowcase} />

        {/* Executive drinkware and desk essentials */}
        {drinkwareProducts.length > 0 && (
          <section id="drinkware" aria-label="Executive drinkware" className="py-14 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 max-w-[1300px] mx-auto w-full">
            <SectionHeading
              eyebrow="Desk Essentials"
              title="Executive drinkware"
              intro="Flasks, mugs and tumblers that earn a place on the desk."
              href="/products?category=drinkware"
              linkLabel="Shop drinkware"
            />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4 lg:gap-5">
              {drinkwareProducts.map((product, i) => (
                <Reveal key={product.id} index={i % 4} className="h-full">
                  <ProductCard product={product} variant="showcase" aspectRatio="aspect-square" />
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* Bulk / corporate enquiry: target of every "Request Quote" and "Bulk Enquiry" link */}
        <OccasionEnquiryForm />
      </main>

      <Footer />
    </div>
  );
}
