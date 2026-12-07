import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import CategoryShowcase from "@/components/CategoryShowcase";
import BrandFeatureSection from "@/components/BrandFeatureSection";
import CustomiseShowcase from "@/components/CustomiseShowcase";
import PersonalisedGift from "@/components/PersonalisedGift";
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

async function getInventory() {
  try {
    const [corporateRes, drinkwareRes] = await Promise.all([
      wcApi.get("products", {
        category: "24", // Welcome Kit: the featured edit (keeps bulk imports like backpacks out of it)
        status: "publish", // Mandatory rule: Published products only
        stock_status: "instock", // Strictly show in-stock products only
        per_page: 5,
        _fields: LIST_FIELDS,
      }),
      wcApi.get("products", {
        category: "39", // Drinkware collection
        status: "publish",
        stock_status: "instock", // Strictly show in-stock products only
        per_page: 8,
        _fields: LIST_FIELDS,
      }),
    ]);

    const featuredProducts = corporateRes.data || [];
    const drinkwareProducts = drinkwareRes.data || [];
    // WordPress's own image sizes for both lists, in a single request
    await attachImageSizes([...featuredProducts, ...drinkwareProducts]);

    return { featuredProducts, drinkwareProducts, error: null };
  } catch (err) {
    console.error("WooCommerce API fetch error:", err?.response?.data || err?.message);
    return {
      featuredProducts: [],
      drinkwareProducts: [],
      error: "Unable to retrieve real-time inventory from WooCommerce. Please try again shortly.",
    };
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
  const [{ featuredProducts, drinkwareProducts, error }, categoryCounts, budgetShowcase] = await Promise.all([
    getInventory(),
    getCategoryCounts(),
    getBudgetShowcase(),
  ]);

  return (
    <div className="min-h-screen flex flex-col bg-crown-canvas">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />

        {/* Stats marquee: right under the hero */}
        <StatsMarquee />

        {/* Brands we have worked with: directly under the hero */}
        <ClientLogos />

        {/* Shop by category, with live product counts */}
        <CategoryShowcase counts={categoryCounts} />

        {/* Featured edit: one spotlight product plus four more (in stock, published only) */}
        {error ? (
          <section id="inventory" className="py-14 px-4 sm:px-6 lg:px-8 max-w-[1300px] mx-auto w-full">
            <div role="alert" className="p-6 bg-red-50 border border-red-200 text-red-800">
              <h3 className="font-bold text-sm uppercase tracking-wider mb-1">API Notice</h3>
              <p className="text-sm">{error}</p>
            </div>
          </section>
        ) : (
          <BrandFeatureSection products={featuredProducts} />
        )}

        {/* What we do: custom logo branding, then the four-step process, then personalised gifting */}
        <CustomiseShowcase />
        <ProcessSteps />

        {/* Personalised gifting: a name, a photo and your brand on a single gift */}
        <PersonalisedGift />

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
