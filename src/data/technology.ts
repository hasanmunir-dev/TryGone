/**
 * Representative technologies, not a list of standalone services.
 * Every item needs exactly one icon: `logo` (an official mark) or `glyph` (a
 * descriptive symbol). Both are defined in technology-logos.ts, and TypeScript
 * rejects names that don't exist there.
 */
import {
  Activity,
  BrainCircuit,
  ClipboardCheck,
  Cloud,
  Database,
  PanelsTopLeft,
  Server,
  ShieldCheck,
  Smartphone,
  Webhook,
  Workflow,
  type LucideIcon,
} from "lucide-react";

import type { GlyphName, LogoName } from "@/data/technology-logos";

export type Technology = {
  name: string;
  /** Shown under the name where the target platform is useful. */
  platform?: "Mobile" | "Desktop" | "Cross-platform";
} & ({ logo: LogoName; glyph?: never } | { glyph: GlyphName; logo?: never });

export interface TechnologyCategory {
  id: string;
  category: string;
  icon: LucideIcon;
  summary: string;
  items: Technology[];
}

/** Categories are grouped into pillars, shown as headings in the category list. */
export const technologyStack: { pillar: string; categories: TechnologyCategory[] }[] = [
  {
    pillar: "Build",
    categories: [
      {
        id: "frontend",
        category: "Frontend",
        icon: PanelsTopLeft,
        summary: "Accessible, fast interfaces built from reusable components.",
        items: [
          { name: "React", logo: "react" },
          { name: "Next.js", logo: "nextjs" },
          { name: "Angular", logo: "angular" },
          { name: "Vue.js", logo: "vuejs" },
          { name: "Nuxt.js", logo: "nuxtjs" },
          { name: "Svelte", logo: "svelte" },
          { name: "TypeScript", logo: "typescript" },
          { name: "JavaScript", logo: "javascript" },
          { name: "Tailwind CSS", logo: "tailwind" },
        ],
      },
      {
        id: "backend",
        category: "Backend",
        icon: Server,
        summary: "APIs, services and business logic designed to stay maintainable.",
        items: [
          { name: "Node.js", logo: "nodejs" },
          { name: "Express.js", logo: "express" },
          { name: "NestJS", logo: "nestjs" },
          { name: "Python", logo: "python" },
          { name: "FastAPI", logo: "fastapi" },
          { name: "Django", logo: "django" },
          { name: "PHP", logo: "php" },
          { name: "Laravel", logo: "laravel" },
          { name: "Go", logo: "go" },
          { name: "Spring Boot", logo: "springboot" },
          { name: "ASP.NET Core", logo: "dotnet" },
        ],
      },
      {
        id: "application",
        category: "Mobile & Desktop",
        icon: Smartphone,
        summary: "Cross-platform mobile and desktop applications built for modern experiences.",
        items: [
          { name: "React Native", logo: "react", platform: "Mobile" },
          { name: "Flutter", logo: "flutter", platform: "Cross-platform" },
          { name: "Electron", logo: "electron", platform: "Desktop" },
          { name: "Tauri", logo: "tauri", platform: "Desktop" },
          { name: "Capacitor", logo: "capacitor", platform: "Mobile" },
          { name: ".NET MAUI", logo: "dotnet", platform: "Cross-platform" },
        ],
      },
      {
        id: "api",
        category: "API & Integration",
        icon: Webhook,
        summary: "Connected systems, API architecture and seamless integrations.",
        items: [
          { name: "REST API", glyph: "rest" },
          { name: "GraphQL", logo: "graphql" },
          { name: "Apollo GraphQL", logo: "apollographql" },
          { name: "gRPC", logo: "grpc" },
          { name: "WebSockets", glyph: "websocket" },
          { name: "Swagger / OpenAPI", logo: "swagger" },
        ],
      },
    ],
  },
  {
    pillar: "Data & Intelligence",
    categories: [
      {
        id: "databases",
        category: "Databases & Storage",
        icon: Database,
        summary: "Reliable data platforms, caching and storage solutions.",
        items: [
          { name: "PostgreSQL", logo: "postgresql" },
          { name: "MySQL", logo: "mysql" },
          { name: "MongoDB", logo: "mongodb" },
          { name: "SQLite", logo: "sqlite" },
          { name: "Supabase", logo: "supabase" },
          { name: "Firebase", logo: "firebase" },
          { name: "Redis", logo: "redis" },
          { name: "Elasticsearch", logo: "elasticsearch" },
          { name: "Prisma", logo: "prisma" },
          { name: "Drizzle ORM", logo: "drizzle" },
        ],
      },
      {
        id: "ai",
        category: "AI & Machine Learning",
        icon: BrainCircuit,
        summary: "Intelligent applications, model development and AI-powered automation.",
        items: [
          { name: "Python", logo: "python" },
          { name: "TensorFlow", logo: "tensorflow" },
          { name: "PyTorch", logo: "pytorch" },
          { name: "Scikit-learn", logo: "scikitlearn" },
          { name: "OpenCV", logo: "opencv" },
          { name: "OpenAI APIs", logo: "openai" },
          { name: "LangChain", logo: "langchain" },
          { name: "LangGraph", logo: "langgraph" },
          { name: "Hugging Face", logo: "huggingface" },
          { name: "Ollama", logo: "ollama" },
        ],
      },
    ],
  },
  {
    pillar: "Cloud & Operations",
    categories: [
      {
        id: "cloud",
        category: "Cloud & DevOps",
        icon: Cloud,
        summary: "Cloud platforms and delivery pipelines for scalable infrastructure.",
        items: [
          { name: "AWS", logo: "aws" },
          { name: "Azure", logo: "azure" },
          { name: "Google Cloud", logo: "googlecloud" },
          { name: "Docker", logo: "docker" },
          { name: "Kubernetes", logo: "kubernetes" },
          { name: "Vercel", logo: "vercel" },
          { name: "GitHub Actions", logo: "githubactions" },
          { name: "Cloudflare", logo: "cloudflare" },
          { name: "Nginx", logo: "nginx" },
        ],
      },
      {
        id: "infrastructure",
        category: "Infrastructure & Automation",
        icon: Workflow,
        summary: "Infrastructure provisioning, configuration and automated deployments.",
        items: [
          { name: "Terraform", logo: "terraform" },
          { name: "Ansible", logo: "ansible" },
          { name: "Jenkins", logo: "jenkins" },
          { name: "GitLab CI/CD", logo: "gitlab" },
          { name: "Helm", logo: "helm" },
        ],
      },
      {
        id: "monitoring",
        category: "Monitoring & Observability",
        icon: Activity,
        summary: "Application health, infrastructure metrics and operational visibility.",
        items: [
          { name: "Prometheus", logo: "prometheus" },
          { name: "Grafana", logo: "grafana" },
          { name: "Sentry", logo: "sentry" },
          { name: "Datadog", logo: "datadog" },
          { name: "ELK Stack", logo: "elastic" },
          { name: "OpenTelemetry", logo: "opentelemetry" },
        ],
      },
    ],
  },
  {
    pillar: "Security & Quality",
    categories: [
      {
        id: "security",
        category: "Cybersecurity & Networking",
        icon: ShieldCheck,
        summary: "Security operations, network visibility and infrastructure protection.",
        items: [
          { name: "Linux", logo: "linux" },
          { name: "Kali Linux", logo: "kalilinux" },
          { name: "Wireshark", logo: "wireshark" },
          { name: "Snort", logo: "snort" },
          { name: "Suricata", glyph: "ids" },
          { name: "Wazuh", glyph: "xdr" },
          { name: "SIEM Platforms", glyph: "siem" },
          { name: "Security Tooling", glyph: "shield" },
          { name: "Networking Technologies", glyph: "network" },
        ],
      },
      {
        id: "quality",
        category: "Quality Engineering",
        icon: ClipboardCheck,
        summary: "Automated and exploratory testing from API to browser.",
        items: [
          { name: "Playwright", logo: "playwright" },
          { name: "Cypress", logo: "cypress" },
          { name: "Selenium", logo: "selenium" },
          { name: "Appium", logo: "appium" },
          { name: "Jest", logo: "jest" },
          { name: "Vitest", logo: "vitest" },
          { name: "Postman", logo: "postman" },
          { name: "k6", logo: "k6" },
        ],
      },
    ],
  },
];
