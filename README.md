# RYPPA

AI-powered agricultural produce assessment. Next.js App Router, TypeScript, Tailwind CSS v4, Motion and Lucide.

## Setup

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in the values.
3. `npm run dev`

Required server-side variables:

- `GEMINI_API_KEY` — Google Gemini API key. Never use a `NEXT_PUBLIC_` prefix.
- `GEMINI_MODEL` — defaults to `gemini-3.5-flash-lite`.
- `USAGE_SIGNING_SECRET` — long random string used to sign the free-assessment cookie.
- `SMTP_USER` — Zoho mailbox used to send enquiry emails.
- `SMTP_PASSWORD` — Zoho app password for that mailbox. Without SMTP credentials the form returns a clear configuration error; it never reports a fake success.
- `SMTP_HOST` — defaults to `smtp.zoho.com`.
- `SMTP_PORT` — defaults to `465`.
- `SMTP_SECURE` — defaults to `true`; set to `false` only when using STARTTLS on port 587.
- `CONTACT_TO_EMAIL` — enquiry recipient (defaults to `team@ryppa.com`).
- `EMAIL_FROM` — visible sender, normally the same Zoho mailbox.
- `NEXT_PUBLIC_SITE_URL` — used for metadata, sitemap and robots; set this to the deployed Vercel URL.

## Structure

- `src/lib/site.ts`, `content.ts`, `pricing.ts` — brand, copy, navigation and access configuration.
- `src/app/globals.css` — design tokens and shared utilities.
- `src/lib/gemini.ts` — isolated server-side AI integration. Change provider here only.
- `src/lib/usage.ts` — signed HTTP-only cookie for the free allowance.
- `src/lib/enquiry.ts` — enquiry validation and delivery.
- `src/components/` — reusable UI, navigation, sections, platform and form components.

## Free allowance

RYPPA Free allows a configurable number of assessments per browser (`access.free.assessmentLimit`).
The count is stored in an HMAC-signed, HTTP-only cookie and is only incremented after a
successful assessment. It is server-enforced, but clearing cookies or using another
browser resets it. Reliable per-person enforcement would require persistent storage and
an identity mechanism; that has deliberately not been introduced.

## Honesty constraints

The AI is instructed to report only visible characteristics, to mark uncertain findings,
and to return `unassessable` for poor or non-produce images. No sample or fabricated
results are displayed. The site does not publish Custom prices or offer checkout.

## Photography

See `public/images/ATTRIBUTION.md`. All images are licensed Pexels photographs.

## Deploy to Vercel

1. Push this folder to a new GitHub repository.
2. In Vercel, choose **Add New... → Project** and import that repository.
3. Keep the default Next.js build settings.
4. Add the environment variables from `.env.example` under **Project Settings → Environment Variables**.
5. Set `NEXT_PUBLIC_SITE_URL` to the final Vercel domain, for example `https://ryppa.vercel.app`.
6. Deploy, then test `/platform` and submit a real enquiry from `/contact`.

Do not add secrets to the repository. Set them only in Vercel and in local `.env.local`.
