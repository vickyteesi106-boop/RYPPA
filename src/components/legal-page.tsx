import { Container } from "@/components/ui/container";

type LegalSection = {
  heading: string;
  body: readonly string[];
  bulletIntro?: string;
  bullets?: readonly string[];
};

export function LegalPage({
  eyebrow,
  title,
  updated,
  sections,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  sections: readonly LegalSection[];
}) {
  return (
    <section className="section-space" aria-labelledby="legal-title">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h1 id="legal-title" className="section-title mt-5">
              {title}
            </h1>
            <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-subtle">
              {updated}
            </p>
          </div>
          <div className="prose-site border-t border-line pt-8">
            {sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.bulletIntro ? <p>{section.bulletIntro}</p> : null}
                {section.bullets ? (
                  <ul>
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
