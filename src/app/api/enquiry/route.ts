import { enquirySchema } from "@/lib/enquiry-schema";
import { EnquiryError, sendEnquiry } from "@/lib/enquiry";

export const runtime = "nodejs";

function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return json({ error: "The form could not be read. Please try again." }, 400);
  }

  const parsed = enquirySchema.safeParse(body);

  if (!parsed.success) {
    return json(
      {
        error: "Please check the highlighted fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      400,
    );
  }

  try {
    await sendEnquiry(parsed.data);
    return json({ ok: true });
  } catch (error) {
    if (error instanceof EnquiryError) {
      return json(
        { error: error.message, code: error.code },
        error.code === "config" ? 503 : 502,
      );
    }

    console.error("Enquiry route failed.", error);
    return json(
      { error: "We could not send your enquiry. Please try again." },
      500,
    );
  }
}
