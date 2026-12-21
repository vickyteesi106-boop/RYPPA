import { createTransport } from "nodemailer";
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
  const smtpUser = process.env.SMTP_USER;
  const smtpPassword = process.env.SMTP_PASSWORD;
  const to = process.env.CONTACT_TO_EMAIL || "team@ryppa.com";
  const from = process.env.EMAIL_FROM || "RYPPA <team@ryppa.com>";
  const host = process.env.SMTP_HOST || "smtp.zoho.com";
  const port = Number(process.env.SMTP_PORT || 465);
  const secure = process.env.SMTP_SECURE !== "false";

  if (!smtpUser || !smtpPassword || !Number.isFinite(port)) {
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

  const transporter = createTransport({
    host,
    port,
    secure,
    auth: { user: smtpUser, pass: smtpPassword },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });

  try {
    await transporter.sendMail({
      from,
      to: [to],
      replyTo: input.workEmail,
      subject: `RYPPA Custom enquiry ΓÇö ${input.organisation}`,
      text,
      html,
    });
  } catch (error) {
    console.error(
      "Enquiry delivery failed.",
      error instanceof Error ? error.message : "Unknown SMTP error.",
    );
    throw new EnquiryError(
      "unavailable",
      "We could not send your enquiry. Please try again or email us directly.",
    );
  }
}
