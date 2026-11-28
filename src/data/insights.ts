import { siteConfig } from "@/config/site";
import { photos } from "@/data/images";
import type { Insight } from "@/types/content";

/**
 * Published articles, in display order: the first one is the lead story on the
 * home page and on /insights.
 *
 * Keep them factual. Don't add client stories, statistics or company news that
 * can't be verified. Update `publishedAt` for new entries.
 */
export const insights: Insight[] = [
  {
    slug: "choosing-where-ai-belongs",
    category: "Artificial Intelligence",
    title: "Choosing Where AI Belongs in Your Product",
    excerpt: "Start with the task and the cost of being wrong, then decide whether a model is the right tool.",
    image: photos.heroCircuit,
    publishedAt: "2026-11-28",
    services: ["artificial-intelligence", "machine-learning-data"],
    intro: [
      "Most teams no longer ask whether artificial intelligence can do something impressive. They ask where it should go in their own product, and that is a harder question. A demonstration takes an afternoon. A feature people rely on has to cope with strange inputs, wrong answers, running costs and the day a model provider changes something.",
      "The good news is that choosing well does not require deep research knowledge. It requires being specific about the job, honest about mistakes and willing to measure before believing.",
    ],
    sections: [
      {
        heading: "Describe the task without mentioning AI",
        paragraphs: [
          "A useful AI feature is attached to a job someone already needs done. Write that job down in one or two sentences: who does it today, what they start with, what they produce and how anyone can tell it was done well.",
          "If the description only makes sense with the word “AI” in it, keep going. “Add an AI assistant” is not a task. “Help support staff find the relevant policy while a customer is waiting” is. The second version tells you what to build, what data it needs and how to judge the result.",
        ],
      },
      {
        heading: "Price the mistakes",
        paragraphs: [
          "Language models can be wrong while sounding certain, and other kinds of model are wrong at some rate too. Before writing code, decide what a wrong answer costs and who pays for it.",
        ],
        points: [
          "Can a person check the output faster than they could produce it themselves?",
          "Is the action reversible, or does it send money, delete data or contact a customer?",
          "What should the system do when it is unsure or has no good answer?",
          "Would an error be noticed immediately, or only weeks later?",
        ],
        closing: [
          "Tasks where checking is cheap and errors are reversible are good places to start. Drafting a reply that a person edits is very different from sending it automatically.",
        ],
      },
      {
        heading: "Try the plain solution first",
        paragraphs: [
          "Some problems that look like intelligence problems are search, form design or business rules. A clearer search page, a better template or a short list of conditions may solve most of the need, with behavior that is predictable and easy to test.",
          "Build that baseline, or at least describe it. A model then has to earn its place by doing something the simple approach cannot. This also gives you something to fall back on when the model is unavailable.",
        ],
      },
      {
        heading: "Build an evaluation set early",
        paragraphs: [
          "Collect real examples of the task, including the awkward ones: incomplete requests, mixed languages, contradictory documents and questions that should be refused. For each, write down what an acceptable result looks like.",
          "Run every prompt change, model change and data change against the same set. Without it, improvement is a feeling and regressions go unnoticed. With it, you can compare a cheaper model with a larger one and choose on evidence.",
        ],
      },
      {
        heading: "Limit what the model can touch",
        paragraphs: [
          "Treat model output as untrusted input. This matters most when a model reads content written by other people, such as emails, web pages or uploaded files, because that content can contain instructions designed to steer it. This is usually called prompt injection, and careful prompting alone does not reliably prevent it.",
          "Reduce the damage a steered model could do. Give it only the tools and records the task needs, apply the same permission checks you would apply to the user, validate structured output before acting on it and ask for human confirmation before anything consequential.",
        ],
      },
      {
        heading: "Plan to operate it",
        paragraphs: ["A model-backed feature needs ongoing attention, much like any other production service."],
        points: [
          "Record inputs, outputs and decisions in a way that respects privacy",
          "Set limits on cost, request rate and response time",
          "Give users an easy way to report a bad answer",
          "Decide what data may be sent to an external provider, and check their terms",
          "Re-run the evaluation set on a schedule, not only when you change something",
        ],
      },
    ],
    takeaways: [
      "Define the job and the measure of success before choosing a model.",
      "Start where checking is cheap and mistakes can be undone.",
      "Keep an evaluation set and treat model output as untrusted.",
    ],
  },
  {
    slug: "software-that-stays-easy-to-change",
    category: "Software Engineering",
    title: "Building Software That Stays Easy to Change",
    excerpt: "Maintainability is mostly a series of small decisions about boundaries, names, tests and upkeep.",
    image: photos.codeCloseup,
    publishedAt: "2026-11-28",
    services: ["custom-software-development", "software-quality-assurance"],
    intro: [
      "Software rarely becomes difficult in a single step. It happens gradually: a shortcut here, a duplicated rule there, a dependency nobody wants to upgrade. Eventually a small request takes a week, and nobody can say exactly why.",
      "Systems that stay workable are not the ones with the most elaborate architecture. They are the ones where a person can find the right place, understand it and change it with reasonable confidence.",
    ],
    sections: [
      {
        heading: "Draw boundaries around change",
        paragraphs: [
          "Group code by the reason it changes. Pricing rules, user permissions and email delivery tend to change at different times and for different people, so they deserve separate homes.",
          "A useful test is to imagine a likely request and count the places you would need to edit. If one rule lives in one place, updating it is a small job. If it is repeated across screens, scheduled jobs and reports, every change becomes a search, and one copy is usually missed.",
        ],
      },
      {
        heading: "Keep the core independent of the edges",
        paragraphs: [
          "Frameworks, databases and third-party services are replaced more often than the rules of your business. Let the code that expresses those rules depend on as little of the outside world as practical.",
          "This does not require layers for their own sake. It means a payment calculation should be testable without a web server, and switching an email provider should not require editing order processing.",
        ],
      },
      {
        heading: "Make the common path obvious",
        paragraphs: ["A new contributor should be able to run the project, find a feature and ship a small fix without a guided tour."],
        points: [
          "One documented command to set up and run the project",
          "Names that match the words the business actually uses",
          "Consistent structure, so the second feature looks like the first",
          "Comments that explain why a choice was made, not what each line does",
        ],
      },
      {
        heading: "Test behavior that matters",
        paragraphs: [
          "Start with the journeys people depend on: signing in, paying, saving their work. Tests that describe behavior survive refactoring and catch real breakage. Tests that mirror internal structure often have to be rewritten with every change, which discourages improvement.",
          "A test suite also needs to be trusted. If a test fails randomly, fix it or remove it quickly. A team that learns to ignore red results has lost the protection the tests were meant to give.",
        ],
      },
      {
        heading: "Write down the decisions",
        paragraphs: [
          "Months later, nobody remembers why a particular database or approach was chosen. A short decision record helps: the context, the options considered, the choice and what it costs. A few paragraphs stored beside the code is enough.",
          "When circumstances change, the record shows whether the original reasoning still holds, so the team can revisit a decision without guessing or arguing from memory.",
        ],
      },
      {
        heading: "Pay for upkeep as you go",
        paragraphs: [
          "Dependencies left untouched for years become a large, risky migration. Small, regular updates are easier to review and to reverse. The same is true of cleanup: remove unused features and dead code, because everything that remains must be read, tested and secured.",
          "Reserve some capacity for this in normal planning. Maintenance that waits for a special project tends to wait too long.",
        ],
      },
    ],
    takeaways: [
      "Put each business rule in one place and keep it independent of tools.",
      "Make setup, structure and naming predictable for the next person.",
      "Update, test and tidy in small steps rather than large rescues.",
    ],
  },
  {
    slug: "security-basics-before-new-tools",
    category: "Cybersecurity",
    title: "Security Basics Worth Finishing Before Buying New Tools",
    excerpt: "Access, updates, backups and logs: unglamorous work that closes many common gaps.",
    image: photos.circuitTraces,
    publishedAt: "2026-11-28",
    services: ["cybersecurity", "security-operations-center"],
    intro: [
      "It is tempting to answer a security worry with a new product. Tools can help, but they work best on top of fundamentals. A monitoring platform cannot protect an account that has no second factor, and a scanner does not install the patches it recommends.",
      "The work below is not glamorous. It is worth finishing because it addresses routes attackers use again and again: stolen credentials, unpatched software and recovery plans that fail when needed.",
    ],
    sections: [
      {
        heading: "Know what you have",
        paragraphs: [
          "You cannot protect systems you have forgotten. List your servers, cloud accounts, domains, devices, applications and the third-party services that hold your data. Give each an owner.",
          "A simple spreadsheet is a fine start if somebody keeps it current. Pay particular attention to anything reachable from the internet, including old test environments that were never switched off.",
        ],
      },
      {
        heading: "Control who can get in",
        paragraphs: ["Identity is often the most direct route into an organization, so tighten it first."],
        points: [
          "Require multi-factor authentication, preferring phishing-resistant methods such as passkeys or security keys",
          "Use a password manager so every account has a unique password",
          "Grant the least access each role needs, and review it regularly",
          "Remove accounts promptly when people leave or change roles",
          "Keep administrator accounts separate from everyday accounts",
        ],
      },
      {
        heading: "Keep software current",
        paragraphs: [
          "Turn on automatic updates where you reasonably can. For systems that need testing first, set a routine and a deadline, and move faster for flaws that are being actively exploited or that affect internet-facing systems.",
          "Include the parts that are easy to miss: network equipment, plugins, container images and the libraries your own applications depend on. If a product no longer receives security updates, plan its replacement.",
        ],
      },
      {
        heading: "Make recovery real",
        paragraphs: [
          "A backup is only useful if it can be restored. A common guideline is to keep at least three copies of important data, on two different kinds of storage, with one kept elsewhere. At least one copy should be offline or immutable, so that someone who compromises your network cannot also delete it.",
          "Practice restoring on a schedule. Measure how long it takes and what turns out to be missing, such as configuration, encryption keys or the instructions themselves.",
        ],
      },
      {
        heading: "Collect the logs you would want later",
        paragraphs: [
          "Imagine you discover an intrusion next month. You would want to know which account was used, when, from where and what it touched. Check that the logs needed to answer those questions exist.",
          "Gather sign-ins, administrator actions and security events in one place, keep clocks synchronized, retain records long enough to investigate, and restrict who can change or delete them.",
        ],
      },
      {
        heading: "Decide what happens on a bad day",
        paragraphs: [
          "Write a short incident plan before you need it: who to call, who can take a system offline, how to communicate if email is unavailable and which legal or customer notifications may apply. Walk through one scenario with the people involved. Gaps are much cheaper to find in a meeting than during an incident.",
        ],
      },
    ],
    takeaways: [
      "Inventory your systems and give each one an owner.",
      "Strengthen sign-in, patch on a routine and test your restores.",
      "Keep useful logs and agree an incident plan in advance.",
    ],
  },
  {
    slug: "first-delivery-pipeline",
    category: "Cloud & DevOps",
    title: "What a First Delivery Pipeline Should Do",
    excerpt: "A small pipeline that builds, tests and deploys the same artifact beats an ambitious one nobody trusts.",
    image: photos.heroServers,
    publishedAt: "2026-11-28",
    services: ["devops-engineering", "cloud-solutions"],
    intro: [
      "When releases depend on one person following a checklist from memory, every deployment carries avoidable risk. A delivery pipeline replaces those steps with an automated, visible and repeatable path from a code change to a running system.",
      "The first version does not need to be sophisticated. It needs to be dependable enough that nobody wants to go around it.",
    ],
    sections: [
      {
        heading: "Run on every change",
        paragraphs: [
          "Start a build for each proposed change, before it is merged. Install dependencies from a lock file so the result does not depend on when the build happened to run, then compile and run the fastest checks first: formatting, static analysis and unit tests.",
          "Failures should be quick and readable. If people have to dig through pages of output to learn what broke, they will start rerunning jobs and hoping.",
        ],
      },
      {
        heading: "Build once, deploy that",
        paragraphs: [
          "Produce one versioned artifact per change, such as a container image or a packaged release, and promote it from testing to production. Rebuilding at each stage makes it harder to know that what you tested is what you shipped.",
          "Keep configuration outside the artifact. The same package should run in every environment, with addresses, feature settings and credentials supplied at deployment time.",
        ],
      },
      {
        heading: "Handle secrets deliberately",
        paragraphs: ["Pipelines often hold powerful credentials, which makes them an attractive target."],
        points: [
          "Never commit secrets to the repository",
          "Use the secret store provided by your platform, and short-lived credentials where it supports them",
          "Give each stage only the permissions it needs",
          "Prevent untrusted contributions from running with production access",
          "Rotate anything that may have been exposed",
        ],
      },
      {
        heading: "Plan database changes",
        paragraphs: [
          "Application code is easy to replace; data is not. Make schema changes compatible with both the old and new versions of the application where you can. A common approach is to add the new structure first, move the code and data across, and remove the old structure in a later release.",
          "This keeps a rollback possible and avoids requiring every part of the system to change at the same instant.",
        ],
      },
      {
        heading: "Know the way back",
        paragraphs: [
          "Decide how to roll back before the first production release, and try it. Redeploying the previous artifact is often the simplest option. For larger changes, releasing to a small share of users first, or hiding a feature behind a switch, limits how many people a problem reaches.",
        ],
      },
      {
        heading: "Watch what happens after deployment",
        paragraphs: [
          "A successful deployment command is not proof of a working release. Add a health check, watch error rates and response times, and make it clear which version is running.",
          "Once these basics are trusted, extend the pipeline in response to real pain: dependency scanning, preview environments or performance tests. Each addition should answer a problem you have, not one you read about.",
        ],
      },
    ],
    takeaways: [
      "Automate build and test for every change, with clear failures.",
      "Promote one artifact and keep configuration and secrets outside it.",
      "Have a tested way back before you need it.",
    ],
  },
  {
    slug: "evaluating-new-technology",
    category: "Technology Trends",
    title: "A Practical Way to Evaluate New Technology",
    excerpt: "Separate interest from adoption with clear criteria, a bounded trial and an honest view of the cost.",
    image: photos.laptopGlow,
    publishedAt: "2026-11-28",
    services: ["custom-software-development", "artificial-intelligence"],
    intro: [
      "New tools arrive constantly, and many are genuinely good. The difficulty is that being good in general is not the same as being right for your system, your team and the next few years.",
      "A light, consistent evaluation protects against two expensive habits: adopting something because it is exciting, and rejecting it because it is unfamiliar.",
    ],
    sections: [
      {
        heading: "Name the problem first",
        paragraphs: [
          "Write down the limitation you have today in concrete terms: builds that take too long, a report that cannot be produced, a class of bug that keeps returning. If a candidate does not address it, curiosity is a fine reason to experiment but a weak reason to migrate.",
          "Also state what happens if you change nothing. Sometimes the current inconvenience costs far less than the move.",
        ],
      },
      {
        heading: "Agree the criteria before you look",
        paragraphs: [
          "Decide what matters while you are still neutral. Otherwise the criteria drift toward whatever the favorite option happens to do well. Choose a handful, such as performance for your workload, ease of operation, security, integration with what you run and the skills your team already has.",
        ],
      },
      {
        heading: "Look past the introduction",
        paragraphs: ["Getting-started guides show the easiest path. Spend time on the parts that matter later."],
        points: [
          "How are breaking changes announced and managed?",
          "Who maintains it, and how are security reports handled?",
          "What does the license allow, and has it changed before?",
          "How do you debug it when something goes wrong in production?",
          "Are the limitations documented openly?",
        ],
      },
      {
        heading: "Count the full cost",
        paragraphs: [
          "License or subscription fees are often the visible part. Add learning time, migration work, running two systems during the transition, monitoring, support and hiring. Usage-based pricing deserves a realistic estimate at the volume you expect, not at trial volume.",
          "Then consider the cost of leaving. Standard formats and clear boundaries in your own code make a future change far more manageable.",
        ],
      },
      {
        heading: "Run a bounded trial",
        paragraphs: [
          "Pick a contained but real piece of work. Set a time limit, name the person responsible and agree what result would lead you to continue, stop or investigate further. Include the unpleasant tasks, such as upgrading, restoring data and handling failure.",
          "A trial that is allowed to end in “no” is useful. One that quietly turns into production without a decision is how unwanted dependencies accumulate.",
        ],
      },
      {
        heading: "Record the decision",
        paragraphs: [
          "Summarize what you tested, what you found and why you chose as you did. Note what would make you reconsider. The record helps new colleagues understand the choice and saves the team from repeating the same evaluation a year later.",
        ],
      },
    ],
    takeaways: [
      "Start from a real problem and fixed criteria.",
      "Assess operations, licensing and exit cost, not only features.",
      "Trial with a deadline and write down the outcome.",
    ],
  },
  {
    slug: "learn-build-prove-grow",
    category: "Company Updates",
    title: "Learn, Build, Prove, Grow: How We Think About Talent",
    excerpt: "The ideas behind the TryGone talent platform, and the ways students and emerging professionals can take part.",
    image: photos.pairProgramming,
    publishedAt: "2026-11-28",
    services: ["custom-software-development", "software-quality-assurance"],
    link: { label: "Explore the talent platform", href: siteConfig.talentUrl },
    intro: [
      "Starting out in technology can feel circular. Opportunities ask for experience, and experience needs an opportunity. Courses help, but finishing one does not always show what a person can do.",
      "The TryGone talent platform is built around a simple sequence: Learn, Build, Prove, Grow. It is a way of connecting study with practice, and practice with something you can point to.",
    ],
    sections: [
      {
        heading: "Learn",
        paragraphs: [
          "Workshops are interactive sessions focused on practical and professional skills. The aim is to work with an idea, not only hear about it.",
          "Technical ability matters, and so do the habits around it: explaining a decision, asking a clear question and receiving feedback without taking it personally. These can be practiced like any other skill.",
        ],
      },
      {
        heading: "Build",
        paragraphs: [
          "Internships are structured practical experiences where learners contribute to real projects. Real work has constraints that exercises tend to leave out: unclear requirements, existing code, other people’s priorities and the need to finish.",
          "Mentorship sits alongside this. Learning from experienced individuals who provide guidance and feedback can shorten the distance between an attempt and a better one.",
        ],
      },
      {
        heading: "Prove",
        paragraphs: ["Showing what you can do is its own step. The platform offers several ways to approach it."],
        points: [
          "Skill evaluations help you understand your strengths and identify areas for improvement",
          "Mock interviews give practice and constructive feedback before a real one",
          "Certifications recognize demonstrated learning and evaluated achievements",
        ],
      },
      {
        heading: "Grow",
        paragraphs: [
          "Growth is rarely a straight line. The platform describes the journey as Discover, Learn, Apply, Demonstrate and Advance, and it is normal to move back and forth between those stages.",
          "Someone may discover an interest through a workshop, apply it on a project, find a gap and return to learning. That is progress, not a setback.",
        ],
      },
      {
        heading: "How to get the most from it",
        paragraphs: ["A few habits help in any program, here or elsewhere."],
        points: [
          "Choose one direction for a while instead of sampling everything at once",
          "Keep a record of what you built, why you made your choices and what you would change",
          "Ask for specific feedback, then show how you used it",
          "Share what you learn, because explaining it exposes what you have not yet understood",
        ],
        closing: [
          "Current opportunities, workshops and application details are published on the talent platform, which is the best place to see what is open.",
        ],
      },
    ],
    takeaways: [
      "Connect learning to real practice and visible evidence.",
      "Use mentorship, evaluations and mock interviews to find gaps early.",
      "Expect to revisit stages as your interests and skills develop.",
    ],
  },
  {
    slug: "useful-code-review",
    category: "Engineering Insights",
    title: "Code Review That Helps the Whole Team",
    excerpt: "Smaller changes, clearer context and kinder comments make review worth the time.",
    image: photos.developers,
    publishedAt: "2026-11-28",
    services: ["custom-software-development", "software-quality-assurance"],
    intro: [
      "Code review can catch defects, spread knowledge and keep a codebase coherent. It can also become a queue where changes wait for days, or a place where people argue about spacing while a design problem slips through.",
      "The difference usually comes from a few working agreements that are easy to describe and take some discipline to keep.",
    ],
    sections: [
      {
        heading: "Keep changes small",
        paragraphs: [
          "A reviewer can reason carefully about a focused change. A very large one invites skimming and a quick approval. Split work so that each change has a single purpose: separate a refactoring from the new behavior it makes possible.",
          "Small changes also merge sooner, conflict less and are easier to reverse if something goes wrong.",
        ],
      },
      {
        heading: "Give the reviewer context",
        paragraphs: ["A few sentences from the author can save a long exchange."],
        points: [
          "What problem does this solve?",
          "Why was this approach chosen over the obvious alternative?",
          "How was it tested?",
          "Where would you like particular attention?",
        ],
        closing: ["Authors should read their own change first. Many small problems are visible as soon as you look at the work as a reviewer would."],
      },
      {
        heading: "Review in order of consequence",
        paragraphs: [
          "Start with whether the change should exist and whether the design fits. Then check correctness, including error cases, permissions and data handling. Look at tests, and then at readability.",
          "Working in this order avoids polishing the details of an approach that needs to be reconsidered.",
        ],
      },
      {
        heading: "Automate what can be automated",
        paragraphs: [
          "Formatting, simple style rules, type errors and known risky patterns should be reported by tools before a person looks. This saves attention for judgment, and removes a source of needless friction between colleagues.",
        ],
      },
      {
        heading: "Write comments people can use",
        paragraphs: [
          "Comment on the code, not the person. Explain the concern and, where you can, suggest a direction. Say whether a point must be addressed or is optional, so the author is not left guessing.",
          "Ask when you do not understand. A question often reveals either a gap in your knowledge or something in the code that will confuse the next reader too. Mention what is done well; it shows which patterns are worth repeating.",
        ],
      },
      {
        heading: "Agree how fast review happens",
        paragraphs: [
          "Set a shared expectation for the first response, such as within one working day. Waiting is costly because authors switch to other work and lose context. If a discussion goes back and forth several times, talk directly and record the conclusion on the change.",
        ],
      },
    ],
    takeaways: [
      "Send focused changes with enough context to judge them.",
      "Let tools handle style so people can examine design and risk.",
      "Be clear, respectful and timely.",
    ],
  },
];
