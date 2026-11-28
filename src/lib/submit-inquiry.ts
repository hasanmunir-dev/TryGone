import type { InquiryRequest } from "@/schemas/inquiry";

export class SubmissionError extends Error {}

/** The browser's only route to the backend. Resolves only on confirmed delivery. */
export async function submitInquiry(payload: InquiryRequest): Promise<void> {
  let response: Response;
  try {
    response = await fetch("/api/inquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new SubmissionError("We couldn't reach the server. Check your connection and try again.");
  }
  const result = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
  if (!response.ok || !result?.ok) {
    throw new SubmissionError(result?.error ?? "Something went wrong. Please try again.");
  }
}
