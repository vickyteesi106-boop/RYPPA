import type { EnquiryInput } from "@/lib/enquiry-schema";

export class EnquiryError extends Error {
  readonly code: "config" | "unavailable";

  constructor(code: "config" | "unavailable", message: string) {
    super(message);
    this.name = "EnquiryError";
    this.code = code;
  }
}

function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character] ?? character,
  );
}

export async function sendEnquiry(input: EnquiryInput) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || "team@ryppa.com";
  const from = process.env.EMAIL_FROM || "RYPPA <onboarding@resend.dev>";

  if (!apiKey) {
    throw new EnquiryError(
      "config",
      "The enquiry service is not configured yet. Please email us directly.",
    );
  }

  const lines = [
    ["Full name", input.fullName],
    ["Work email", input.workEmail],
    ["Organisation", input.organisation],
    ["Organisation type", input.organisationType],
    ["Country", input.country],
    ["Preferred contact", input.preferredContact],
    ["Phone", input.phone || "Not provided"],
  ] as const;

  const text = [
    "New RYPPA Custom enquiry",
    "",
    ...lines.map(([label, value]) => `${label}: ${value}`),
    "",
    "Requirements:",
    input.requirements,
  ].join("\n");

  const html = [
    "<h2>New RYPPA Custom enquiry</h2>",
    "<ul>",
    ...lines.map(
      ([label, value]) =>
        `<li><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value)}</li>`,
    ),
    "</ul>",
    "<p><strong>Requirements:</strong></p>",
    `<p>${escapeHtml(input.requirements).replace(/\n/g, "<br>")}</p>`,
  ].join("");

  let response: Response;

  try {
    response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: input.workEmail,
        subject: `RYPPA Custom enquiry — ${input.organisation}`,
        text,
        html,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });
  } catch (error) {
    console.error(
      "Enquiry delivery failed.",
      error instanceof Error ? error.message : "Unknown delivery error.",
    );
    throw new EnquiryError(
      "unavailable",
      "We could not send your enquiry. Please try again or email us directly.",
    );
  }

  if (!response.ok) {
    console.error(`Enquiry delivery failed with status ${response.status}.`);
    throw new EnquiryError(
      "unavailable",
      "We could not send your enquiry. Please try again or email us directly.",
    );
  }
}
