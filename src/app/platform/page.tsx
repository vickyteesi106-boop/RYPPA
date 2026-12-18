import type { Metadata } from "next";
import { AssessmentWorkspace } from "@/components/platform/assessment-workspace";
import { Container } from "@/components/ui/container";
import { getUsage } from "@/lib/usage";

export const metadata: Metadata = {
  title: "Platform — assess a produce photograph",
  description:
    "Submit a photograph of agricultural produce and receive a live AI assessment of its visible condition, with practical next steps.",
};

export default async function PlatformPage() {
  const usage = await getUsage();

  return (
    <>
      <section className="border-b border-line" aria-labelledby="platform-title">
        <Container className="py-14 md:py-20">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-ochre" />
            <p className="eyebrow">PLATFORM</p>
          </div>
          <h1 id="platform-title" className="section-title mt-6 max-w-3xl">
            Assess a produce photograph.
          </h1>
          <p className="subtitle mt-5 max-w-2xl text-ink-muted">
            Choose a category, add a clear photograph and get a structured assessment of
            what is visible — with the limits stated openly.
          </p>
        </Container>
      </section>

      <section className="section-space" aria-label="Assessment workspace">
        <Container>
          <AssessmentWorkspace initialUsage={usage} />
        </Container>
      </section>
    </>
  );
}
