import { photos } from "@/data/images";

export const heroSlides = [
  {
    id: "digital",
    label: "Digital Engineering",
    title: "Engineering Digital Experiences That Move Business Forward.",
    description:
      "We design, build, and scale digital products that solve real problems, simplify complexity, and create lasting value.",
    image: photos.heroTeam,
    primary: { label: "Explore Our Services", href: "/services" },
    secondary: { label: "Let's Talk", href: "/contact" },
  },
  {
    id: "ai",
    label: "AI & Innovation",
    title: "Turn Intelligent Ideas Into Real-World Solutions.",
    description:
      "From AI-powered applications to intelligent automation, we help businesses unlock new possibilities through emerging technologies.",
    image: photos.heroCircuit,
    primary: { label: "Explore AI Solutions", href: "/services/artificial-intelligence" },
    secondary: { label: "Start a Conversation", href: "/contact?service=artificial-intelligence" },
  },
  {
    id: "cloud",
    label: "Cloud & Infrastructure",
    title: "Build Resilient. Scale Confidently.",
    description:
      "Modernize infrastructure, strengthen security, and accelerate delivery with reliable cloud, DevOps, and networking solutions.",
    image: photos.heroServers,
    primary: { label: "Discover Our Capabilities", href: "/services#cloud-infrastructure" },
    secondary: { label: "Let's Talk", href: "/contact?service=cloud-solutions" },
  },
  {
    id: "software",
    label: "Software Development",
    title: "Your Vision. Our Engineering. Real Impact.",
    description:
      "From concept to deployment, we turn complex business requirements into reliable, scalable software.",
    image: photos.heroCode,
    primary: { label: "Our Solutions", href: "/solutions" },
    secondary: { label: "Discuss Your Project", href: "/contact?service=custom-software-development" },
  },
];

export type HeroSlide = (typeof heroSlides)[number];
