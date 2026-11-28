import Link from "next/link";

import { PageHero } from "@/components/shared/page-hero";
import { siteConfig } from "@/config/site";

export function LegalPage({
  title,
  path,
  intro,
  sections,
}: {
  title: string;
  path: string;
  intro: string;
  sections: { heading: string; body: string[] }[];
}) {
  return (
    <>
      <PageHero trail={[{ name: title, path }]} title={title} intro={intro} />
      <div className="container-page section-y">
        <div className="max-w-3xl space-y-12">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-title">{section.heading}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} className="mt-4 text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
          <section>
            <h2 className="text-title">Questions</h2>
            <p className="mt-4 text-muted-foreground">
              Email{" "}
              <a href={`mailto:${siteConfig.email}`} className="underline underline-offset-4">
                {siteConfig.email}
              </a>{" "}
              or use our{" "}
              <Link href="/contact" className="underline underline-offset-4">
                contact form
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
