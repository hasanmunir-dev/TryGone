import type { Metadata } from "next";

import { LegalPage } from "@/components/shared/legal-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "What information the TryGone website collects and how it is used.",
  path: "/privacy",
});

/*
 * TODO: Have this reviewed by whoever is responsible for legal matters before
 * launch, and update it if analytics, cookies, a CRM or new processors are added.
 */
export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy"
      intro="This page explains what this website collects when you use it and what we do with that information."
      sections={[
        {
          heading: "What you send us",
          body: [
            "When you submit the contact form we receive your name, work email, the service you selected and your message, plus your company name, phone number and budget range if you choose to provide them.",
            "If you email us directly, we receive whatever you include in that email.",
          ],
        },
        {
          heading: "How we use it",
          body: [
            "We use these details to respond to your inquiry and to continue the conversation you started. We do not sell them.",
          ],
        },
        {
          heading: "Who processes it",
          body: [
            "Form submissions are delivered to our inbox by an email delivery provider. The website's hosting provider processes technical request data, such as IP addresses, to serve pages and protect the site from abuse.",
            "The contact form uses your IP address briefly to limit repeated submissions.",
          ],
        },
        {
          heading: "Cookies and tracking",
          body: ["This website does not set advertising or analytics cookies."],
        },
        {
          heading: "Other websites",
          body: [
            "Links to our talent platform, LinkedIn and GitHub take you to services with their own privacy practices.",
          ],
        },
        {
          heading: "Your choices",
          body: ["You can ask us what information we hold about you, or ask us to correct or delete it, by emailing us."],
        },
      ]}
    />
  );
}
