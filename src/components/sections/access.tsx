import { ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "@/components/effects/reveal";
import { CtaLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { access } from "@/lib/pricing";

export function Access({
  title = "Choose how your team uses RYPPA.",
  description = "RYPPA Free provides a limited number of assessments. RYPPA Custom is arranged with the team around your operation and workflow.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="section-space border-t border-line" aria-labelledby="access-title">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="ACCESS"
            title={<span id="access-title">{title}</span>}
            description={description}
          />
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2 lg:gap-8">
          <Reveal>
            <article className="flex h-full flex-col border border-line bg-surface p-8 md:p-10">
              <div className="flex items-center justify-between gap-4">
                <p className="eyebrow">Free</p>
                <span className="font-mono text-xs text-ink-subtle">
                  {access.free.assessmentLimit} assessments
                </span>
              </div>
              <h3 className="mt-7 text-[2rem] font-semibold tracking-[-0.04em] text-ink">
                {access.free.headline}
              </h3>
              <p className="mt-4 max-w-md text-ink-muted">{access.free.description}</p>

              <ul className="mt-9 flex-1 border-t border-line">
                {access.free.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 border-b border-line py-3.5 text-sm text-ink"
                  >
                    <Check size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-forest" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <CtaLink href={access.free.href} showArrow>
                  {access.free.cta}
                </CtaLink>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <article className="flex h-full flex-col bg-panel p-8 text-on-panel md:p-10">
              <div className="flex items-center justify-between gap-4">
                <p className="eyebrow eyebrow-light">Custom</p>
                <ArrowUpRight size={18} aria-hidden="true" className="text-on-panel-muted" />
              </div>
              <h3 className="mt-7 text-[2rem] font-semibold tracking-[-0.04em]">
                {access.custom.headline}
              </h3>
              <p className="mt-4 max-w-md text-on-panel-muted">
                {access.custom.description}
              </p>

              <ul className="mt-9 flex-1 border-t border-on-panel-line">
                {access.custom.capabilities.map((capability) => (
                  <li
                    key={capability}
                    className="flex items-start gap-3 border-b border-on-panel-line py-3.5 text-sm"
                  >
                    <span aria-hidden="true" className="mt-1 text-ochre">—</span>
                    {capability}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <CtaLink href={access.custom.href} variant="dark">
                  {access.custom.cta}
                </CtaLink>
                <p className="text-xs text-on-panel-muted">Scope and commercial terms discussed with the team.</p>
              </div>
            </article>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
