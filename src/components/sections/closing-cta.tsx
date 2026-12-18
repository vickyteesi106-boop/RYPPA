import { CtaLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { home } from "@/lib/content";
import { site } from "@/lib/site";

export function ClosingCta() {
  return (
    <section className="border-y border-line bg-panel text-on-panel" aria-labelledby="closing-title">
      <Container className="py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.6fr] lg:items-end lg:gap-16">
          <div>
            <p className="eyebrow eyebrow-light">{home.closing.eyebrow}</p>
            <h2 id="closing-title" className="mt-6 max-w-3xl text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
              {home.closing.title}
            </h2>
          </div>
          <div>
            <p className="max-w-sm text-on-panel-muted">{home.closing.description}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <CtaLink href={site.paths.platform} showArrow>
                {home.closing.primaryCta}
              </CtaLink>
              <CtaLink href={site.paths.contact} variant="dark">
                {home.closing.secondaryCta}
              </CtaLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
