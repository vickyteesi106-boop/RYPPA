import type { Metadata } from "next";
import Image from "next/image";
import { CtaLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { howItWorks } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "See what you provide, what RYPPA's AI analyses and what you receive in a produce assessment.",
};

export default function HowItWorksPage() {
  return (
    <>
      <section className="border-b border-line" aria-labelledby="how-title">
        <Container className="py-14 md:py-20">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-ochre" />
            <p className="eyebrow">{howItWorks.eyebrow}</p>
          </div>
          <h1 id="how-title" className="section-title mt-6 max-w-3xl">
            {howItWorks.title}
          </h1>
          <p className="subtitle mt-5 max-w-2xl text-ink-muted">
            {howItWorks.intro}
          </p>
        </Container>
      </section>

      <section className="section-space" aria-label="Assessment process">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
            <div className="border-t border-line">
              {howItWorks.stages.map((stage, index) => (
                <article
                  key={stage.number}
                  className="grid gap-4 border-b border-line py-9 sm:grid-cols-[64px_1fr] sm:gap-8"
                >
                  <p className="eyebrow pt-1">{stage.number}</p>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ochre">
                      {stage.actor}
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold tracking-[-0.035em] text-ink">
                      {stage.title}
                    </h2>
                    <p className="mt-4 max-w-xl text-ink-muted">{stage.detail}</p>
                    {index === 1 ? (
                      <p className="mt-4 max-w-xl border-l-2 border-ochre pl-4 text-sm text-ink-muted">
                        The AI integration lives on the server. API credentials are never
                        sent to the browser.
                      </p>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>

            <aside>
              <figure className="relative aspect-[4/5] w-full overflow-hidden bg-forest-soft">
                <Image
                  src={howItWorks.image}
                  alt={howItWorks.imageAlt}
                  fill
                  loading="eager"
                  sizes="(max-width: 1023px) 100vw, 35vw"
                  className="object-cover"
                />
              </figure>
              <div className="mt-8 border border-line bg-surface p-6">
                <h2 className="text-lg font-semibold tracking-[-0.025em] text-ink">
                  {howItWorks.limitsTitle}
                </h2>
                <ul className="mt-4 space-y-3">
                  {howItWorks.limits.map((limit) => (
                    <li key={limit} className="flex gap-3 text-sm text-ink-muted">
                      <span aria-hidden="true" className="text-ochre">—</span>
                      {limit}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>

          <div className="mt-16 border-t border-line pt-8">
            <CtaLink href={site.paths.platform} showArrow>
              {howItWorks.cta}
            </CtaLink>
          </div>
        </Container>
      </section>
    </>
  );
}
