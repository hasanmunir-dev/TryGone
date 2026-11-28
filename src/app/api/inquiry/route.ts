import { deliverInquiry } from "@/lib/server/inquiry-delivery";
import { isRateLimited } from "@/lib/server/rate-limit";
import { inquiryRequestSchema } from "@/schemas/inquiry";

const MAX_BODY_CHARS = 20_000;
const MIN_FILL_MS = 3000;

const fail = (status: number, code: string, error: string) => Response.json({ ok: false, code, error }, { status });

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return fail(415, "invalid", "Unsupported request.");
  }

  const client = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(client)) {
    return fail(429, "rate-limited", "Too many attempts. Please wait a few minutes and try again.");
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_CHARS) return fail(413, "invalid", "That message is too large.");

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return fail(400, "invalid", "Unsupported request.");
  }

  const parsed = inquiryRequestSchema.safeParse(body);
  if (!parsed.success) return fail(400, "invalid", "Some fields need another look.");

  // The honeypot is already guaranteed empty by the schema.
  const { fullName, email, company, phone, service, budget, message, elapsedMs } = parsed.data;
  const inquiry = { fullName, email, company, phone, service, budget, message };
  if (elapsedMs < MIN_FILL_MS) {
    return fail(400, "too-fast", "That was quick. Please review your message and send it again.");
  }

  const result = await deliverInquiry(inquiry);
  if (result === "not-configured") {
    return fail(503, "not-configured", "Online submission isn't available yet.");
  }
  if (result === "failed") {
    return fail(502, "failed", "We couldn't send your message right now.");
  }
  return Response.json({ ok: true });
}
