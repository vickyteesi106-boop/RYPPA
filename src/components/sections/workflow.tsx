import Image from "next/image";
import { ArrowUpRight, ImagePlus, ScanLine } from "lucide-react";
import { Reveal } from "@/components/effects/reveal";
import { CtaLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { home } from "@/lib/content";
import { site } from "@/lib/site";

export function Workflow() {
  return (
    <section className="section-space bg-panel text-on-panel" aria-labelledby="workflow-title">
      <Container>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading
              light
              eyebrow={home.workflow.eyebrow}
              title={<span id="workflow-title">{home.workflow.title}</span>}
            />

            <ol className="mt-10 border-t border-on-panel-line">
              {home.workflow.steps.map((step) => (
                <li
                  key={step.number}
                  className="grid gap-3 border-b border-on-panel-line py-6 sm:grid-cols-[56px_1fr] sm:gap-6"
                >
                  <span className="font-mono text-xs text-on-panel-muted">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="text-lg font-medium tracking-[-0.02em]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 max-w-md text-sm leading-relaxed text-on-panel-muted">
                      {step.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-9">
              <CtaLink href={site.paths.platform} variant="dark">
                {home.workflow.cta}
              </CtaLink>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="border border-on-panel-line bg-panel-card p-5 sm:p-7">
              <div className="flex items-center justify-between border-b border-on-panel-line pb-5">
                <div className="flex items-center gap-2">
                  <ScanLine size={17} aria-hidden="true" />
                  <span className="text-sm font-medium">New assessment</span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-on-panel-muted">
                  Interface preview
                </span>
              </div>

              <div className="pt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-on-panel-muted">
                  01 / Produce
                </p>
                <div className="mt-3 flex items-center justify-between border border-on-panel-line px-4 py-3 text-sm">
                  <span>Identify from the photograph</span>
                  <span aria-hidden="true" className="text-on-panel-muted">⌄</span>
                </div>
              </div>

              <div className="pt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-on-panel-muted">
                  02 / Photograph
                </p>
                <div className="mt-3 border border-dashed border-on-panel-line px-5 py-8 text-center">
                  <ImagePlus size={22} aria-hidden="true" className="mx-auto text-on-panel-muted" />
                  <p className="mt-3 text-sm">Choose a clear photograph</p>
                  <p className="mt-1 text-xs text-on-panel-muted">JPG, PNG or WebP · up to 8 MB</p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-on-panel-line pt-6">
                <p className="text-xs text-on-panel-muted">No result is shown until an image is assessed.</p>
                <span className="inline-flex min-h-10 items-center gap-2 border border-on-panel-line px-4 text-sm">
                  Assess <ArrowUpRight size={15} aria-hidden="true" />
                </span>
              </div>

              <figure className="mt-7 border-t border-on-panel-line pt-6">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-image-frame outline outline-1 -outline-offset-1 outline-on-panel-line sm:aspect-[16/8]">
                  <Image
                    src={home.workflow.image}
                    alt={home.workflow.imageAlt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 45vw"
                    className="object-cover object-center"
                  />
                </div>
                <figcaption className="mt-3 text-xs text-on-panel-muted">
                  {home.workflow.imageCaption}
                </figcaption>
              </figure>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
