import {
  allowedImageTypes,
  MAX_CONTEXT_LENGTH,
  MAX_IMAGE_BYTES,
  produceValues,
} from "@/lib/assessment";
import { AssessmentError, assessProduce } from "@/lib/gemini";
import { consumeUsage, getUsage } from "@/lib/usage";

export const runtime = "nodejs";

function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  let form: FormData;

  try {
    form = await request.formData();
  } catch {
    return json(
      { error: "The submission could not be read. Please try again." },
      400,
    );
  }

  const produceValue = String(form.get("produce") ?? "auto");
  const context = String(form.get("context") ?? "").trim();
  const file = form.get("image");

  if (!(produceValues as readonly string[]).includes(produceValue)) {
    return json({ error: "Choose a supported produce category." }, 400);
  }

  if (context.length > MAX_CONTEXT_LENGTH) {
    return json(
      { error: `Additional context must be ${MAX_CONTEXT_LENGTH} characters or fewer.` },
      400,
    );
  }

  if (!(file instanceof File) || file.size === 0) {
    return json({ error: "Choose a photograph to assess." }, 400);
  }

  if (!(allowedImageTypes as readonly string[]).includes(file.type)) {
    return json(
      { error: "Use a JPG, PNG or WebP photograph." },
      415,
    );
  }

  if (file.size > MAX_IMAGE_BYTES) {
    return json({ error: "That photograph is larger than 8 MB." }, 413);
  }

  try {
    const usage = await getUsage();

    if (usage.remaining <= 0) {
      return json(
        {
          code: "limit",
          error:
            "You have reached the free assessment allowance. RYPPA Custom offers higher allowances.",
        },
        403,
      );
    }

    const base64 = Buffer.from(await file.arrayBuffer()).toString("base64");
    const result = await assessProduce({
      base64,
      mimeType: file.type,
      produce: produceValue,
      context,
    });

    const nextUsage = await consumeUsage();

    return json({ result, usage: nextUsage });
  } catch (error) {
    if (error instanceof AssessmentError) {
      const status =
        error.code === "config"
          ? 503
          : error.code === "busy"
            ? 429
            : error.code === "blocked"
              ? 422
              : error.code === "invalid" || error.code === "timeout"
                ? 502
                : 503;

      return json({ code: error.code, error: error.message }, status);
    }

    console.error("Assessment route failed.", error);
    return json(
      { error: "The assessment could not be completed. Please try again." },
      500,
    );
  }
}
