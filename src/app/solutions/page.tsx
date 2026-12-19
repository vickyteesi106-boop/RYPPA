import type { Metadata } from "next";
import Image from "next/image";
import { ClosingCta } from "@/components/sections/closing-cta";
import { CtaLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { solutions } from "@/lib/content";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "How farmers, merchants, processors, exporters and aggregators can use RYPPA's produce assessments.",
};

export default function SolutionsPage() {
  return (
    <>
      <section className="border-b border-line" aria-labelledby="solutions-title">
        <Container className="py-14 md:py-20">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-ochre" />
            <p className="eyebrow">{solutions.eyebrow}</p>
          </div>
          <h1 id="solutions-title" className="section-title mt-6 max-w-3xl">
            {solutions.title}
          </h1>
          <p className="subtitle mt-5 max-w-2xl text-ink-muted">{solutions.intro}</p>
        </Container>
      </section>

      <section className="section-space" aria-label="Customer groups">
        <Container>
          <div className="border-t border-line">
            {solutions.groups.map((group, index) => (
              <article
                key={group.title}
                className="grid gap-8 border-b border-line py-10 lg:grid-cols-[80px_1fr_0.9fr] lg:gap-12 lg:py-14"
              >
                <p className="eyebrow pt-1">0{index + 1}</p>
                <div>
                  <h2 className="text-[1.75rem] font-semibold tracking-[-0.035em] text-ink md:text-[2rem]">
                    {group.title}
                  </h2>
                  <p className="mt-4 font-medium text-ink">{group.need}</p>
                  <p className="mt-3 max-w-xl text-ink-muted">{group.detail}</p>
                  <div className="mt-7">
                    <CtaLink href={group.href} variant="secondary">
                      {group.cta}
                    </CtaLink>
                  </div>
                </div>
                <figure className="relative aspect-[16/10] w-full overflow-hidden bg-forest-soft lg:aspect-[4/3]">
                  <Image
                    src={group.image}
                    alt={group.imageAlt}
                    fill
                    loading={index === 0 ? "eager" : undefined}
                    fetchPriority={index === 0 ? "high" : undefined}
                    sizes="(max-width: 1023px) 100vw, 35vw"
                    className="object-cover"
                  />
                </figure>
              </article>
            ))}
          </div>

          <p className="mt-10 max-w-2xl border-l-2 border-ochre pl-5 text-sm leading-relaxed text-ink-muted">
            {solutions.note}
          </p>
        </Container>
      </section>

      <ClosingCta />
    </>
  );
}
