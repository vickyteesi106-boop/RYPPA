import { Reveal } from "@/components/effects/reveal";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { home } from "@/lib/content";

export function Capabilities() {
  return (
    <section className="section-space bg-surface-2/35" aria-labelledby="capabilities-title">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={home.capabilities.eyebrow}
            title={<span id="capabilities-title">{home.capabilities.title}</span>}
            description={home.capabilities.intro}
          />
        </Reveal>

        <div className="mt-14 border-t border-line">
          {home.capabilities.items.map((item, index) => (
            <Reveal key={item.number} delay={index * 0.06}>
              <article className="grid gap-6 border-b border-line py-10 md:grid-cols-[80px_1.1fr_1fr] md:gap-10 md:py-12">
                <p className="eyebrow pt-1">{item.number}</p>
                <div>
                  <h3 className="text-[1.75rem] font-semibold tracking-[-0.035em] text-ink md:text-[2rem]">
                    {item.title}
                  </h3>
                  <p className="mt-4 max-w-md text-ink-muted">{item.description}</p>
                </div>
                <ul className="space-y-3 self-center md:pl-8 md:border-l md:border-line">
                  {item.points.map((point) => (
                    <li key={point} className="flex items-baseline gap-3 text-sm text-ink-muted">
                      <span aria-hidden="true" className="text-ochre">—</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
