import { CtaLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <section className="section-space" aria-labelledby="not-found-title">
      <Container>
        <p className="eyebrow">404</p>
        <h1 id="not-found-title" className="section-title mt-5 max-w-xl">
          That page is not here.
        </h1>
        <p className="mt-4 max-w-lg text-ink-muted">
          The address may have changed. You can return to the homepage or open the
          assessment platform.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <CtaLink href="/">Back to home</CtaLink>
          <CtaLink href="/platform" variant="secondary">Assess produce</CtaLink>
        </div>
      </Container>
    </section>
  );
}
