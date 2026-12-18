import type { Metadata } from "next";
import { Access } from "@/components/sections/access";
import { ClosingCta } from "@/components/sections/closing-cta";
import { Faq } from "@/components/sections/faq";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Pricing — RYPA Free and RYPA Custom",
  description:
    "RYPA Free offers a limited number of real AI assessments. RYPA Custom is arranged directly with the team, with no published price or checkout.",
};

export default function PricingPage() {
  return (
    <>
      <section className="border-b border-line" aria-labelledby="pricing-title">
        <Container className="py-14 md:py-20">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-ochre" />
            <p className="eyebrow">ACCESS</p>
          </div>
          <h1 id="pricing-title" className="section-title mt-6 max-w-3xl">
            Two ways to use RYPA.
          </h1>
          <p className="subtitle mt-5 max-w-2xl text-ink-muted">
            Try the real assessment experience for free. When your needs go further,
            talk to us about a Custom arrangement built around your operation.
          </p>
        </Container>
      </section>

      <Access
        title="Free to try. Tailored when you need more."
        description="We do not publish invented prices for RYPA Custom, and there is no checkout. The team discusses scope and commercial terms with you directly."
      />
      <Faq />
      <ClosingCta />
    </>
  );
}
