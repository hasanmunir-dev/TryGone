import type { ImageAsset, Solution, SolutionCategory } from "@/types/content";

/**
 * Content integrity rules:
 *  - These articles describe how we design and build a class of system. Don't
 *    add client names, delivered results or metrics unless they are verified.
 *  - Every outside figure or standard needs an entry in `sources`. Check the
 *    links and dates when you revise an article.
 *  - Photographs are stock images (see /public/images/photos/CREDITS.md), so alt
 *    text only describes the picture.
 *
 * Adding an entry publishes it: the listing, carousel, detail page and sitemap
 * pick it up automatically.
 */

// Files are named after the slug.
const image = (slug: string, alt: string): ImageAsset => ({
  src: `/images/solutions/${slug}.jpg`,
  alt,
  width: 1600,
  height: 1000,
});

export const solutions: Solution[] = [
  {
    slug: "healthcare-management-platform",
    category: "Healthcare Technology",
    title: "Healthcare Management Platform",
    summary: "Appointments, records and billing brought into one role-aware system.",
    image: image("healthcare-management-platform", "Two clinicians in white coats discussing a medical scan shown on a monitor"),
    intro: [
      "A clinic runs on three questions that never stop: who is coming in, what do we already know about them, and what happens after the visit. When scheduling, records and billing live in separate tools, staff answer those questions by retyping the same details and checking one screen against another.",
      "This article sets out how we design a healthcare management platform that keeps those workflows connected while controlling, and recording, who can see what.",
    ],
    sections: [
      {
        heading: "Where the time goes",
        paragraphs: [
          "Administrative load in clinical work has been measured. A 2016 time and motion study in the Annals of Internal Medicine observed 57 physicians in four specialties in the United States. During the office day they spent 27.0% of their time in direct clinical face time with patients and 49.2% on electronic health record and desk work, close to two hours of the latter for every hour of the former.",
          "The authors studied self-selected, high-performing practices, so the figures shouldn't be assumed to hold everywhere. The lesson for software design still stands: every extra field, duplicate entry and unnecessary click is paid for in clinical time.",
        ],
      },
      {
        heading: "Designing around roles",
        paragraphs: [
          "Reception, clinicians, billing staff and administrators need different views of the same patient. We start by mapping each journey, from first booking to settled invoice, and write down the minimum information each role needs at each step.",
        ],
        points: [
          "Reception sees identity, contact details, appointments and coverage, without clinical notes.",
          "Clinicians see history, medication, allergies, results and the current encounter in one timeline.",
          "Billing sees coded services and payment status, with only the clinical detail a claim requires.",
          "Administrators manage users and configuration, and their own access is logged like anyone else's.",
        ],
        closing: [
          "Emergency access is designed in from the start. A clinician can open a restricted record when care demands it, must give a reason, and the event is flagged for review.",
        ],
      },
      {
        heading: "Records that can be exchanged",
        paragraphs: [
          "Healthcare data rarely stays in one system. HL7 FHIR defines resources such as Patient, Appointment, Encounter, Observation and Invoice, with a REST API for reading and writing them. R4 (4.0.1) is the release most integrations are built against, while R5 (5.0.0), published in 2023, is a newer release.",
          "We keep an internal relational model suited to the application and map it to FHIR at the boundary. Where third-party applications need to connect, SMART App Launch provides an OAuth 2.0 based way to authorise them with limited scopes.",
        ],
      },
      {
        heading: "Security and privacy",
        paragraphs: [
          "The rules that apply depend on where patients and providers are, so they are confirmed during discovery. In the United States, the HIPAA Security Rule's technical safeguards (45 CFR 164.312) cover access control, audit controls, integrity, authentication and transmission security. An update to the rule was proposed in January 2025 and had not been finalised when this was written.",
        ],
        points: [
          "Unique accounts with multi-factor authentication for staff.",
          "Permissions enforced on the server for every request, never only in the interface.",
          "An append-only audit trail of who viewed or changed a record, and when.",
          "Encryption in transit and at rest, with tested backups and a documented restore time.",
          "Synthetic data in development and test environments.",
        ],
      },
      {
        heading: "Delivering it in stages",
        paragraphs: [
          "Replacing everything at once is risky in a setting that cannot pause. We release by workflow: scheduling and registration first, then the clinical record, then billing and integrations. Each stage runs with a small group of staff, and migration from the old system is rehearsed and reconciled before cut-over.",
          "Success is measured against a baseline taken before any change: time to register and book, duplicate patient records, missed appointments, time from visit to invoice, and the share of clinician time spent documenting.",
        ],
      },
    ],
    takeaways: [
      "Design from the patient journey and the permissions each role actually needs.",
      "Use FHIR at the integration boundary so records can move safely between systems.",
      "Audit logging and access control are core features, built in the first release.",
      "Measure administrative time before and after, so improvement is shown rather than assumed.",
    ],
    capabilities: [
      { title: "Role-based workspace", description: "Separate views for reception, clinicians, billing staff and administrators." },
      { title: "Scheduling and records", description: "Appointments linked to patient history, with every change attributable." },
      { title: "Integration layer", description: "FHIR-based APIs for laboratory, billing and notification services." },
    ],
    technologies: ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "Redis", "Docker", "Playwright"],
    services: ["custom-software-development", "cybersecurity", "software-quality-assurance"],
    sources: [
      { label: "Sinsky et al., Allocation of Physician Time in Ambulatory Practice, Annals of Internal Medicine, 2016", href: "https://pubmed.ncbi.nlm.nih.gov/27595430/" },
      { label: "HL7 FHIR specification", href: "https://hl7.org/fhir/" },
      { label: "HL7 SMART App Launch implementation guide", href: "https://hl7.org/fhir/smart-app-launch/" },
      { label: "45 CFR 164.312, HIPAA Security Rule technical safeguards", href: "https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C/section-164.312" },
    ],
  },
  {
    slug: "booking-management-system",
    category: "Enterprise Software",
    title: "Enterprise Booking & Management System",
    summary: "Availability, approvals and reporting for organisations that manage shared resources.",
    image: image("booking-management-system", "An empty meeting room with a long table, red chairs and floor-to-ceiling windows"),
    intro: [
      "Rooms, vehicles, equipment and people's time are shared resources. Managed through email threads and spreadsheets, they produce double bookings, approvals nobody can trace and no reliable picture of how much is actually used.",
      "This article explains how we build a booking system where conflicts are rejected by the database, rules are explicit and planners get usable numbers.",
    ],
    sections: [
      {
        heading: "Capture the rules first",
        paragraphs: [
          "Booking looks simple until the exceptions appear. Before any screen is designed, we collect the rules in plain language and agree who owns each one.",
        ],
        points: [
          "Who may book which resource, how far ahead and for how long.",
          "Buffers for cleaning, travel or setup between bookings.",
          "Which requests need approval, from whom, and what happens when nobody answers.",
          "Cancellation windows, no-show handling and recurring bookings.",
          "Holidays, maintenance blocks and sites in different time zones.",
        ],
      },
      {
        heading: "Making double booking impossible",
        paragraphs: [
          "Checking availability in application code and then saving leaves a gap: two requests can both pass the check before either is written. The guarantee belongs in the database.",
          "PostgreSQL supports this directly. A booking stores its period as a timestamp range, and an exclusion constraint using a GiST index rejects any row whose range overlaps another for the same resource. The btree_gist extension lets the resource identifier take part in the same constraint, and a condition on the constraint can leave cancelled bookings out of it.",
        ],
        closing: [
          "The interface still shows live availability, but when two people race for one slot, exactly one succeeds and the other gets a clear message with the nearest alternatives.",
        ],
      },
      {
        heading: "Time zones and calendars",
        paragraphs: [
          "We store moments in time unambiguously and keep the IANA time zone of each site alongside them. A weekly 09:00 meeting must stay at 09:00 local time when daylight saving changes, so recurring bookings are expanded from a rule in the site's zone rather than by adding seven days to a UTC value.",
          "Calendar exchange follows RFC 5545 (iCalendar), the format used to send invitations and publish feeds to common calendar applications.",
        ],
      },
      {
        heading: "Approvals people can follow",
        paragraphs: [
          "An approval is a small state machine: requested, approved, declined, expired or cancelled. Every transition records who acted and why. Pending requests hold the slot for a limited period, reminders go to the approver, and an escalation route exists for absence.",
          "The booking screens are built to WCAG 2.2 level AA. That includes offering a way to do anything that can be dragged on a calendar without dragging, which success criterion 2.5.7 requires.",
        ],
      },
      {
        heading: "Reporting and rollout",
        paragraphs: [
          "Planners need to know where capacity is short and where it sits idle. We report utilisation against bookable hours, no-show rate, lead time, approval turnaround and declined demand, with exports for further analysis.",
          "We usually begin with one site or resource type, import existing bookings, resolve the clashes the import reveals and expand once the rules have survived real use.",
        ],
      },
    ],
    takeaways: [
      "Agree the booking rules and exceptions before designing screens.",
      "Enforce no-overlap in the database so concurrent requests cannot both win.",
      "Treat time zones and recurrence as design decisions, tested around daylight saving changes.",
      "Record declined demand as well as bookings, because it shows where capacity is missing.",
    ],
    capabilities: [
      { title: "Live availability", description: "A calendar that reflects rules, holds, maintenance blocks and approvals." },
      { title: "Approval workflows", description: "Configurable steps with notifications, escalation and full history." },
      { title: "Operations dashboard", description: "Utilisation, no-show and exception reporting with exports." },
    ],
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Redis", "GitHub Actions", "Playwright"],
    services: ["custom-software-development", "devops-engineering", "software-quality-assurance"],
    sources: [
      { label: "PostgreSQL documentation: range types and constraints on ranges", href: "https://www.postgresql.org/docs/current/rangetypes.html" },
      { label: "RFC 5545: Internet Calendaring and Scheduling (iCalendar)", href: "https://www.rfc-editor.org/rfc/rfc5545" },
      { label: "IANA Time Zone Database", href: "https://www.iana.org/time-zones" },
      { label: "Web Content Accessibility Guidelines (WCAG) 2.2", href: "https://www.w3.org/TR/WCAG22/" },
    ],
  },
  {
    slug: "ai-digital-assistant",
    category: "AI & Automation",
    title: "AI-Powered Digital Assistant",
    summary: "An assistant that answers from approved knowledge and hands over when it should.",
    image: image("ai-digital-assistant", "Hands typing on a laptop at a desk in front of a monitor"),
    intro: [
      "Most organisations already have the answers their staff and customers are waiting for. They sit in policies, manuals, tickets and shared drives. A general chatbot does not know them, and may produce a confident answer that is wrong.",
      "This article describes how we build an assistant that retrieves from approved sources, shows where each answer came from, and passes the conversation to a person when it should.",
    ],
    sections: [
      {
        heading: "Retrieval before generation",
        paragraphs: [
          "Retrieval-augmented generation, described by Lewis and colleagues in 2020, pairs a language model with a search step over a body of documents. The question is used to fetch relevant passages, and the model writes its answer from them.",
          "Answer quality depends heavily on retrieval. We spend the effort on clean source documents, sensible chunking along headings, metadata for product, audience and date, and search that combines keywords with semantic similarity. Outdated documents are removed or marked, because the assistant will repeat whatever it is given.",
        ],
      },
      {
        heading: "Permissions follow the user",
        paragraphs: [
          "If a person cannot open a document, the assistant must not quote it to them. Access filtering happens at retrieval time, using the signed-in user's permissions, so restricted text never reaches the model. Asking the model to keep a secret is not a control.",
        ],
      },
      {
        heading: "Security risks specific to language models",
        paragraphs: [
          "The 2026 OWASP Top 10 for LLM Applications ranks prompt injection first, followed by sensitive information disclosure and excessive agency. Instructions hidden in a document or a message can try to redirect the assistant, and no prompt wording reliably prevents it. We design so that a manipulated model can do little harm.",
        ],
        points: [
          "Treat retrieved text and user input as untrusted data.",
          "Give the assistant only the tools it needs, with narrow permissions checked outside the model.",
          "Require confirmation from a person before any action that sends, changes, pays or deletes.",
          "Validate and escape model output before it reaches a browser, database or other system.",
          "Set rate and spending limits, and log conversations under an agreed retention policy.",
        ],
        closing: [
          "The NIST AI Risk Management Framework and its Generative AI Profile (NIST AI 600-1) give a structure for naming these risks, assigning owners and reviewing them over time.",
        ],
      },
      {
        heading: "Evaluate before release",
        paragraphs: [
          "We collect real questions with the people who answer them today and write down what a correct response looks like, including the questions the assistant should refuse. Each change to the prompt, model or documents is run against this set.",
          "We score whether the right passage was retrieved, whether every claim is supported by it, whether the answer is complete, and whether hand-over happened when expected. A person reviews samples, since automated scoring misses things.",
        ],
      },
      {
        heading: "Hand-over and improvement",
        paragraphs: [
          "When sources are missing, confidence is low or the topic is sensitive, the assistant says so and passes the conversation, with its history, to a person. Those gaps become a work list for improving the documents.",
          "We start with an internal audience and one knowledge domain, watch resolution rate, escalation rate, reported errors, response time and cost per conversation, and widen access only when the results hold.",
        ],
      },
    ],
    takeaways: [
      "Ground answers in approved documents and show the citations.",
      "Apply access rules at retrieval, before text reaches the model.",
      "Assume prompt injection will be attempted and limit what the assistant can do.",
      "Keep a test set of real questions and run it on every change.",
    ],
    capabilities: [
      { title: "Retrieval over your content", description: "Answers grounded in indexed documents, with citations." },
      { title: "Guardrails and hand-over", description: "Permissions, refusal behaviour, action confirmation and escalation to staff." },
      { title: "Review console", description: "Conversation review and evaluation results to find gaps and improve sources." },
    ],
    technologies: ["Python", "FastAPI", "LangGraph", "OpenAI APIs", "Ollama", "PostgreSQL", "Next.js"],
    services: ["artificial-intelligence", "machine-learning-data", "cybersecurity"],
    sources: [
      { label: "Lewis et al., Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks, 2020", href: "https://arxiv.org/abs/2005.11401" },
      { label: "OWASP GenAI LLM Top 10 (2026)", href: "https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/" },
      { label: "NIST AI Risk Management Framework", href: "https://www.nist.gov/itl/ai-risk-management-framework" },
      { label: "NIST AI 600-1, Generative Artificial Intelligence Profile", href: "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf" },
    ],
  },
  {
    slug: "real-time-communication-platform",
    category: "Digital Platforms",
    title: "Real-Time Communication Platform",
    summary: "Messaging, presence and notifications that stay dependable on imperfect networks.",
    image: image("real-time-communication-platform", "A laptop showing a grid of video call participants beside a green mug"),
    intro: [
      "A chat demo takes an afternoon. A communication platform people rely on has to cope with trains going through tunnels, phones going to sleep, servers being redeployed and the same account open on three devices.",
      "This article covers how we design messaging, presence and notifications so that nothing is silently lost when the connection is.",
    ],
    sections: [
      {
        heading: "Choosing the transport",
        paragraphs: [
          "WebSocket, standardised in RFC 6455, gives a persistent two-way connection over a single TCP connection and suits messages, typing indicators and presence. Server-sent events are a simpler option when updates only flow from server to client. Voice and video usually use WebRTC, which sends media between peers or through a media server and needs signalling that the application provides.",
        ],
      },
      {
        heading: "Delivery that survives disconnection",
        paragraphs: [
          "A WebSocket delivers data in order while it is open. It does not tell the application which messages were processed before it dropped. We treat the live connection as a fast path and the stored message history as the source of truth.",
        ],
        points: [
          "The client gives each outgoing message a unique ID, so a retry cannot create a duplicate.",
          "The server stores the message and assigns a sequence number per conversation before acknowledging it.",
          "On reconnect, the client asks for everything after the last sequence number it holds.",
          "Reconnection backs off with random jitter, so a restart does not bring every client back at the same instant.",
          "Ping and pong frames detect connections that have died without closing.",
        ],
      },
      {
        heading: "Scaling across servers",
        paragraphs: [
          "Once there is more than one server, two people in a conversation may be connected to different ones. A message broker relays events between them. Redis Pub/Sub is fast but delivers each message at most once, so a subscriber that is briefly away misses it. That is acceptable for typing indicators and not for messages, which is why history is written to the database first and gaps are filled from there.",
          "Presence is short-lived data. We keep it separate from message storage, expire it automatically when heartbeats stop and update large groups in batches.",
        ],
      },
      {
        heading: "Notifications, moderation and access",
        paragraphs: [
          "When the application is closed, browsers can be reached through the Web Push protocol (RFC 8030) and mobile devices through the platform push services. Push is a prompt to open the app, never the only copy of a message. People can choose what interrupts them, and message content in notifications can be hidden.",
          "Every subscription and send is authorised on the server. Roles, reporting, blocking, retention periods and an audit trail of moderator actions are part of the first design, because adding them later changes the data model.",
        ],
      },
      {
        heading: "Testing like a bad network",
        paragraphs: [
          "We test with added latency, packet loss, forced disconnects and rolling deployments, and load test with a realistic mix of idle and active connections.",
          "The numbers we watch are end-to-end delivery time at the 95th and 99th percentile, reconnection success, undelivered or duplicated messages, and connections per server at the point where latency starts to rise.",
        ],
      },
    ],
    takeaways: [
      "Make stored history the source of truth and the live connection the fast path.",
      "Give messages client IDs and server sequence numbers to prevent duplicates and detect gaps.",
      "Keep presence disposable and separate from messages.",
      "Test disconnection and deployment behaviour before real users find it.",
    ],
    capabilities: [
      { title: "Channels and messaging", description: "Persistent conversations with search, attachments and reliable resync." },
      { title: "Presence and notifications", description: "Live status with notification delivery across web and mobile." },
      { title: "Moderation and access", description: "Roles, reporting, retention rules and auditability." },
    ],
    technologies: ["React Native", "TypeScript", "NestJS", "WebSockets", "Redis", "PostgreSQL", "k6"],
    services: ["custom-software-development", "cloud-solutions", "software-quality-assurance"],
    sources: [
      { label: "RFC 6455: The WebSocket Protocol", href: "https://www.rfc-editor.org/rfc/rfc6455" },
      { label: "W3C WebRTC: Real-Time Communication in Browsers", href: "https://www.w3.org/TR/webrtc/" },
      { label: "RFC 8030: Generic Event Delivery Using HTTP Push", href: "https://www.rfc-editor.org/rfc/rfc8030" },
      { label: "Redis documentation: Pub/Sub delivery semantics", href: "https://redis.io/docs/latest/develop/pubsub/" },
    ],
  },
  {
    slug: "payments-subscriptions",
    category: "Financial Technology",
    title: "Payment & Subscription Management",
    summary: "Plans, invoices and payment events handled accurately and traceably.",
    image: image("payments-subscriptions", "A person holding a payment card while typing on a laptop"),
    intro: [
      "Taking a first payment is the easy part. Recurring billing has to handle upgrades halfway through a month, cards that expire, bank checks that need the customer, refunds, disputes and notifications that arrive twice or out of order.",
      "This article explains how we build subscription billing where access matches what was paid for and finance can trace every amount.",
    ],
    sections: [
      {
        heading: "Keep card data out of your systems",
        paragraphs: [
          "We use an established payment provider's hosted checkout or embedded payment fields, so card numbers go directly to the provider and the application stores only references. This reduces the scope of PCI DSS compliance but does not remove it.",
          "PCI DSS v4.0.1 is the current version of the standard, and the requirements that version 4.0 introduced with a future date became mandatory on 31 March 2025. Among them are requirements 6.4.3 and 11.6.1, which concern scripts on payment pages. Which requirements apply depends on how checkout is integrated, so confirm it with your acquirer or assessor.",
        ],
      },
      {
        heading: "Requests that are safe to retry",
        paragraphs: [
          "When a request to charge a customer times out, you don't know whether it happened. Payment APIs such as Stripe's accept an idempotency key: repeating a request with the same key returns the original result instead of charging again. Stripe may remove keys once they are at least 24 hours old, so we record the outcome of each operation ourselves and reconcile anything still unknown.",
        ],
      },
      {
        heading: "Handling provider events",
        paragraphs: [
          "Providers report changes through webhooks. Stripe's documentation notes that an endpoint can receive the same event more than once and that events may not arrive in the order they happened. Undelivered events are retried for up to three days.",
        ],
        points: [
          "Verify the signature on every webhook before reading it.",
          "Store the event ID and ignore ones already processed.",
          "Acknowledge quickly and do the work in a queue with retries.",
          "When order matters, fetch the current state of the object from the provider.",
          "Run a scheduled reconciliation to catch anything that was missed.",
        ],
      },
      {
        heading: "Plans, entitlements and the ledger",
        paragraphs: [
          "Billing state and product access are modelled separately and linked by explicit rules: what happens during a trial, a grace period after a failed payment, a pause and a cancellation at period end. Amounts are stored as integers in the currency's smallest unit with the currency code, never as floating-point numbers.",
          "Every financial change is appended to a ledger. Corrections are new entries, so the history of an account can be reconstructed.",
        ],
      },
      {
        heading: "Testing and finance operations",
        paragraphs: [
          "Provider sandboxes and simulated clocks let us run months of renewals in minutes. We test proration, failed and recovered payments, extra authentication steps, partial refunds, disputes, currency differences and duplicate events.",
          "Finance staff get invoices, an exception queue and exports that reconcile against provider payouts. We track failed payment rate, recovery rate, involuntary cancellations, unreconciled items and refund turnaround.",
        ],
      },
    ],
    takeaways: [
      "Let the payment provider handle card data, and confirm your remaining PCI DSS scope.",
      "Make every charge and webhook handler safe to repeat.",
      "Keep entitlements and billing state separate, joined by written rules.",
      "Reconcile against the provider on a schedule and surface exceptions to people.",
    ],
    capabilities: [
      { title: "Plans and entitlements", description: "Upgrades, downgrades and access that follow billing state." },
      { title: "Event processing", description: "Verified, de-duplicated handling of payment notifications with retries." },
      { title: "Finance view", description: "Invoices, exceptions and exports for reconciliation." },
    ],
    technologies: ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "Redis", "Sentry", "Playwright"],
    services: ["custom-software-development", "cybersecurity", "software-quality-assurance"],
    sources: [
      { label: "PCI Security Standards Council document library (PCI DSS v4.0.1)", href: "https://www.pcisecuritystandards.org/document_library/" },
      { label: "Stripe API reference: idempotent requests", href: "https://docs.stripe.com/api/idempotent_requests" },
      { label: "Stripe documentation: receive events in your webhook endpoint", href: "https://docs.stripe.com/webhooks" },
    ],
  },
  {
    slug: "intelligent-business-automation",
    category: "AI & Automation",
    title: "Intelligent Business Automation",
    summary: "Document intake and routing that keeps people in charge of the exceptions.",
    image: image("intelligent-business-automation", "Tax forms, a calculator and a pen spread across a white desk beside a person's hands"),
    intro: [
      "Invoices, applications, claims and order emails arrive in every shape. Someone reads each one, types the details into another system and chases whatever is missing. The work is slow, and mistakes tend to surface weeks later.",
      "This article shows how we automate document intake and routing while keeping people in charge of the cases that need judgment.",
    ],
    sections: [
      {
        heading: "Automate activities, not job titles",
        paragraphs: [
          "McKinsey Global Institute's 2017 study of automation found that fewer than 5% of occupations could be automated entirely with the technology demonstrated at the time, while about half of work activities had the technical potential. Collecting and processing data were among the most exposed. Technical potential is not the same as a business case, but it points to the right unit of work: the individual activity.",
          "We map one process as it really runs, measure volume, handling time, error rate and the share of exceptions, and then choose which steps to automate.",
        ],
      },
      {
        heading: "The pipeline",
        paragraphs: ["Each document moves through stages that can be observed and replayed."],
        points: [
          "Intake: collect files from email, uploads and integrations, scan them and record their origin.",
          "Classification: decide what kind of document it is.",
          "Extraction: capture fields using text recognition and models, each with a confidence indication.",
          "Validation: check totals, dates, identifiers and duplicates against business rules and existing records.",
          "Routing: post clean cases to the target system and send the rest to review.",
        ],
        closing: [
          "Rules that must always hold are written as ordinary code. Models handle the reading and interpretation, and their output is checked before anything acts on it.",
        ],
      },
      {
        heading: "The review queue",
        paragraphs: [
          "Reviewers see the document beside the extracted values, with doubtful fields highlighted and the reason for the referral stated. Corrections are saved as labelled examples for evaluating and improving extraction.",
          "Thresholds are set per field according to the cost of being wrong. A mistyped reference note and a mistyped bank account do not deserve the same tolerance, and changes to payment details always get a human check.",
        ],
      },
      {
        heading: "Reliability and control",
        paragraphs: [
          "Every step records what it received, what it decided and which model and rule versions it used. Writes to other systems carry unique keys so a retry does not create a second invoice. Failed items go to a visible queue, and any step can be switched back to manual handling without stopping the process.",
          "Incoming documents are untrusted. Text inside a file can try to instruct a language model, so extraction runs without access to tools or unrelated data.",
        ],
      },
      {
        heading: "Rollout and measurement",
        paragraphs: [
          "The system first runs in shadow mode, producing results that are compared with the current manual work. Automatic posting is enabled one document type at a time once accuracy meets the agreed threshold.",
          "We report straight-through processing rate, field accuracy on audited samples, handling time, exception reasons and cost per document, all against the baseline measured at the start.",
        ],
      },
    ],
    takeaways: [
      "Measure the current process before deciding what to automate.",
      "Combine models for reading with plain rules for what must always be true.",
      "Design the review queue with as much care as the automation.",
      "Run in shadow mode and expand only when audited accuracy supports it.",
    ],
    capabilities: [
      { title: "Intake and extraction", description: "Structured data captured from incoming documents." },
      { title: "Rules and routing", description: "Workflows that combine model output with business rules." },
      { title: "Review queue", description: "Fast human checks, with corrections fed back into evaluation." },
    ],
    technologies: ["Python", "FastAPI", "OpenCV", "LangGraph", "PostgreSQL", "Redis", "Docker"],
    services: ["artificial-intelligence", "custom-software-development", "machine-learning-data"],
    sources: [
      { label: "McKinsey Global Institute, A Future That Works: Automation, Employment, and Productivity, 2017", href: "https://www.mckinsey.com/mgi/our-research/harnessing-automation-for-a-future-that-works" },
      { label: "OWASP GenAI LLM Top 10 (2026)", href: "https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/" },
    ],
  },
  {
    slug: "cloud-delivery-foundation",
    category: "Cloud & Infrastructure",
    title: "Cloud Delivery Foundation",
    summary: "Reproducible environments, automated releases and monitoring from day one.",
    image: image("cloud-delivery-foundation", "A person holding a laptop beside glass-fronted server racks in a data centre"),
    intro: [
      "Hand-configured servers drift apart, releases depend on the one person who remembers the steps, and users report outages before anyone on the team notices.",
      "This article sets out the foundation we put in place so that environments can be rebuilt from code, releases are routine and problems are visible early.",
    ],
    sections: [
      {
        heading: "What the cloud actually provides",
        paragraphs: [
          "NIST Special Publication 800-145 defines cloud computing by five characteristics: on-demand self-service, broad network access, resource pooling, rapid elasticity and measured service. Renting a virtual machine and configuring it by hand uses very little of that. The value comes from describing infrastructure so it can be created, changed and removed automatically, and from watching what it costs.",
        ],
      },
      {
        heading: "Infrastructure as code",
        paragraphs: [
          "Networks, databases, compute, access policies and alerts are defined in version control, typically with Terraform, and reviewed like application code. Staging and production are built from the same modules with different parameters. Scheduled checks report drift between the code and what is really running.",
        ],
        points: [
          "Separate accounts or projects for each environment.",
          "Short-lived credentials for pipelines in place of stored long-lived keys.",
          "Secrets held in a managed secrets store, never in the repository.",
          "Least-privilege access, tagged resources and budget alerts.",
        ],
      },
      {
        heading: "One pipeline, one artefact",
        paragraphs: [
          "Every change runs tests and security checks, then produces a single versioned artefact that is promoted through the environments without being rebuilt. Rollouts are gradual where traffic justifies it, health checks decide whether to continue, and rollback is rehearsed. Database changes are made backward compatible so the previous version can still run.",
          "Recording how each artefact was built, along the lines of the SLSA framework, makes it possible to show where a release came from.",
        ],
      },
      {
        heading: "Observability and recovery",
        paragraphs: [
          "We instrument services for traces, metrics and logs, using OpenTelemetry so the data is not tied to one vendor. Alerts are based on what users experience, such as errors and latency, and each one links to a runbook.",
          "Availability targets are agreed as numbers with their consequences understood: 99.9% over a 30-day month allows about 43 minutes of unavailability. Recovery time and recovery point objectives are set per system, and restores are tested, because an untested backup is an assumption.",
        ],
      },
      {
        heading: "Measuring delivery",
        paragraphs: [
          "DORA's research describes five software delivery performance metrics, covering both throughput and instability. We take a baseline and follow the trend for each application.",
        ],
        points: [
          "Change lead time: from a committed change to running in production.",
          "Deployment frequency: how often changes are released.",
          "Failed deployment recovery time: how long it takes to recover from a bad release.",
          "Change fail rate: the share of deployments that need immediate intervention.",
          "Deployment rework rate: the share of deployments that are unplanned fixes caused by production incidents.",
        ],
        closing: ["The metrics are for improving a team's own system of work. Ranking teams against each other with them invites gaming."],
      },
    ],
    takeaways: [
      "Define environments as code so they can be reviewed and rebuilt.",
      "Build once and promote the same artefact, with a rehearsed way back.",
      "Have monitoring, alerts and tested restores in place before traffic moves.",
      "Track delivery performance over time and act on the trend.",
    ],
    capabilities: [
      { title: "Codified environments", description: "Matching staging and production built from version control." },
      { title: "Delivery pipeline", description: "Automated testing, deployment and rollback." },
      { title: "Observability", description: "Dashboards, alerts and runbooks." },
    ],
    technologies: ["AWS", "Azure", "Terraform", "Docker", "Kubernetes", "GitHub Actions", "OpenTelemetry", "Grafana"],
    services: ["cloud-solutions", "devops-engineering", "networking"],
    sources: [
      { label: "NIST SP 800-145, The NIST Definition of Cloud Computing", href: "https://csrc.nist.gov/pubs/sp/800/145/final" },
      { label: "DORA: software delivery performance metrics", href: "https://dora.dev/guides/dora-metrics/" },
      { label: "OpenTelemetry documentation", href: "https://opentelemetry.io/docs/" },
      { label: "SLSA: Supply-chain Levels for Software Artifacts", href: "https://slsa.dev/" },
    ],
  },
];

export const solutionCategories = Array.from(new Set(solutions.map((s) => s.category))) as SolutionCategory[];

export const getSolution = (slug: string) => solutions.find((solution) => solution.slug === slug);
