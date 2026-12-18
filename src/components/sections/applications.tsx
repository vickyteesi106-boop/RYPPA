import { Reveal } from "@/components/effects/reveal";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { home } from "@/lib/content";

const stageLabels = ["Harvest", "Receiving", "Storage", "Onward sale"];

export function Applications() {
  return (
    <section className="section-space border-b border-line" aria-labelledby="applications-title">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={home.applications.eyebrow}
            title={<span id="applications-title">{home.applications.title}</span>}
            description={home.applications.intro}
          />
        </Reveal>

        <div className="mt-14 grid gap-x-14 border-t border-line sm:grid-cols-2">
          {home.applications.items.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.05}>
              <article className="border-b border-line py-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ochre">
                  {stageLabels[index]}
                </p>
                <h3 className="mt-3 text-xl font-semibold tracking-[-0.03em] text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-muted">
                  {item.detail}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
