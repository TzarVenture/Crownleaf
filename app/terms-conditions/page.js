import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Terms & Conditions",
  description: "The terms of service that apply to using the CrownLeaf website and placing orders.",
  alternates: { canonical: "/terms-conditions" },
};

export default function Page() {
  return <LegalPage contentKey="terms" title="Terms & Conditions" />;
}
