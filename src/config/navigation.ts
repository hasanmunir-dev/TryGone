import { features, siteConfig } from "@/config/site";

export interface NavItem {
  label: string;
  href: string;
}

const service = (slug: string, anchor?: string) => `/services/${slug}${anchor ? `#${anchor}` : ""}`;

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Industries", href: "/industries" },
  { label: "About Us", href: "/about" },
  { label: "Careers", href: "/careers" },
  ...(features.insights ? [{ label: "Insights", href: "/insights" }] : []),
  { label: "Contact", href: "/contact" },
];

export const megaMenu: { title: string; href: string; items: NavItem[] }[] = [
  {
    title: "Digital Engineering",
    href: "/services#digital-engineering",
    items: [
      { label: "Custom Software Development", href: service("custom-software-development") },
      { label: "Web Application Development", href: service("custom-software-development", "web-applications") },
      { label: "Mobile Application Development", href: service("custom-software-development", "mobile-applications") },
      { label: "Enterprise Software Solutions", href: service("custom-software-development", "enterprise-software") },
      { label: "API Development & Integrations", href: service("custom-software-development", "api-integrations") },
      { label: "UI/UX Engineering", href: service("custom-software-development", "ui-ux-engineering") },
    ],
  },
  {
    title: "AI & Data",
    href: "/services#ai-data",
    items: [
      { label: "Artificial Intelligence", href: service("artificial-intelligence") },
      { label: "Machine Learning", href: service("machine-learning-data") },
      { label: "AI Automation", href: service("artificial-intelligence", "intelligent-automation") },
      { label: "Intelligent Systems", href: service("artificial-intelligence", "intelligent-systems") },
      { label: "Data Engineering", href: service("machine-learning-data", "data-engineering") },
    ],
  },
  {
    title: "Cybersecurity",
    href: "/services#cybersecurity",
    items: [
      { label: "Cybersecurity Consulting", href: service("cybersecurity", "security-consulting") },
      { label: "Security Operations Center (SOC)", href: service("security-operations-center") },
      { label: "Security Monitoring", href: service("security-operations-center", "security-monitoring") },
      { label: "Security Assessment", href: service("cybersecurity", "security-assessments") },
      { label: "Infrastructure Security", href: service("cybersecurity", "infrastructure-security") },
    ],
  },
  {
    title: "Cloud & Infrastructure",
    href: "/services#cloud-infrastructure",
    items: [
      { label: "Cloud Solutions", href: service("cloud-solutions") },
      { label: "DevOps Engineering", href: service("devops-engineering") },
      { label: "Cloud Architecture", href: service("cloud-solutions", "cloud-architecture") },
      { label: "Networking", href: service("networking") },
      { label: "Infrastructure Management", href: service("cloud-solutions", "infrastructure-management") },
    ],
  },
  {
    title: "Quality & Emerging Technology",
    href: "/services#quality-emerging",
    items: [
      { label: "Software Quality Assurance", href: service("software-quality-assurance") },
      { label: "Test Automation", href: service("software-quality-assurance", "test-automation") },
      { label: "Internet of Things (IoT)", href: service("internet-of-things") },
      { label: "Connected Systems", href: service("internet-of-things", "connected-systems") },
    ],
  },
];

const talent = (label: string): NavItem => ({ label, href: siteConfig.talentUrl });

export const footerNav: { heading: string; items: NavItem[] }[] = [
  {
    heading: "Company",
    items: [
      { label: "About Us", href: "/about" },
      { label: "Our Approach", href: "/about#approach" },
      { label: "Industries", href: "/industries" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    heading: "Services",
    items: [
      { label: "Software Development", href: service("custom-software-development") },
      { label: "AI & Machine Learning", href: "/services#ai-data" },
      { label: "Cybersecurity & SOC", href: "/services#cybersecurity" },
      { label: "DevOps & Cloud", href: "/services#cloud-infrastructure" },
      { label: "Software Quality Assurance", href: service("software-quality-assurance") },
      { label: "Networking & IoT", href: service("networking") },
    ],
  },
  {
    heading: "Talent & Community",
    items: ["Internships", "Opportunities", "Workshops", "Mentorship", "Certifications"].map(talent),
  },
  {
    heading: "Resources",
    items: [
      { label: "Solutions", href: "/solutions" },
      ...(features.insights ? [{ label: "Insights", href: "/insights" }] : []),
      { label: "Contact Us", href: "/contact" },
    ],
  },
];
