import type { Metadata } from "next";

import { LegalPage } from "@/components/shared/legal-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Terms & Conditions",
  description: "The terms that apply to your use of the TryGone website.",
  path: "/terms",
});

/* TODO: Have these terms reviewed (including governing law) before launch. */
export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      path="/terms"
      intro="These terms apply to your use of this website. Services we provide to clients are governed by separate written agreements."
      sections={[
        {
          heading: "Information on this site",
          body: [
            "The content here describes our capabilities in general terms. It is not an offer, a quotation or professional advice for your particular situation.",
            "Solution articles describe how we design and build kinds of systems. They are not accounts of particular client projects, and outside figures are attributed to the sources listed.",
            "Insights articles are general guidance. Check that any advice suits your circumstances before acting on it.",
          ],
        },
        {
          heading: "Contacting us",
          body: ["Sending a message through this site does not create a client relationship or any obligation on either side."],
        },
        {
          heading: "Acceptable use",
          body: [
            "Do not misuse the website, attempt to disrupt it, probe it without written permission, or submit unlawful, deceptive or automated content through its forms.",
          ],
        },
        {
          heading: "Intellectual property",
          body: [
            "The TryGone name, logo and original website content belong to TryGone. Third-party names and technologies mentioned belong to their respective owners, and mentioning them does not imply endorsement or partnership.",
          ],
        },
        {
          heading: "External links",
          body: ["We are not responsible for the content or practices of websites we link to."],
        },
        {
          heading: "Changes",
          body: ["We may update the website and these terms. The version published here is the one that applies."],
        },
      ]}
    />
  );
}
