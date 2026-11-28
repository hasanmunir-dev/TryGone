import type { Metadata } from "next";

import { InquiryForm } from "@/components/forms/inquiry-form";
import { ContactDetails, ConversationSteps } from "@/components/home/lets-talk";
import { JsonLd } from "@/components/shared/json-ld";
import { PageHero } from "@/components/shared/page-hero";
import { ButtonLink } from "@/components/ui/button-link";
import { pageKeywords } from "@/config/seo";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { contactPageJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Tell TryGone about your project: software, AI, cybersecurity, cloud, DevOps, networking, IoT or quality assurance.",
  path: "/contact",
  keywords: pageKeywords.contact,
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactPageJsonLd()} />
      <PageHero
        trail={[{ name: "Contact", path: "/contact" }]}
        title="Let's Talk."
        intro="Have a challenge to solve, an idea to explore, or a product to build? Let's start a conversation."
      />

      <section aria-labelledby="form-title" className="bg-offwhite py-16 md:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="self-start rounded-xl border border-line bg-paper p-6 sm:p-9 lg:col-span-8 lg:p-12">
            <h2 id="form-title" className="text-title">
              Tell us about your project
            </h2>
            <div className="mt-8">
              <InquiryForm />
            </div>
          </div>
          <aside className="lg:col-span-4">
            <div className="on-dark rounded-xl bg-forest-deep p-7 text-white md:p-9 [&_dl]:grid-cols-1 [&_dl]:border-t-0 [&_dl]:pt-0">
              <h2 className="mb-7 text-title">Reach us directly</h2>
              <ContactDetails />
              <p className="mt-6 text-sm text-white/60">{siteConfig.location}</p>
            </div>
            <div className="mt-6 rounded-xl border border-white/10 bg-night p-7 text-white md:p-9">
              <h2 className="mb-5 text-title">What happens next</h2>
              <ConversationSteps />
            </div>
            <div className="mt-6 rounded-xl bg-sage-soft p-7 md:p-9">
              <h2 className="text-2xl">Looking for an internship or role?</h2>
              <p className="mt-3 text-muted-foreground">Applications are handled on our talent platform.</p>
              <div className="mt-5">
                <ButtonLink href={siteConfig.talentUrl}>Explore Opportunities</ButtonLink>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
