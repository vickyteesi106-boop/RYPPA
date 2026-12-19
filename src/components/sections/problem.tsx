import Image from "next/image";
import { Reveal } from "@/components/effects/reveal";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { home } from "@/lib/content";

export function Problem() {
  return (
    <section className="section-space border-b border-line" aria-labelledby="problem-title">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow={home.problem.eyebrow}
              title={<span id="problem-title">{home.problem.title}</span>}
            />
            <div className="mt-7 max-w-xl space-y-4 text-ink-muted">
              {home.problem.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <figure className="relative aspect-[4/5] w-full overflow-hidden bg-image-frame outline outline-1 -outline-offset-1 outline-image-outline sm:aspect-[5/4] lg:aspect-[4/5]">
              <Image
                src={home.problem.image}
                alt={home.problem.imageAlt}
                fill
                sizes="(max-width: 1023px) 100vw, 45vw"
                className="object-cover object-center"
              />
            </figure>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-8 border-t border-line pt-8 md:grid-cols-3 md:gap-12">
          {home.problem.points.map((point, index) => (
            <Reveal key={point.title} delay={index * 0.06}>
              <div className="flex gap-5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-2 w-2 shrink-0 bg-ochre"
                />
                <div>
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-ink">
                    {point.title}
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-muted">
                    {point.detail}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
