/**
 * Search keywords. Search engines weigh page titles, descriptions and content far
 * more than the keywords tag, so keep these accurate rather than exhaustive.
 * Only describe services TryGone offers.
 */
export const coreKeywords = [
  "TryGone",
  "software engineering company",
  "custom software development",
  "digital engineering",
  "AI development",
  "cybersecurity services",
  "cloud solutions",
  "DevOps services",
];

export const pageKeywords = {
  home: [
    "technology company",
    "web application development",
    "mobile app development",
    "machine learning",
    "software quality assurance",
    "networking services",
    "IoT development",
    "software house",
    "remote-first technology company",
  ],
  about: ["about TryGone", "engineering culture", "technology talent", "software delivery approach"],
  services: ["IT services", "software development services", "technology consulting", "security operations center", "test automation"],
  solutions: ["software solutions", "case studies", "healthcare software", "fintech software", "enterprise software", "AI automation"],
  industries: [
    "healthcare technology",
    "fintech development",
    "e-learning platforms",
    "e-commerce development",
    "logistics software",
    "real estate software",
    "manufacturing IoT",
    "SaaS development",
  ],
  careers: ["internships", "software internships", "tech careers", "workshops", "mentorship", "certifications", "mock interviews", "skill evaluations"],
  contact: ["contact TryGone", "hire software developers", "project inquiry", "software development quote"],
  insights: ["technology insights", "software engineering blog", "cybersecurity articles", "cloud and DevOps articles", "AI articles"],
} satisfies Record<string, string[]>;

export const serviceKeywords: Record<string, string[]> = {
  "custom-software-development": ["custom software development company", "web application development", "mobile application development", "enterprise software", "API development", "system integration", "UI/UX engineering"],
  "artificial-intelligence": ["artificial intelligence services", "AI agents", "LLM integration", "AI automation", "AI consulting", "AI-powered applications"],
  "machine-learning-data": ["machine learning services", "predictive analytics", "data engineering", "model deployment", "data processing"],
  cybersecurity: ["cybersecurity consulting", "application security", "infrastructure security", "security assessment", "security monitoring"],
  "security-operations-center": ["SOC services", "security operations center", "threat detection", "SIEM integration", "incident response", "log management"],
  "devops-engineering": ["DevOps engineering", "CI/CD pipelines", "infrastructure as code", "Kubernetes", "containerization", "deployment automation"],
  "cloud-solutions": ["cloud architecture", "cloud migration", "AWS", "Microsoft Azure", "Google Cloud", "infrastructure optimization"],
  "software-quality-assurance": ["software testing services", "QA services", "automation testing", "API testing", "performance testing", "regression testing"],
  networking: ["network architecture", "network configuration", "network monitoring", "network security", "infrastructure connectivity"],
  "internet-of-things": ["IoT development", "connected devices", "device integration", "IoT data processing", "smart monitoring"],
};
