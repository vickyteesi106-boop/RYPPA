import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { access } from "@/lib/pricing";

export const USAGE_COOKIE = "RYPPA_usage_v1";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 30;

type UsagePayload = { c: number; t: number };

export type UsageState = {
  used: number;
  limit: number;
  remaining: number;
};

function secret() {
  const value = process.env.USAGE_SIGNING_SECRET;

  if (!value || value.length < 16) {
    throw new Error("USAGE_SIGNING_SECRET is missing or too short.");
  }

  return value;
}

function sign(value: string) {
  return createHmac("sha256", secret()).update(value).digest("hex");
}

function encode(payload: UsagePayload) {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${body}.${sign(body)}`;
}

function decode(raw: string | undefined): UsagePayload {
  if (!raw) return { c: 0, t: Date.now() };

  const [body, signature] = raw.split(".");

  if (!body || !signature) return { c: 0, t: Date.now() };

  const expected = sign(body);
  const actualBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);

  if (
    actualBuffer.length !== expectedBuffer.length ||
    !timingSafeEqual(actualBuffer, expectedBuffer)
  ) {
    return { c: 0, t: Date.now() };
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(body, "base64url").toString("utf8"),
    ) as Partial<UsagePayload>;

    if (
      typeof parsed.c !== "number" ||
      !Number.isFinite(parsed.c) ||
      parsed.c < 0
    ) {
      return { c: 0, t: Date.now() };
    }

    return { c: Math.floor(parsed.c), t: parsed.t ?? Date.now() };
  } catch {
    return { c: 0, t: Date.now() };
  }
}

export async function getUsage(): Promise<UsageState> {
  const store = await cookies();
  const { c: used } = decode(store.get(USAGE_COOKIE)?.value);
  const limit = access.free.assessmentLimit;

  return { used, limit, remaining: Math.max(0, limit - used) };
}

export async function consumeUsage(): Promise<UsageState> {
  const store = await cookies();
  const current = decode(store.get(USAGE_COOKIE)?.value);
  const next = { c: current.c + 1, t: Date.now() };
  const limit = access.free.assessmentLimit;

  store.set(USAGE_COOKIE, encode(next), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE_SECONDS,
  });

  return {
    used: next.c,
    limit,
    remaining: Math.max(0, limit - next.c),
  };
}
