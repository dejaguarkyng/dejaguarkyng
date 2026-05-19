import {
  BrainCircuit,
  Braces,
  Boxes,
  Code2,
  Container,
  Cpu,
  Database,
  GitBranch,
  Github,
  Globe2,
  Layers3,
  Linkedin,
  Mail,
  Network,
  Server,
  ShieldCheck,
  Terminal,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type NavLink = {
  label: string;
  href: string;
  section: string;
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  image: string;
  logo?: string;
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  description: string;
};

export type Tool = {
  name: string;
  level: "Advanced" | "Expert" | "Builder";
  icon: LucideIcon;
};

export type Principle = {
  title: string;
  text: string;
};

export type Social = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home", section: "home" },
  { label: "About", href: "#about", section: "about" },
  { label: "Projects", href: "#projects", section: "projects" },
  { label: "Experience", href: "#experience", section: "experience" },
  { label: "Tools", href: "#tools", section: "tools" },
  { label: "Contact", href: "#contact", section: "contact" },
];

export const projects: Project[] = [
  {
    title: "Jungle Grid",
    description: "AI workload execution layer for developers and agents.",
    tags: ["AI/ML", "GPU", "CLOUD"],
    image: "/assets/project-jungle-ai.png",
    logo: "/assets/jungle-grid-logo.png",
  },
  {
    title: "MarcediVault",
    description: "Custodial Web3 wallet infrastructure with encrypted key management.",
    tags: ["WEB3", "SECURITY", "SDK"],
    image: "/assets/project-predator-ops.png",
    logo: "/assets/marcedivault-logo.png",
  },
  {
    title: "Tokenated",
    description:
      "Multi-chain NFT marketplace and creator collaboration ecosystem with escrow, royalties, and Web3 marketplace flows.",
    tags: ["NFT", "MULTI-CHAIN", "CREATOR"],
    image: "/assets/project-synaptic-flow.png",
    logo: "/assets/tokenated-logo.svg",
  },
  {
    title: "VeriSync",
    description: "Certificate creation, minting, and verification platform for schools and employers.",
    tags: ["CERTIFICATES", "BLOCKCHAIN", "SAAS"],
    image: "/assets/project-verde-automate.png",
  },
  {
    title: "Counter",
    description: "AI negotiation representative for salaries, purchases, refunds, and deals.",
    tags: ["AI AGENT", "MOBILE", "NEGOTIATION"],
    image: "/assets/project-synaptic-flow.png",
    logo: "/assets/counter-logo.png",
  },
  {
    title: "Kickly",
    description:
      "Gaming tournament platform for eFootball-style competitions, organizer tools, rankings, chat, and community events.",
    tags: ["GAMING", "TOURNAMENTS", "COMMUNITY"],
    image: "/assets/project-verde-automate.png",
    logo: "/assets/kickly-logo.png",
  },
];

export const experiences: Experience[] = [
  {
    role: "Founder & Lead Architect",
    company: "Jungle Grid",
    period: "2025 - Present",
    description:
      "Leading the architecture and product direction for an AI workload execution layer that helps developers and agents run inference, training, fine-tuning, and batch workloads without managing GPU infrastructure directly.",
  },
  {
    role: "Product & Systems Engineer",
    company: "Tokenated",
    period: "Product Build",
    description:
      "Contributed to the product and technical infrastructure of a multi-chain NFT marketplace and creator collaboration ecosystem, with work across marketplace flows, escrow-backed transactions, creator tooling, royalties, and Web3 user experiences.",
  },
  {
    role: "Full-stack / Infrastructure Engineer",
    company: "GRAS",
    period: "Infrastructure Build",
    description:
      "Worked across backend, frontend, deployment, and infrastructure for GRAS, including Next.js, AdonisJS, PostgreSQL, MongoDB, Nginx, PM2, staging/production environments, CSP configuration, and operator integration workflows.",
  },
  {
    role: "Founder / Product Engineer",
    company: "EduFreed",
    period: "Product Build",
    description:
      "Led the creation of an education-focused platform for student access, school workflows, digital records, and academic management, with a focus on practical tools for institutions and learners.",
  },
  {
    role: "Founder / Product Engineer",
    company: "VeriSync",
    period: "Product Build",
    description:
      "Designed a certificate management and verification platform that allows schools to issue certificates, students to access or print them, and employers to verify authenticity.",
  },
  {
    role: "Founder / Web3 Infrastructure Engineer",
    company: "MarcediVault",
    period: "Infrastructure Build",
    description:
      "Architected a custodial Web3 wallet infrastructure system covering wallet generation, encrypted private key storage, balance retrieval, transaction history, SDK integration, and secure wallet approval flows.",
  },
  {
    role: "Protocol Architect",
    company: "ZeroSight Protocol",
    period: "Protocol Build",
    description:
      "Designed a backend-only cryptographic security layer for authentication and secret management, using PIN-based encryption, AES, salts, trusted device sessions, and recovery flows without storing user PINs.",
  },
  {
    role: "SDK / Embedded Systems Engineer",
    company: "marcedi.js",
    period: "SDK Build",
    description:
      "Created the JavaScript SDK and embeddable wallet widget for MarcediVault, enabling third-party apps to connect wallet functionality, display wallet information, and trigger secure transaction approval flows.",
  },
  {
    role: "Founder / Product Strategist",
    company: "Xentrius Ltd",
    period: "2026 - Present",
    description:
      "Overseeing a bootstrapped product studio focused on developer tools, gaming/community products, Web3 infrastructure, and student technology platforms.",
  },
  {
    role: "Founder / AI Product Designer",
    company: "Counter",
    period: "Product Design",
    description:
      "Shaping an AI negotiation assistant for salary discussions, purchases, rent, refunds, freelance rates, supplier deals, and other high-stakes money conversations.",
  },
  {
    role: "Founder / Product Lead",
    company: "Kickly",
    period: "Product Direction",
    description:
      "Developing the product direction for a gaming tournament platform focused on eFootball-style competitions, paid and free tournament entry, organizer tools, rankings, chat, and community-driven events.",
  },
  {
    role: "Founder / Community Initiator",
    company: "CampusForge / Student Tech Community",
    period: "Community Build",
    description:
      "Organizing a student technology community model centered on peer mentorship, interschool competitions, project squads, challenges, leaderboards, and practical developer growth.",
  },
];

export const tools: Tool[] = [
  { name: "TypeScript", level: "Expert", icon: Braces },
  { name: "JavaScript", level: "Expert", icon: Code2 },
  { name: "React", level: "Expert", icon: Layers3 },
  { name: "Next.js", level: "Expert", icon: Zap },
  { name: "Node.js", level: "Expert", icon: Server },
  { name: "MongoDB", level: "Advanced", icon: Database },
  { name: "PostgreSQL", level: "Advanced", icon: Database },
  { name: "Docker", level: "Advanced", icon: Container },
  { name: "Redis", level: "Advanced", icon: Boxes },
  { name: "Tailwind CSS", level: "Expert", icon: Workflow },
  { name: "Git", level: "Expert", icon: GitBranch },
  { name: "Linux", level: "Builder", icon: Terminal },
];

export const principles: Principle[] = [
  {
    title: "Execution over noise.",
    text: "I care more about shipping useful systems than sounding impressive.",
  },
  {
    title: "Systems first.",
    text: "Good products are not just interfaces. They are reliable workflows, state, logs, retries, and user trust.",
  },
  {
    title: "Build with teeth.",
    text: "Every product should have a sharp reason to exist.",
  },
];

export const stats = [
  { value: "5+", label: "Major Products", icon: Cpu },
  { value: "150+", label: "Early Users", icon: Globe2 },
  { value: "10+", label: "Infra Workflows Built", icon: Network },
  { value: "100%", label: "Founder-Led Execution", icon: ShieldCheck },
];

export const socials: Social[] = [
  { label: "GitHub", href: "https://github.com/dejaguarkyng", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: Linkedin },
  { label: "Email", href: "mailto:deinvinciblekyng.1@gmail.com", icon: Mail },
];

export const focusItems = ["Backend Systems", "Secure Infrastructure", "Scalable Platforms"];
export const coreWeapons = ["Curious Mind", "Relentless Execution"];
export const heroBadges = [
  { label: "Signal", value: "Founder Mode", icon: BrainCircuit },
  { label: "Systems", value: "Online", icon: Cpu },
  { label: "Instinct", value: "Sharp", icon: Zap },
];
