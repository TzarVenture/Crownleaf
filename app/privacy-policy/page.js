import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Privacy Policy",
  description: "How CrownLeaf collects, uses and protects your personal information.",
  alternates: { canonical: "/privacy-policy" },
};

export default function Page() {
  return <LegalPage contentKey="privacy" title="Privacy Policy" />;
}
