import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { legal } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How RYPA handles photographs, enquiry details and the free-access cookie.",
};

export default function PrivacyPage() {
  return <LegalPage {...legal.privacy} />;
}
