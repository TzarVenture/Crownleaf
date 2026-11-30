import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Refund and Returns Policy",
  description: "CrownLeaf return, refund and cancellation terms for corporate gift orders.",
  alternates: { canonical: "/refund-and-returns-policy" },
};

export default function Page() {
  return <LegalPage contentKey="refund" title="Refund and Returns Policy" />;
}
