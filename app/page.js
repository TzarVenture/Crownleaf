import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import EverydayGifts from "@/components/EverydayGifts";
import CustomiseShowcase from "@/components/CustomiseShowcase";
import ProcessSteps from "@/components/ProcessSteps";
import OccasionShowcase from "@/components/OccasionShowcase";
import BudgetBands from "@/components/BudgetBands";
import ClientLogos from "@/components/ClientLogos";
import StatsMarquee from "@/components/StatsMarquee";
import OccasionEnquiryForm from "@/components/OccasionEnquiryForm";
import Footer from "@/components/Footer";
import { getBudgetShowcase } from "@/lib/budgetShowcase";
import { getEverydayGifts } from "@/lib/everydayGifts";

export const revalidate = 60; // Revalidate inventory cache every 60 seconds (ISR)

export default async function HomePage() {
  const [everydayGifts, budgetShowcase] = await Promise.all([getEverydayGifts(), getBudgetShowcase()]);

  return (
    <div className="min-h-screen flex flex-col bg-crown-canvas">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />

        {/* Stats marquee: right under the hero */}
        <StatsMarquee />

        {/* Brands we have worked with: directly under the marquee */}
        <ClientLogos />

        {/* What can I buy: one product from each kind of gift, each linking to its product page */}
        <EverydayGifts items={everydayGifts} />

        {/* Why am I gifting, and what is my budget */}
        <OccasionShowcase />
        <BudgetBands showcase={budgetShowcase} />

        {/* How it works (green), then the logo and quote call (light), then the enquiry form (green): never two green bands together */}
        <ProcessSteps />
        <CustomiseShowcase />

        {/* Bulk / corporate enquiry: target of every "Request Quote" and "Bulk Enquiry" link */}
        <OccasionEnquiryForm />
      </main>

      <Footer />
    </div>
  );
}
