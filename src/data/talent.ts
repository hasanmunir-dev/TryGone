import { Award, BriefcaseBusiness, Presentation, Users } from "lucide-react";

/** Everything here mirrors what talent.trygone.com publishes. Don't add programmes it doesn't offer. */
export const talentFeatures = [
  {
    icon: BriefcaseBusiness,
    title: "Internships & Opportunities",
    description: "Gain practical experience through structured internships and opportunities to contribute to real projects.",
  },
  {
    icon: Presentation,
    title: "Workshops & Learning",
    description: "Develop practical and professional skills through interactive workshops and hands-on learning.",
  },
  {
    icon: Users,
    title: "Mentorship & Guidance",
    description: "Learn from experienced individuals through feedback, guidance, and collaborative development.",
  },
  {
    icon: Award,
    title: "Certifications & Skill Development",
    description: "Demonstrate your capabilities through skill evaluations, mock interviews, and certifications.",
  },
];

export const talentOfferings = [
  { name: "Internships", description: "Structured practical experiences where learners contribute to real projects." },
  { name: "Mentorship", description: "Learn from experienced individuals who provide guidance and feedback." },
  { name: "Workshops", description: "Interactive sessions focused on practical and professional skills." },
  { name: "Certifications", description: "Recognition of demonstrated learning and evaluated achievements." },
  { name: "Mock Interviews", description: "Prepare for professional interviews through practice and constructive feedback." },
  { name: "Skill Evaluations", description: "Understand your strengths and identify areas for improvement." },
];

export const talentPhilosophy = ["Learn", "Build", "Prove", "Grow"] as const;

export const talentJourney = ["Discover", "Learn", "Apply", "Demonstrate", "Advance"] as const;
