import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const revalidate = 60; // refreshed every 60 seconds, like the other catalogue pages

// Frame shared by every Mokobara page: header, main area, footer.
// The hero and category row sit one level down, in the (store) group, so product pages don't show them.
export default function MokobaraLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main id="main-content" className="flex-1 w-full">
        {children}
      </main>
      <Footer />
    </div>
  );
}
