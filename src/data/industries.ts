import {
  Briefcase,
  Building2,
  Factory,
  GraduationCap,
  HeartPulse,
  Landmark,
  Laptop,
  ShoppingBag,
  Truck,
} from "lucide-react";

import type { Industry } from "@/types/content";

/**
 * Industries describe how capabilities apply to a sector. They deliberately make
 * no claim of existing clients or partnerships.
 */
export const industries: Industry[] = [
  {
    slug: "healthcare",
    name: "Healthcare",
    icon: HeartPulse,
    summary: "Software that respects sensitive data and the pace of clinical and administrative work.",
    challenges: ["Protecting patient information and controlling access", "Fragmented scheduling, records and billing tools", "Interfaces that busy staff can use without friction"],
    capabilities: ["Patient and appointment management", "Role-based access and audit trails", "Systems integration", "Quality assurance for critical workflows"],
    services: ["custom-software-development", "cybersecurity", "software-quality-assurance"],
  },
  {
    slug: "fintech",
    name: "FinTech & Financial Services",
    icon: Landmark,
    summary: "Engineering for transactions, where correctness, traceability and security come first.",
    challenges: ["Keeping transactions accurate and reconcilable", "Defending against fraud and account abuse", "Integrating payment and banking providers"],
    capabilities: ["Payment and subscription workflows", "API development and integration", "Application security review", "Anomaly detection"],
    services: ["custom-software-development", "cybersecurity", "machine-learning-data"],
  },
  {
    slug: "education",
    name: "Education & E-Learning",
    icon: GraduationCap,
    summary: "Learning platforms that make participation, progress and assessment straightforward.",
    challenges: ["Keeping learners engaged across devices", "Managing cohorts, content and assessment", "Coping with sharp peaks around deadlines"],
    capabilities: ["Learning and programme platforms", "Web and mobile applications", "Assistants over course material", "Scalable cloud hosting"],
    services: ["custom-software-development", "artificial-intelligence", "cloud-solutions"],
  },
  {
    slug: "retail",
    name: "Retail & E-Commerce",
    icon: ShoppingBag,
    summary: "Shopping experiences and back-office systems that stay fast when demand rises.",
    challenges: ["Slow or unreliable checkout journeys", "Inventory and order data spread across tools", "Seasonal traffic spikes"],
    capabilities: ["Storefront and order applications", "Payment and inventory integration", "Performance testing", "Demand forecasting"],
    services: ["custom-software-development", "software-quality-assurance", "machine-learning-data"],
  },
  {
    slug: "logistics",
    name: "Logistics & Transportation",
    icon: Truck,
    summary: "Visibility across vehicles, goods and people, from dispatch through delivery.",
    challenges: ["Limited real-time visibility into movement", "Manual dispatch and paperwork", "Field connectivity that cannot be assumed"],
    capabilities: ["Tracking and dispatch platforms", "IoT telemetry processing", "Mobile applications for field teams", "Workflow automation"],
    services: ["internet-of-things", "custom-software-development", "artificial-intelligence"],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    icon: Building2,
    summary: "Platforms for listings, enquiries, bookings and ongoing property operations.",
    challenges: ["Leads lost between channels", "Document-heavy processes", "Coordinating viewings, tenants and maintenance"],
    capabilities: ["Listing and booking platforms", "CRM integration", "Document processing automation", "Web and mobile portals"],
    services: ["custom-software-development", "artificial-intelligence", "cloud-solutions"],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    icon: Factory,
    summary: "Connecting equipment and operations data so teams can see and act sooner.",
    challenges: ["Unplanned downtime", "Data locked inside machines and spreadsheets", "Securing operational networks"],
    capabilities: ["Equipment monitoring", "IoT integration", "Predictive analytics", "Network segmentation"],
    services: ["internet-of-things", "machine-learning-data", "networking"],
  },
  {
    slug: "technology-saas",
    name: "Technology & SaaS",
    icon: Laptop,
    summary: "Added engineering depth for product teams that need to ship and scale.",
    challenges: ["Roadmaps outrunning team capacity", "Fragile release processes", "Rising infrastructure cost and complexity"],
    capabilities: ["Product feature engineering", "CI/CD and infrastructure as code", "Test automation", "AI feature integration"],
    services: ["devops-engineering", "software-quality-assurance", "artificial-intelligence"],
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    icon: Briefcase,
    summary: "Tools that take administrative load off the people delivering expert work.",
    challenges: ["Repetitive administration", "Knowledge scattered across documents", "Client data that must stay confidential"],
    capabilities: ["Client portals", "Knowledge assistants", "Process automation", "Security consulting"],
    services: ["artificial-intelligence", "custom-software-development", "cybersecurity"],
  },
];
