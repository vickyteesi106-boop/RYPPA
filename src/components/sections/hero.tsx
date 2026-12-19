"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { CtaLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { home } from "@/lib/content";
import { site } from "@/lib/site";

export function Hero() {
  const reduceMotion = useReducedMotion();
  const item = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 } as const,
          animate: { opacity: 1, y: 0 } as const,
          transition: {
            duration: 0.6,
            delay,
            ease: "easeOut" as const,
          },
        };

  return (
    <section className="relative overflow-hidden border-b border-line bg-bg-raised" aria-labelledby="hero-title">
      <Container className="relative">
        <div className="grid gap-12 py-14 md:py-20 lg:min-h-[700px] lg:grid-cols-[0.95fr_1.05fr] lg:items-end lg:gap-16 lg:py-20">
          <div className="max-w-2xl">
            <motion.div {...item(0.05)} className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-ochre" />
              <p className="eyebrow">{home.hero.eyebrow}</p>
            </motion.div>

            <motion.h1
              {...item(0.13)}
              id="hero-title"
              className="display-title mt-7 text-ink"
            >
              {home.hero.title}
            </motion.h1>

            <motion.p
              {...item(0.21)}
              className="subtitle mt-7 max-w-xl text-ink-muted"
            >
              {home.hero.description}
            </motion.p>

            <motion.div {...item(0.29)} className="mt-9 flex flex-wrap gap-3">
              <CtaLink
                href={site.paths.platform}
                showArrow
                className="min-h-12 px-6"
              >
                {home.hero.primaryCta}
              </CtaLink>
              <CtaLink
                href={site.paths.howItWorks}
                variant="secondary"
                className="min-h-12 px-6"
              >
                {home.hero.secondaryCta}
              </CtaLink>
            </motion.div>

            <motion.p
              {...item(0.37)}
              className="mt-7 font-mono text-xs tracking-[0.04em] text-ink-subtle"
            >
              {home.hero.note}
            </motion.p>

            <motion.div
              {...item(0.43)}
              className="mt-10 grid gap-4 border-t border-line pt-6 sm:grid-cols-3"
            >
              {[
                { label: "Input", value: "A produce photograph" },
                { label: "Output", value: "Visible-condition assessment" },
                { label: "Standard", value: "Clear limits, no false certainty" },
              ].map((item) => (
                <div key={item.label}>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle">
                    {item.label}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink">{item.value}</p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.figure
            {...item(0.25)}
            className="relative lg:self-stretch"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-image-frame outline outline-1 -outline-offset-1 outline-image-outline sm:aspect-[5/4] lg:aspect-auto lg:min-h-[620px]">
              <Image
                src={home.hero.image}
                alt={home.hero.imageAlt}
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 1023px) 100vw, 45vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-image-caption px-5 py-5 sm:px-6">
                <figcaption className="max-w-[18rem] text-sm leading-relaxed text-on-image">
                  {home.hero.imageCaption}
                </figcaption>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-on-image-muted">
                  Field photograph
                </span>
              </div>
            </div>
          </motion.figure>
        </div>
      </Container>
    </section>
  );
}
