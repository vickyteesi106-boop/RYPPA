import type { Metadata } from "next";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact the Team — RYPPA Custom",
  description:
    "Tell the RYPPA team what you need. Custom-plan enquiries are reviewed individually and answered directly.",
};

const steps = [
  {
    title: "Send your requirements",
    detail: "Use the form to describe your operation and the capabilities you need.",
  },
  {
    title: "We review your enquiry",
    detail: "A member of the team reads it and may ask a few clarifying questions.",
  },
  {
    title: "We discuss a tailored proposal",
    detail: "Scope and commercial arrangements are agreed directly with you.",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-line" aria-labelledby="contact-title">
        <Container className="py-14 md:py-20">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-ochre" />
            <p className="eyebrow">CONTACT THE TEAM</p>
          </div>
          <h1 id="contact-title" className="section-title mt-6 max-w-3xl">
            Tell us what your operation needs.
          </h1>
          <p className="subtitle mt-5 max-w-2xl text-ink-muted">
            RYPPA Custom is arranged directly with the team. There is no published price
            or checkout — we discuss requirements first and provide a tailored proposal.
          </p>
        </Container>
      </section>

      <section className="section-space" aria-label="Custom plan enquiry">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-20">
            <EnquiryForm />

            <aside className="space-y-10">
              <div>
                <p className="eyebrow">WHAT HAPPENS NEXT</p>
                <ol className="mt-6 border-t border-line">
                  {steps.map((step, index) => (
                    <li key={step.title} className="border-b border-line py-5">
                      <p className="font-mono text-[11px] text-ochre">
                        0{index + 1}
                      </p>
                      <h2 className="mt-2 text-base font-semibold tracking-[-0.02em] text-ink">
                        {step.title}
                      </h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                        {step.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="border border-line bg-forest-soft p-6">
                <p className="eyebrow">DIRECT EMAIL</p>
                <a
                  href={`mailto:${site.email}`}
                  className="link-underline mt-3 inline-block text-lg font-medium tracking-[-0.02em] text-forest"
                >
                  {site.email}
                </a>
                <p className="mt-3 text-sm text-ink-muted">
                  If the form is unavailable, you can reach the team here instead.
                </p>
              </div>

              <p className="text-xs leading-relaxed text-ink-subtle">
                RYPPA Custom may include higher assessment allowances, advanced reports,
                batch workflows, custom reporting and dedicated onboarding. Availability
                is discussed with the team.
              </p>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
