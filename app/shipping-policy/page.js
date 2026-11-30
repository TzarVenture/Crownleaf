import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Shipping Policy",
  description: "Shipping terms, delivery timelines and contact details for CrownLeaf orders.",
  alternates: { canonical: "/shipping-policy" },
};

export default function Page() {
  return <LegalPage contentKey="shipping" title="Shipping Policy" />;
}
