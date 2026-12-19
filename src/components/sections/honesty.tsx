import { ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/effects/reveal";
import { CtaLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { home } from "@/lib/content";
import { site } from "@/lib/site";

export function Honesty() {
  return (
    <section className="section-space" aria-labelledby="honesty-title">
      <Container>
        <Reveal>
          <div className="grid gap-10 border border-line-strong bg-soft-panel px-7 py-12 md:grid-cols-[1fr_1fr] md:gap-16 md:px-12 md:py-16">
            <div>
              <ShieldCheck size={24} aria-hidden="true" className="text-forest" />
              <p className="eyebrow mt-6">{home.honesty.eyebrow}</p>
              <h2 id="honesty-title" className="section-title mt-4">
                {home.honesty.title}
              </h2>
            </div>
            <div>
              <p className="text-ink-muted">{home.honesty.body}</p>
              <ul className="mt-7 border-t border-line/70">
                {home.honesty.items.map((item) => (
                  <li
                    key={item}
                    className="border-b border-line/70 py-3 text-sm text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <CtaLink href={site.paths.howItWorks} variant="secondary">
                  {home.honesty.cta}
                </CtaLink>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
