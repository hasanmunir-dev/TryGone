import { siteConfig } from "@/config/site";
import { budgetOptions, serviceOptions, type InquiryInput } from "@/schemas/inquiry";

/**
 * Backend integration boundary for website inquiries. Server-only.
 *
 * Sends through the Resend HTTP API when these are set:
 *   RESEND_API_KEY     - required
 *   RESEND_FROM_EMAIL  - sender on a domain verified in Resend
 *   CONTACT_TO_EMAIL   - receiving inbox (defaults to the public site email)
 *
 * TODO: When a CRM or inquiry API exists, replace the body of `deliverInquiry`.
 * Keep the return contract: only report "sent" after the provider accepts it.
 */
export type DeliveryResult = "sent" | "not-configured" | "failed";

export async function deliverInquiry(inquiry: InquiryInput): Promise<DeliveryResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) return "not-configured";

  const serviceLabel = serviceOptions.find((o) => o.value === inquiry.service)?.label ?? inquiry.service;
  const budgetLabel = budgetOptions.find((o) => o.value === inquiry.budget)?.label ?? "Not provided";

  // Plain text only, so nothing a visitor types can be interpreted as markup.
  const text = [
    `Name: ${inquiry.fullName}`,
    `Email: ${inquiry.email}`,
    `Company: ${inquiry.company || "Not provided"}`,
    `Phone: ${inquiry.phone || "Not provided"}`,
    `Service: ${serviceLabel}`,
    `Budget: ${budgetLabel}`,
    "",
    inquiry.message,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: process.env.CONTACT_TO_EMAIL || siteConfig.email,
        reply_to: inquiry.email,
        subject: `Website inquiry: ${serviceLabel}`,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      const reason = await response.text().catch(() => "");
      console.error(`[inquiry] provider rejected the message (HTTP ${response.status}): ${reason.slice(0, 300)}`);
      return "failed";
    }
    return "sent";
  } catch (error) {
    console.error("[inquiry] delivery error", error);
    return "failed";
  }
}
