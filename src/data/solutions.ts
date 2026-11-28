import type { Solution, SolutionCategory } from "@/types/content";

/**
 * Content integrity rules:
 *  - kind "product": verified TryGone work. Technologies listed must be checked
 *    against the project itself.
 *  - kind "showcase": an illustration of how we would approach a class of
 *    problem. Never add client names, results or metrics to a showcase.
 *
 * To publish a real case study, add an entry with kind "product"; the listing,
 * carousel, detail page and sitemap pick it up automatically.
 */
export const solutions: Solution[] = [
  {
    slug: "trygone-talent-platform",
    kind: "product",
    category: "Digital Platforms",
    title: "TryGone Talent & Opportunities Platform",
    summary: "Our own public platform for internships, team roles, workshops, mentorship and certifications.",
    problem:
      "Students, graduates and emerging professionals need one clear place to see what is open, understand each pathway and take the next step.",
    approach: [
      "Organise the experience around the ways people can take part, rather than around internal teams.",
      "Give every pathway its own page with a focused form.",
      "Design for readability and accessibility on the phones many applicants use.",
    ],
    solution: [
      { title: "Opportunities and programmes", description: "Browsable listings with detail pages and application forms." },
      { title: "Workshops and mentorship", description: "Dedicated pages for registering interest and requesting guidance." },
      { title: "Certifications", description: "Information on certifications and skill evaluations, with a certificate verification page." },
    ],
    services: ["custom-software-development", "software-quality-assurance"],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Motion", "React Hook Form", "Zod", "Resend"],
    visual: {
      type: "image",
      image: {
        src: "/images/solutions/talent-platform.jpg",
        alt: "Home page of the TryGone talent platform with the headline “Your next opportunity starts with a first step”",
        width: 1800,
        height: 1125,
      },
    },
    externalUrl: "https://talent.trygone.com/",
  },
  {
    slug: "healthcare-management-platform",
    kind: "showcase",
    category: "Healthcare Technology",
    title: "Healthcare Management Platform",
    summary: "Appointments, records and billing brought into one role-aware system.",
    problem:
      "Care providers often juggle separate tools for scheduling, patient records and billing, which creates double entry and makes access harder to control.",
    approach: [
      "Map the patient journey and the permissions each role genuinely needs.",
      "Model records so that every change is attributable.",
      "Release by workflow, starting with scheduling.",
    ],
    solution: [
      { title: "Role-based workspace", description: "Separate views for reception, clinicians and administrators." },
      { title: "Scheduling and records", description: "Appointments linked to patient history with an audit trail." },
      { title: "Integration layer", description: "APIs for laboratory, billing and notification services." },
    ],
    services: ["custom-software-development", "cybersecurity", "software-quality-assurance"],
    visual: { type: "illustration", kind: "care" },
  },
  {
    slug: "booking-management-system",
    kind: "showcase",
    category: "Enterprise Software",
    title: "Enterprise Booking & Management System",
    summary: "Availability, approvals and reporting for organisations that manage shared resources.",
    problem:
      "Bookings handled by email and spreadsheets lead to clashes, unclear approvals and little insight into how resources are used.",
    approach: [
      "Capture the booking rules and exceptions before designing screens.",
      "Make conflicts impossible at the data level.",
      "Surface utilisation reporting to the people who plan capacity.",
    ],
    solution: [
      { title: "Live availability", description: "A calendar that reflects rules, holds and approvals." },
      { title: "Approval workflows", description: "Configurable steps with notifications and history." },
      { title: "Operations dashboard", description: "Utilisation and exception reporting." },
    ],
    services: ["custom-software-development", "devops-engineering", "software-quality-assurance"],
    visual: { type: "illustration", kind: "booking" },
  },
  {
    slug: "ai-digital-assistant",
    kind: "showcase",
    category: "AI & Automation",
    title: "AI-Powered Digital Assistant",
    summary: "An assistant that answers from approved knowledge and hands over when it should.",
    problem:
      "Teams and customers wait for answers that already exist somewhere in documents, while generic chatbots invent replies.",
    approach: [
      "Limit the assistant to approved sources and show where answers come from.",
      "Evaluate against real questions before release.",
      "Define clear hand-over to a person when confidence is low.",
    ],
    solution: [
      { title: "Retrieval over your content", description: "Answers grounded in indexed documents with citations." },
      { title: "Guardrails and hand-over", description: "Permissions, refusal behaviour and escalation to staff." },
      { title: "Review console", description: "Conversation review to find gaps and improve sources." },
    ],
    services: ["artificial-intelligence", "machine-learning-data", "cybersecurity"],
    visual: { type: "illustration", kind: "assistant" },
  },
  {
    slug: "real-time-communication-platform",
    kind: "showcase",
    category: "Digital Platforms",
    title: "Real-Time Communication Platform",
    summary: "Messaging, presence and notifications that stay dependable on imperfect networks.",
    problem:
      "Conversations spread across disconnected channels lose context, and naive real-time features fail when connections drop.",
    approach: [
      "Design message delivery around reconnection and ordering.",
      "Keep presence and notifications separate from message storage.",
      "Load test realistic concurrency early.",
    ],
    solution: [
      { title: "Channels and messaging", description: "Persistent conversations with search and attachments." },
      { title: "Presence and notifications", description: "Live status with delivery across web and mobile." },
      { title: "Moderation and access", description: "Roles, retention rules and auditability." },
    ],
    services: ["custom-software-development", "cloud-solutions", "software-quality-assurance"],
    visual: { type: "illustration", kind: "realtime" },
  },
  {
    slug: "payments-subscriptions",
    kind: "showcase",
    category: "Financial Technology",
    title: "Payment & Subscription Management",
    summary: "Plans, invoices and payment events handled accurately and traceably.",
    problem:
      "Recurring billing breaks down when plan changes, failed payments and refunds are handled by hand.",
    approach: [
      "Rely on established payment providers for card data.",
      "Process provider events idempotently and keep a ledger of changes.",
      "Test edge cases such as proration, retries and refunds.",
    ],
    solution: [
      { title: "Plans and entitlements", description: "Upgrades, downgrades and access that follow billing state." },
      { title: "Event processing", description: "Reliable handling of payment notifications with retries." },
      { title: "Finance view", description: "Invoices, exceptions and exports for reconciliation." },
    ],
    services: ["custom-software-development", "cybersecurity", "software-quality-assurance"],
    visual: { type: "illustration", kind: "billing" },
  },
  {
    slug: "intelligent-business-automation",
    kind: "showcase",
    category: "AI & Automation",
    title: "Intelligent Business Automation",
    summary: "Document intake and routing that keeps people in charge of the exceptions.",
    problem:
      "Staff spend hours copying information from forms and emails into other systems, and mistakes surface late.",
    approach: [
      "Automate the common path first and send uncertain cases to review.",
      "Keep each step observable and reversible.",
      "Integrate with the systems already in use.",
    ],
    solution: [
      { title: "Intake and extraction", description: "Structured data captured from incoming documents." },
      { title: "Rules and routing", description: "Workflows that combine model output with business rules." },
      { title: "Review queue", description: "Fast human checks, with corrections fed back." },
    ],
    services: ["artificial-intelligence", "custom-software-development", "machine-learning-data"],
    visual: { type: "illustration", kind: "automation" },
  },
  {
    slug: "cloud-delivery-foundation",
    kind: "showcase",
    category: "Cloud & Infrastructure",
    title: "Cloud Delivery Foundation",
    summary: "Reproducible environments, automated releases and monitoring from day one.",
    problem:
      "Hand-configured servers drift apart, releases are nerve-racking and outages are discovered by users.",
    approach: [
      "Define infrastructure as code and review it like any other change.",
      "Build one pipeline that promotes the same artefact through environments.",
      "Add monitoring and rollback before traffic moves.",
    ],
    solution: [
      { title: "Codified environments", description: "Matching staging and production built from version control." },
      { title: "Delivery pipeline", description: "Automated testing, deployment and rollback." },
      { title: "Observability", description: "Dashboards, alerts and runbooks." },
    ],
    services: ["cloud-solutions", "devops-engineering", "networking"],
    visual: { type: "illustration", kind: "pipeline" },
  },
];

export const solutionCategories = Array.from(new Set(solutions.map((s) => s.category))) as SolutionCategory[];

export const getSolution = (slug: string) => solutions.find((solution) => solution.slug === slug);

export const solutionKindLabel = { product: "TryGone Product", showcase: "Solution Showcase" } as const;
