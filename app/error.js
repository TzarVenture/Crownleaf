"use client";

import { useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Shown when a page fails while rendering, for example when WooCommerce cannot be reached.
export default function Error({ error, reset }) {
  useEffect(() => {
    console.error("Page error:", error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col bg-crown-canvas">
      <Navbar />
      <main id="main-content" className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="max-w-md text-center" role="alert">
          <h1 className="text-3xl font-bold text-crown-green tracking-tight">Something went wrong</h1>
          <p className="mt-3 text-sm text-crown-ink/75 leading-relaxed">
            We could not load this page right now. Please try again in a moment. If it keeps happening, message us on
            WhatsApp and we will help you place your order.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <button
              type="button"
              onClick={() => reset()}
              className="px-6 py-3 rounded-control bg-crown-gold-hover hover:bg-crown-gold-deep text-white text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Try again
            </button>
            <Link
              href="/"
              className="px-6 py-3 rounded-control bg-white border border-crown-green text-crown-green hover:bg-crown-green hover:text-white text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
