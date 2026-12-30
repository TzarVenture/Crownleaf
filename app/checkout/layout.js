import { redirect } from "next/navigation";
import { ONLINE_ORDERING } from "@/lib/commerce";

export const metadata = {
  title: "Checkout",
  robots: { index: false, follow: false },
};

export default function CheckoutLayout({ children }) {
  if (!ONLINE_ORDERING) redirect("/products");
  return children;
}
