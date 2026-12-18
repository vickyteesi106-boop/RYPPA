import {
  AlertTriangle,
  ClipboardCheck,
  Eye,
  Info,
  Package,
  ShieldCheck,
  Truck,
} from "lucide-react";
import {
  conditionLabels,
  inspectionLabels,
  recommendationLabels,
  strengthLabels,
  type AssessmentResult,
  type RecommendationCategory,
  type Strength,
} from "@/lib/assessment";
import { cn } from "@/lib/utils";

const categoryIcons: Record<RecommendationCategory, typeof Package> = {
  handling: Package,
  storage: Truck,
  sorting: ClipboardCheck,
  inspection: ShieldCheck,
};

function StrengthTag({ strength }: { strength: Strength }) {
  return (
    <span
      className={cn(
        "shrink-0 border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em]",
        strength === "visible"
          ? "border-success-line bg-success-soft text-success"
          : "border-line bg-surface-2 text-ink-muted",
      )}
    >
      {strengthLabels[strength]}
    </span>
  );
}

export function ResultView({ result }: { result: AssessmentResult }) {
  const unassessable = result.status === "unassessable";

  return (
    <section aria-labelledby="result-title" className="border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-6 py-5 md:px-8">
        <div className="flex items-center gap-3">
          <Eye size={18} aria-hidden="true" className="text-forest" />
          <h2 id="result-title" className="text-lg font-semibold tracking-[-0.025em]">
            Assessment result
          </h2>
        </div>
        <span
          className={cn(
            "border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em]",
            unassessable
              ? "border-warning bg-warning-soft text-warning"
              : "border-success-line bg-success-soft text-success",
          )}
        >
          {unassessable ? "Not reliably assessable" : "Live AI assessment"}
        </span>
      </div>

      <div className="px-6 py-8 md:px-8 md:py-10">
        <dl className="grid gap-6 border-b border-line pb-8 sm:grid-cols-2">
          <div>
            <dt className="eyebrow">Produce identified</dt>
            <dd className="mt-2 text-xl font-semibold tracking-[-0.03em] text-ink">
              {result.produce || "Not identified"}
            </dd>
          </div>
          <div>
            <dt className="eyebrow">Visible condition</dt>
            <dd className="mt-2 text-xl font-semibold tracking-[-0.03em] text-ink">
              {conditionLabels[result.condition]}
            </dd>
          </div>
        </dl>

        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink">
          {result.summary}
        </p>

        {unassessable ? (
          <div className="mt-8 flex gap-3 border border-warning-line bg-warning-soft p-5 text-sm text-ink">
            <Info size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-warning" />
            <p>
              No findings are shown because the photograph cannot support a reliable
              assessment. Submit a clearer image of the produce itself.
            </p>
          </div>
        ) : null}

        {result.observations.length > 0 ? (
          <div className="mt-12">
            <h3 className="section-title text-2xl">What is visible</h3>
            <ul className="mt-5 divide-y divide-line border-t border-line">
              {result.observations.map((observation, index) => (
                <li key={`${observation.title}-${index}`} className="py-5">
                  <div className="flex items-start gap-3">
                    <Eye size={16} aria-hidden="true" className="mt-1 shrink-0 text-sage" />
                    <div>
                      <p className="font-medium text-ink">{observation.title}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                        {observation.detail}
                      </p>
                      <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-subtle">
                        {observation.basis === "visible"
                          ? "Directly visible"
                          : "Inferred from the image"}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {result.qualityConcerns.length > 0 ? (
          <div className="mt-12">
            <h3 className="section-title text-2xl">Quality concerns</h3>
            <ul className="mt-5 space-y-4">
              {result.qualityConcerns.map((concern, index) => (
                <li key={`${concern.title}-${index}`} className="border-l-2 border-ochre pl-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="font-medium text-ink">{concern.title}</p>
                    <StrengthTag strength={concern.strength} />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {concern.explanation}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {result.postHarvestRisks.length > 0 ? (
          <div className="mt-12">
            <h3 className="section-title text-2xl">Possible post-harvest risks</h3>
            <ul className="mt-5 grid gap-4 md:grid-cols-2">
              {result.postHarvestRisks.map((risk, index) => (
                <li key={`${risk.title}-${index}`} className="border border-line p-5">
                  <div className="flex items-start gap-3">
                    <AlertTriangle size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-warning" />
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <p className="font-medium text-ink">{risk.title}</p>
                        <StrengthTag strength={risk.strength} />
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                        {risk.explanation}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {result.recommendations.length > 0 ? (
          <div className="mt-12">
            <h3 className="section-title text-2xl">Recommended next steps</h3>
            <ul className="mt-5 grid gap-4 md:grid-cols-2">
              {result.recommendations.map((recommendation, index) => {
                const Icon = categoryIcons[recommendation.category];
                return (
                  <li key={`${recommendation.title}-${index}`} className="border border-line p-5">
                    <div className="flex items-center gap-2.5">
                      <Icon size={16} aria-hidden="true" className="shrink-0 text-forest" />
                      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle">
                        {recommendationLabels[recommendation.category]}
                      </p>
                    </div>
                    <p className="mt-3 font-medium text-ink">{recommendation.title}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                      {recommendation.detail}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}

        <div className="mt-12 grid gap-8 border-t border-line pt-8 md:grid-cols-2">
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
              Professional inspection
            </h3>
            <p className="mt-3 flex items-start gap-2.5 text-sm text-ink">
              <ShieldCheck size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-forest" />
              {inspectionLabels[result.professionalInspection]}
            </p>
          </div>
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
              Limits of this assessment
            </h3>
            {result.limitations.length > 0 ? (
              <ul className="mt-3 space-y-2 text-sm text-ink-muted">
                {result.limitations.map((limitation, index) => (
                  <li key={`${limitation}-${index}`}>— {limitation}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-ink-muted">
                This is a visual assessment from a photograph only.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
