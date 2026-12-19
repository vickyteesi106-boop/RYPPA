"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ImagePlus,
  LoaderCircle,
  RotateCcw,
  ScanLine,
  X,
} from "lucide-react";
import { CtaLink } from "@/components/ui/button";
import { ResultView } from "@/components/platform/result-view";
import {
  allowedImageTypes,
  MAX_CONTEXT_LENGTH,
  MAX_IMAGE_BYTES,
  produceGroups,
  type AssessmentResult,
} from "@/lib/assessment";
import { access } from "@/lib/pricing";
import { site } from "@/lib/site";
import type { UsageState } from "@/lib/usage";
import { cn } from "@/lib/utils";

type Phase = "idle" | "loading" | "success" | "error";

function formatSize(bytes: number) {
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function AssessmentWorkspace({
  initialUsage,
}: {
  initialUsage: UsageState;
}) {
  const [produce, setProduce] = useState("auto");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [context, setContext] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [usage, setUsage] = useState(initialUsage);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const limitReached = usage.remaining <= 0;

  function selectFile(next: File | null) {
    if (!next) return;

    if (!(allowedImageTypes as readonly string[]).includes(next.type)) {
      setError("Use a JPG, PNG or WebP photograph.");
      setFile(null);
      setPreview(null);
      return;
    }

    if (next.size > MAX_IMAGE_BYTES) {
      setError(`That photograph is ${formatSize(next.size)}. The limit is 8 MB.`);
      setFile(null);
      setPreview(null);
      return;
    }

    if (preview) URL.revokeObjectURL(preview);
    setFile(next);
    setPreview(URL.createObjectURL(next));
    setError(null);
    setPhase("idle");
  }

  function clearFile() {
    if (preview) URL.revokeObjectURL(preview);
    setFile(null);
    setPreview(null);
    setPhase("idle");
    setError(null);
    if (inputRef.current) inputRef.current.value = "";
  }

  function resetAssessment() {
    clearFile();
    setContext("");
    setResult(null);
    setProduce("auto");
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!file) {
      setError("Choose a photograph before running the assessment.");
      return;
    }

    const formData = new FormData();
    formData.append("image", file);
    formData.append("produce", produce);
    formData.append("context", context.trim());

    setPhase("loading");
    setError(null);

    try {
      const response = await fetch("/api/assess", {
        method: "POST",
        body: formData,
      });
      const data = (await response.json()) as {
        error?: string;
        result?: AssessmentResult;
        usage?: UsageState;
      };

      if (!response.ok || !data.result) {
        setError(data.error || "The assessment could not be completed. Try again.");
        setPhase("error");
        if (data.usage) setUsage(data.usage);
        return;
      }

      setResult(data.result);
      if (data.usage) setUsage(data.usage);
      setPhase("success");
    } catch {
      setError("We could not reach the assessment service. Check your connection and try again.");
      setPhase("error");
    }
  }

  if (limitReached) {
    return (
      <section aria-labelledby="limit-title" className="border border-line bg-forest-soft p-8 md:p-12">
        <p className="eyebrow">FREE ALLOWANCE REACHED</p>
        <h2 id="limit-title" className="section-title mt-5 max-w-xl">
          You have used the free assessments available here.
        </h2>
        <p className="mt-5 max-w-xl text-ink-muted">
          RYPPA Free includes {access.free.assessmentLimit} real AI assessments per browser.
          More advanced access, including higher allowances and tailored reporting, is
          available through RYPPA Custom.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <CtaLink href={site.paths.contact} showArrow>
            Contact the Team
          </CtaLink>
          <CtaLink href={site.paths.pricing} variant="secondary">
            Compare access options
          </CtaLink>
        </div>
        <p className="mt-6 font-mono text-[11px] leading-relaxed text-ink-subtle">
          This allowance is stored in a signed cookie on this browser. Clearing cookies
          or using another browser resets it.
        </p>
      </section>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-8">
      <section aria-labelledby="form-title" className="border border-line bg-surface">
        <div className="flex items-center justify-between border-b border-line px-6 py-5 md:px-8">
          <div className="flex items-center gap-3">
            <ScanLine size={18} aria-hidden="true" className="text-forest" />
            <h2 id="form-title" className="text-lg font-semibold tracking-[-0.025em]">
              New assessment
            </h2>
          </div>
          <span className="font-mono text-[11px] tabular-nums text-ink-subtle">
            {usage.remaining} of {usage.limit} left
          </span>
        </div>

        <form onSubmit={submit} className="px-6 py-7 md:px-8 md:py-9">
          <div>
            <label htmlFor="produce" className="block text-sm font-medium text-ink">
              01 / Produce category
            </label>
            <p className="mt-1.5 text-sm text-ink-muted">
              Choose a category if you know it, or let RYPPA identify it.
            </p>
            <select
              id="produce"
              name="produce"
              value={produce}
              onChange={(event) => setProduce(event.target.value)}
              className="mt-4 w-full border border-control-line bg-bg-raised px-4 py-3 text-base text-ink focus:border-forest sm:text-sm"
            >
              {produceGroups.map((group) => (
                <optgroup key={group.label} label={group.label}>
                  {group.options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          <div className="mt-8">
            <label htmlFor="image" className="block text-sm font-medium text-ink">
              02 / Photograph
            </label>
            <p className="mt-1.5 text-sm text-ink-muted">
              Use a clear, well-lit image with the produce in focus.
            </p>

            {preview ? (
              <div className="mt-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={preview}
                  alt="Preview of the photograph selected for assessment"
                  className="aspect-[4/3] w-full bg-surface-2 object-cover"
                />
                <div className="mt-3 flex items-center justify-between gap-4">
                  <p className="truncate text-xs text-ink-muted">{file?.name}</p>
                  <button
                    type="button"
                    onClick={clearFile}
                    className="inline-flex items-center gap-1.5 text-xs text-forest hover:underline"
                  >
                    <X size={14} aria-hidden="true" /> Remove
                  </button>
                </div>
              </div>
            ) : (
              <div
                onDragOver={(event) => {
                  event.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(event) => {
                  event.preventDefault();
                  setDragging(false);
                  selectFile(event.dataTransfer.files[0] ?? null);
                }}
                className={cn(
                  "mt-4 border border-dashed px-6 py-12 text-center transition-colors",
                  dragging ? "border-forest bg-forest-soft" : "border-control-line bg-bg-raised",
                )}
              >
                <ImagePlus size={26} aria-hidden="true" className="mx-auto text-forest" />
                <p className="mt-4 text-sm font-medium text-ink">Drop a photograph here</p>
                <p className="mt-1.5 text-xs text-ink-muted">JPG, PNG or WebP · up to 8 MB</p>
                <label
                  htmlFor="image"
                  className="mt-5 inline-flex cursor-pointer border border-line-strong px-4 py-2 text-sm font-medium text-ink hover:border-forest hover:bg-forest-soft"
                >
                  Choose a photograph
                </label>
              </div>
            )}

            <input
              ref={inputRef}
              id="image"
              name="image"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(event) => selectFile(event.target.files?.[0] ?? null)}
              className="sr-only"
              aria-describedby="image-help"
            />
            <p id="image-help" className="sr-only">
              Upload a JPG, PNG or WebP photograph of the produce, up to 8 megabytes.
            </p>
          </div>

          <div className="mt-8">
            <label htmlFor="context" className="block text-sm font-medium text-ink">
              03 / Additional context <span className="font-normal text-ink-subtle">(optional)</span>
            </label>
            <textarea
              id="context"
              name="context"
              value={context}
              maxLength={MAX_CONTEXT_LENGTH}
              onChange={(event) => setContext(event.target.value)}
              rows={3}
              placeholder="For example: harvested yesterday, kept in a covered crate."
              className="mt-4 w-full resize-y border border-control-line bg-bg-raised px-4 py-3 text-base text-ink placeholder:text-ink-subtle focus:border-forest sm:text-sm"
            />
            <p className="mt-2 text-right font-mono text-[11px] tabular-nums text-ink-subtle">
              {context.length}/{MAX_CONTEXT_LENGTH}
            </p>
          </div>

          <div aria-live="polite" className="mt-6 min-h-6">
            {error ? (
              <p className="flex items-start gap-2 text-sm text-danger">
                <AlertCircle size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
                {error}
              </p>
            ) : null}
          </div>

          <button
            type="submit"
            disabled={!file || phase === "loading"}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 border border-forest bg-forest px-5 py-3 text-sm font-medium text-bg transition-colors hover:bg-forest-deep disabled:cursor-not-allowed disabled:border-line disabled:bg-surface-2 disabled:text-ink-subtle"
          >
            {phase === "loading" ? (
              <>
                <LoaderCircle size={17} aria-hidden="true" className="animate-spin" />
                Analysing the photograph…
              </>
            ) : (
              <>
                <ScanLine size={17} aria-hidden="true" />
                Run assessment
              </>
            )}
          </button>

          <p className="mt-4 text-xs leading-relaxed text-ink-subtle">
            Assessment findings are based on visible characteristics only and are not
            laboratory results or inspection certificates.
          </p>
        </form>
      </section>

      <div aria-live="polite" className="min-h-[420px]">
        {phase === "success" && result ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-4 border border-success-line bg-success-soft px-5 py-4 text-sm text-success">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} aria-hidden="true" />
                Assessment complete
              </span>
              <button
                type="button"
                onClick={resetAssessment}
                className="inline-flex items-center gap-1.5 hover:underline"
              >
                <RotateCcw size={14} aria-hidden="true" /> Assess another
              </button>
            </div>
            <ResultView result={result} />
            {usage.remaining === 0 ? (
              <div className="border border-line bg-forest-soft px-6 py-7">
                <p className="font-medium text-ink">
                  That was your last free assessment on this browser.
                </p>
                <p className="mt-2 text-sm text-ink-muted">
                  Contact the team to discuss higher allowances through RYPPA Custom.
                </p>
                <div className="mt-5">
                  <CtaLink href={site.paths.contact} variant="secondary">
                    Contact the Team
                  </CtaLink>
                </div>
              </div>
            ) : null}
          </div>
        ) : phase === "loading" ? (
          <div className="flex min-h-[420px] flex-col items-center justify-center border border-line bg-surface px-8 text-center">
            <LoaderCircle size={30} aria-hidden="true" className="animate-spin text-forest" />
            <p className="mt-6 text-lg font-medium tracking-[-0.02em] text-ink">
              Examining the photograph
            </p>
            <p className="mt-2 max-w-xs text-sm text-ink-muted">
              The AI is comparing visible characteristics with the produce context you
              supplied. This usually takes a few seconds.
            </p>
          </div>
        ) : (
          <div className="flex min-h-[420px] flex-col justify-center border border-line bg-surface px-8 py-12">
            <p className="eyebrow">RESULT</p>
            <h2 className="section-title mt-5 max-w-md">Nothing shown until something is assessed.</h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-muted">
              Add a photograph and run the assessment. The result will appear here with
              its findings, next steps and limitations. We do not display sample results
              as if they were live AI analysis.
            </p>
            <div className="mt-8 border-t border-line pt-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
                What the result will contain
              </p>
              <ul className="mt-3 space-y-2 text-sm text-ink-muted">
                <li>— Produce identified and visible condition</li>
                <li>— Defects, concerns and possible post-harvest risks</li>
                <li>— Crop-specific next steps and explicit limitations</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
