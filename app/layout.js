import { Montserrat } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { EnquiryProvider } from "@/context/EnquiryContext";
import CartDrawer from "@/components/CartDrawer";
import NewYear from "@/components/newyear/NewYear";
import { NEW_YEAR_BOOT, NEW_YEAR_COVER_CSS } from "@/components/newyear/newYearClock";
import { SITE_URL } from "@/lib/site";
import { ONLINE_ORDERING } from "@/lib/commerce";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const DESCRIPTION =
  "Premium corporate gifts, employee hampers, and customized business gifting solutions for every occasion across India";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "CrownLeaf | Premium Corporate Gifting Solutions",
    template: "%s | CrownLeaf",
  },
  description: DESCRIPTION,
  applicationName: "CrownLeaf",
  openGraph: {
    type: "website",
    siteName: "CrownLeaf",
    locale: "en_IN",
    title: "CrownLeaf | Premium Corporate Gifting Solutions",
    description: DESCRIPTION,
    images: [{ url: "/images/banners/home-hero.webp", width: 2000, height: 667, alt: "CrownLeaf corporate gifts" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${montserrat.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col font-sans">
        {/* New Year overlay: covers the page before first paint when the overlay is due */}
        <style dangerouslySetInnerHTML={{ __html: NEW_YEAR_COVER_CSS }} />
        <script dangerouslySetInnerHTML={{ __html: NEW_YEAR_BOOT }} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:bg-crown-green focus:text-white focus:text-xs focus:font-bold focus:uppercase focus:tracking-wider"
        >
          Skip to main content
        </a>
        <CartProvider>
          <EnquiryProvider>
            {children}
            {ONLINE_ORDERING && <CartDrawer />}
            <NewYear />
          </EnquiryProvider>
        </CartProvider>
      </body>
    </html>
  );
}
