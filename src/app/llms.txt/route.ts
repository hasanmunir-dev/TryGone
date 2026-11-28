import { siteConfig } from "@/config/site";
import { industries } from "@/data/industries";
import { services } from "@/data/services";
import { solutions, solutionKindLabel } from "@/data/solutions";
import { absoluteUrl } from "@/lib/structured-data";

/** A plain-text summary of the site for language-model crawlers (llmstxt.org). */
export function GET() {
  const text = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    "## Services",
    ...services.map((service) => `- [${service.name}](${absoluteUrl(`/services/${service.slug}`)}): ${service.summary}`),
    "",
    "## Solutions",
    "Entries labelled “Solution Showcase” illustrate an approach and are not client projects.",
    ...solutions.map((solution) => `- [${solution.title}](${absoluteUrl(`/solutions/${solution.slug}`)}) (${solutionKindLabel[solution.kind]}): ${solution.summary}`),
    "",
    "## Industries",
    ...industries.map((industry) => `- [${industry.name}](${absoluteUrl(`/industries#${industry.slug}`)}): ${industry.summary}`),
    "",
    "## Company",
    `- [About](${absoluteUrl("/about")})`,
    `- [Careers](${absoluteUrl("/careers")})`,
    `- [Talent platform](${siteConfig.talentUrl}): internships, workshops, mentorship, certifications and skill evaluations`,
    `- [Contact](${absoluteUrl("/contact")}): ${siteConfig.email}`,
    "",
  ].join("\n");

  return new Response(text, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
