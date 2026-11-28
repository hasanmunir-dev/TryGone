/*
 * The icon for every technology. Server-only: import it from Server Components so
 * the icon data never reaches the browser.
 */
import {
  Activity,
  ArrowLeftRight,
  Braces,
  Network,
  Radar,
  ScanEye,
  ShieldAlert,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import {
  siAngular,
  siAnsible,
  siApollographql,
  siAppium,
  siAstro,
  siCapacitor,
  siCloudflare,
  siCypress,
  siDatadog,
  siDjango,
  siDocker,
  siDotnet,
  siDrizzle,
  siElastic,
  siElasticsearch,
  siElectron,
  siExpress,
  siFastapi,
  siFirebase,
  siFlutter,
  siGithubactions,
  siGitlab,
  siGo,
  siGooglecloud,
  siGrafana,
  siGraphql,
  siHelm,
  siHuggingface,
  siJavascript,
  siJenkins,
  siJest,
  siK6,
  siKalilinux,
  siKeras,
  siKotlin,
  siKubernetes,
  siLangchain,
  siLanggraph,
  siLaravel,
  siLinux,
  siMongodb,
  siMysql,
  siNestjs,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siNuxt,
  siOllama,
  siOpencv,
  siOpentelemetry,
  siPhp,
  siPostgresql,
  siPostman,
  siPrisma,
  siPrometheus,
  siPython,
  siPytorch,
  siReact,
  siRedis,
  siScikitlearn,
  siSelenium,
  siSentry,
  siSnort,
  siSpring,
  siSqlite,
  siSupabase,
  siSvelte,
  siSwagger,
  siTailwindcss,
  siTauri,
  siTensorflow,
  siTerraform,
  siTypescript,
  siVercel,
  siVitest,
  siVuedotjs,
  siWireshark,
} from "simple-icons";

import { brandSvgs } from "@/data/brand-svgs";

/** Either a single-path mark with its brand colour, or full-colour SVG markup. */
export type Logo = { path: string; hex: string } | { viewBox: string; svg: string };

export const logos = {
  // Frontend
  react: siReact,
  nextjs: siNextdotjs,
  angular: siAngular,
  vuejs: siVuedotjs,
  nuxtjs: siNuxt,
  svelte: siSvelte,
  astro: siAstro,
  typescript: siTypescript,
  javascript: siJavascript,
  tailwind: siTailwindcss,

  // Backend
  nodejs: siNodedotjs,
  express: siExpress,
  nestjs: siNestjs,
  python: siPython,
  fastapi: siFastapi,
  django: siDjango,
  php: siPhp,
  laravel: siLaravel,
  go: siGo,
  springboot: siSpring,
  dotnet: siDotnet,

  // Application development
  flutter: siFlutter,
  kotlin: siKotlin,
  electron: siElectron,
  tauri: siTauri,
  capacitor: siCapacitor,

  // API and integration
  graphql: siGraphql,
  apollographql: siApollographql,
  grpc: brandSvgs.grpc,
  swagger: siSwagger,

  // Databases and storage
  postgresql: siPostgresql,
  mongodb: siMongodb,
  mysql: siMysql,
  supabase: siSupabase,
  firebase: siFirebase,
  redis: siRedis,
  elasticsearch: siElasticsearch,
  sqlite: siSqlite,
  prisma: siPrisma,
  drizzle: siDrizzle,

  // AI and machine learning
  tensorflow: siTensorflow,
  pytorch: siPytorch,
  openai: brandSvgs.openai,
  langchain: siLangchain,
  langgraph: siLanggraph,
  huggingface: siHuggingface,
  keras: siKeras,
  scikitlearn: siScikitlearn,
  ollama: siOllama,
  opencv: siOpencv,

  // Cloud, infrastructure and automation
  aws: brandSvgs.aws,
  azure: brandSvgs.azure,
  googlecloud: siGooglecloud,
  docker: siDocker,
  kubernetes: siKubernetes,
  vercel: siVercel,
  githubactions: siGithubactions,
  cloudflare: siCloudflare,
  nginx: siNginx,
  terraform: siTerraform,
  ansible: siAnsible,
  jenkins: siJenkins,
  gitlab: siGitlab,
  helm: siHelm,

  // Monitoring
  prometheus: siPrometheus,
  grafana: siGrafana,
  sentry: siSentry,
  datadog: siDatadog,
  elastic: siElastic,
  opentelemetry: siOpentelemetry,

  // Security and networking
  linux: siLinux,
  wireshark: siWireshark,
  kalilinux: siKalilinux,
  snort: siSnort,

  // Quality engineering
  playwright: brandSvgs.playwright,
  cypress: siCypress,
  selenium: siSelenium,
  postman: siPostman,
  jest: siJest,
  vitest: siVitest,
  appium: siAppium,
  k6: siK6,
} satisfies Record<string, Logo>;

/**
 * Descriptive symbols for entries that are a protocol or a kind of tooling, or
 * whose official mark we don't have. Never an imitation of a brand logo.
 */
export const glyphs = {
  rest: Braces,
  websocket: ArrowLeftRight,
  network: Network,
  shield: ShieldCheck,
  siem: Radar,
  xdr: ShieldAlert,
  ids: ScanEye,
  activity: Activity,
} satisfies Record<string, LucideIcon>;

export type LogoName = keyof typeof logos;
export type GlyphName = keyof typeof glyphs;
