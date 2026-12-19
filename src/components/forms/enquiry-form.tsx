"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, LoaderCircle } from "lucide-react";
import { ActionButton } from "@/components/ui/button";
import {
  contactMethods,
  organisationTypes,
  type EnquiryInput,
} from "@/lib/enquiry-schema";
import { site } from "@/lib/site";

type FieldErrors = Partial<Record<keyof EnquiryInput, string[]>>;

const fieldClass =
  "mt-3 w-full border border-control-line bg-bg-raised px-4 py-3 text-base text-ink placeholder:text-ink-subtle focus:border-forest sm:text-sm";

function FieldError({ messages }: { messages?: string[] }) {
  if (!messages?.length) return null;
  return (
    <p className="mt-2 flex items-start gap-1.5 text-xs text-danger" role="alert">
      <AlertCircle size={13} aria-hidden="true" className="mt-0.5 shrink-0" />
      {messages[0]}
    </p>
  );
}

export function EnquiryForm() {
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [preferredContact, setPreferredContact] = useState<
    (typeof contactMethods)[number]
  >("email");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setSubmitting(true);
    setError(null);
    setFieldErrors({});

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: data.get("fullName"),
          workEmail: data.get("workEmail"),
          organisation: data.get("organisation"),
          organisationType: data.get("organisationType"),
          country: data.get("country"),
          requirements: data.get("requirements"),
          preferredContact: data.get("preferredContact"),
          phone: data.get("phone"),
        }),
      });
      const payload = (await response.json()) as {
        error?: string;
        fieldErrors?: FieldErrors;
      };

      if (!response.ok) {
        setError(payload.error || "We could not send your enquiry. Please try again.");
        if (payload.fieldErrors) setFieldErrors(payload.fieldErrors);
        return;
      }

      setSent(true);
      form.reset();
    } catch {
      setError("We could not reach the enquiry service. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (sent) {
    return (
      <section aria-labelledby="enquiry-sent" className="border border-success-line bg-success-soft p-8 md:p-10">
        <CheckCircle2 size={28} aria-hidden="true" className="text-success" />
        <h2 id="enquiry-sent" className="mt-6 text-2xl font-semibold tracking-[-0.035em] text-ink">
          Your enquiry has been sent.
        </h2>
        <p className="mt-4 max-w-lg text-ink-muted">
          The RYPPA team will review what you have described and get back to you using the
          contact method you chose. Requirements and commercial terms are discussed
          directly — there is no automated quote.
        </p>
        <p className="mt-6 text-sm text-ink">
          Prefer to write to us now?{" "}
          <a href={`mailto:${site.email}`} className="link-underline text-forest">
            {site.email}
          </a>
        </p>
      </section>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="border border-line bg-surface px-6 py-8 md:px-9 md:py-10">
      <div aria-live="polite">
        {error ? (
          <div className="mb-8 flex items-start gap-3 border border-danger-line bg-danger-soft p-4 text-sm text-danger" role="alert">
            <AlertCircle size={17} aria-hidden="true" className="mt-0.5 shrink-0" />
            <div>
              <p>{error}</p>
              <p className="mt-1.5 text-xs">
                You can also email{" "}
                <a href={`mailto:${site.email}`} className="underline">
                  {site.email}
                </a>
                .
              </p>
            </div>
          </div>
        ) : null}
      </div>

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="text-sm font-medium text-ink">
            Full name <span className="text-danger">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            minLength={2}
            maxLength={120}
            className={fieldClass}
            placeholder="Your name"
            aria-invalid={Boolean(fieldErrors.fullName)}
          />
          <FieldError messages={fieldErrors.fullName} />
        </div>

        <div>
          <label htmlFor="workEmail" className="text-sm font-medium text-ink">
            Work email <span className="text-danger">*</span>
          </label>
          <input
            id="workEmail"
            name="workEmail"
            type="email"
            autoComplete="email"
            required
            className={fieldClass}
            placeholder="you@organisation.com"
            aria-invalid={Boolean(fieldErrors.workEmail)}
          />
          <FieldError messages={fieldErrors.workEmail} />
        </div>

        <div>
          <label htmlFor="organisation" className="text-sm font-medium text-ink">
            Organisation name <span className="text-danger">*</span>
          </label>
          <input
            id="organisation"
            name="organisation"
            type="text"
            autoComplete="organization"
            required
            minLength={2}
            maxLength={160}
            className={fieldClass}
            placeholder="Organisation or farm name"
            aria-invalid={Boolean(fieldErrors.organisation)}
          />
          <FieldError messages={fieldErrors.organisation} />
        </div>

        <div>
          <label htmlFor="organisationType" className="text-sm font-medium text-ink">
            Organisation type <span className="text-danger">*</span>
          </label>
          <select
            id="organisationType"
            name="organisationType"
            required
            defaultValue=""
            className={fieldClass}
            aria-invalid={Boolean(fieldErrors.organisationType)}
          >
            <option value="" disabled>Select a category</option>
            {organisationTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
          <FieldError messages={fieldErrors.organisationType} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="country" className="text-sm font-medium text-ink">
            Country <span className="text-danger">*</span>
          </label>
          <input
            id="country"
            name="country"
            type="text"
            autoComplete="country-name"
            required
            minLength={2}
            maxLength={100}
            className={fieldClass}
            placeholder="Country of operation"
            aria-invalid={Boolean(fieldErrors.country)}
          />
          <FieldError messages={fieldErrors.country} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="requirements" className="text-sm font-medium text-ink">
            What do you need? <span className="text-danger">*</span>
          </label>
          <p className="mt-1.5 text-xs text-ink-muted">
            Tell us about the produce you handle, the volumes and the capabilities you are looking for.
          </p>
          <textarea
            id="requirements"
            name="requirements"
            required
            minLength={20}
            maxLength={2000}
            rows={5}
            className={fieldClass}
            placeholder="For example: we receive tomato and pepper deliveries and want a consistent written condition check for each batch…"
            aria-invalid={Boolean(fieldErrors.requirements)}
          />
          <FieldError messages={fieldErrors.requirements} />
        </div>

        <fieldset className="sm:col-span-2">
          <legend className="text-sm font-medium text-ink">
            Preferred contact method <span className="text-danger">*</span>
          </legend>
          <div className="mt-3 flex flex-wrap gap-5">
            {contactMethods.map((method) => (
              <label key={method} className="flex items-center gap-2 text-sm text-ink">
                <input
                  type="radio"
                  name="preferredContact"
                  value={method}
                  checked={preferredContact === method}
                  onChange={() => setPreferredContact(method)}
                  className="h-4 w-4 accent-[var(--forest)]"
                />
                {method === "email" ? "Email" : "Phone"}
              </label>
            ))}
          </div>
          <FieldError messages={fieldErrors.preferredContact} />
        </fieldset>

        <div className="sm:col-span-2">
          <label htmlFor="phone" className="text-sm font-medium text-ink">
            Phone number {preferredContact === "phone" ? <span className="text-danger">*</span> : <span className="font-normal text-ink-subtle">(optional)</span>}
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            maxLength={40}
            className={fieldClass}
            placeholder="Include country code if you would like a call"
            aria-invalid={Boolean(fieldErrors.phone)}
          />
          <FieldError messages={fieldErrors.phone} />
        </div>
      </div>

      <div className="mt-9 flex flex-wrap items-center gap-5 border-t border-line pt-7">
        <ActionButton type="submit" disabled={submitting}>
          {submitting ? (
            <>
              <LoaderCircle size={16} aria-hidden="true" className="animate-spin" />
              Sending enquiry
            </>
          ) : (
            "Send enquiry"
          )}
        </ActionButton>
        <p className="max-w-xs text-xs leading-relaxed text-ink-subtle">
          We use these details only to respond to your enquiry. No price is quoted automatically.
        </p>
      </div>
    </form>
  );
}
