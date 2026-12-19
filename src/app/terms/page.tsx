import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { legal } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms of service",
  description: "The terms that apply to using the RYPPA platform and assessment results.",
};

export default function TermsPage() {
  return <LegalPage {...legal.terms} />;
}
