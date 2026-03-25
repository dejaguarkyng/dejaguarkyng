export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  role: string;
  tags: string[];
  highlights: string[];
  details: string[];
  icon: string;
}

export const projects: Project[] = [
  {
    slug: "edufreed",
    title: "EduFreed",
    tagline: "School management SaaS for African schools.",
    description:
      "A hosted school management platform built to replace paper, Excel, WhatsApp workflows, and abandoned school software. Schools do not host their own infrastructure — we manage the platform, uptime, and backend.",
    role: "Core Technical Architect & Product Builder",
    tags: ["SaaS", "Education", "Multi-Portal", "Platform"],
    icon: "M12 14l9-5-9-5-9 5 9 5z M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z",
    highlights: [
      "Multi-portal platform: admins, teachers, students, parents",
      "Fully hosted — schools never touch infrastructure",
      "Replaces paper, Excel, and WhatsApp-based school workflows",
      "Real SaaS product in active development",
    ],
    details: [
      "Designed multi-tenant architecture supporting isolated school environments",
      "Built role-based access control across four distinct user portals",
      "Implemented attendance, grading, and communication modules",
      "Architected for scale across multiple African countries",
    ],
  },
  {
    slug: "verisync",
    title: "VeriSync",
    tagline: "Certificate minting and verification platform.",
    description:
      "A credential verification system born from the EduFreed ecosystem. Schools mint certificates, students can print them, and employers can verify their authenticity.",
    role: "System Architect",
    tags: ["Verification", "Credentials", "Trust", "Education"],
    icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
    highlights: [
      "Schools mint digital certificates",
      "Students can print verified certificates",
      "Employers verify credentials instantly",
      "Tamper-resistant verification pipeline",
    ],
    details: [
      "Built certificate generation engine with unique identifiers",
      "Designed verification API for third-party employer access",
      "Integrated with EduFreed's student and school data layer",
      "Implemented audit trail for all certificate operations",
    ],
  },
  {
    slug: "marcedivault",
    title: "MarcediVault",
    tagline: "Custodial wallet infrastructure and embedded approval widget.",
    description:
      "A custodial wallet system designed for applications like EduFreed or third-party platforms. Includes backend wallet management, transaction approval flows, balance and transaction history APIs, and an embeddable secure widget.",
    role: "Lead Engineer & Architect",
    tags: ["Web3", "Wallet", "Infrastructure", "SDK"],
    icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",
    highlights: [
      "Backend wallet management with approval flows",
      "Balance + transaction history APIs",
      "Embeddable secure widget (MetaMask / Paystack-style popup)",
      "JavaScript SDK: marcedi.js",
    ],
    details: [
      "Designed custodial key management architecture",
      "Built transaction approval and signing pipeline",
      "Created embeddable widget for third-party integration",
      "Developed marcedi.js SDK for developer-friendly integration",
      "ZeroSight Protocol integrated for key encryption",
    ],
  },
  {
    slug: "zerosight-protocol",
    title: "ZeroSight Protocol (ZSP)",
    tagline: "Server-side cryptographic engine for key protection and authentication.",
    description:
      "A backend-only cryptographic engine that encrypts wallet private keys on the server using PIN-based AES encryption with unique salts per user/session. No PIN is stored. No cryptographic operations happen on the frontend.",
    role: "Protocol Designer & Engineer",
    tags: ["Cryptography", "Security", "Authentication", "Protocol"],
    icon: "M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4",
    highlights: [
      "PIN-based AES encryption with unique salts",
      "Zero PIN storage — server never holds plaintext PINs",
      "All cryptographic operations server-side only",
      "Session management + trusted device support",
      "Dual OTP recovery: SMS + Email",
    ],
    details: [
      "Designed zero-knowledge-inspired key protection protocol",
      "Implemented per-user salt generation and key derivation",
      "Built session management with trusted device fingerprinting",
      "Created dual-channel OTP recovery flow (SMS + Email)",
      "Extending into full Web2 + crypto unified authentication system",
      "Already integrated into MarcediVault",
    ],
  },
  {
    slug: "tokenated",
    title: "Tokenated",
    tagline: "Multi-chain NFT and creative commerce ecosystem.",
    description:
      "A full creative and NFT marketplace ecosystem spanning Ethereum, Solana, Polygon, BNB, Base, and Lisk. Features escrow-backed payments, dispute resolution, smart-contract enforcement, royalties, and real-time analytics.",
    role: "Technical Co-Founder & Lead Engineer",
    tags: ["Multi-Chain", "NFT", "Marketplace", "DeFi", "Escrow"],
    icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
    highlights: [
      "6 chains: Ethereum, Solana, Polygon, BNB, Base, Lisk",
      "Escrow-backed payments + dispute resolution",
      "Smart-contract enforcement + royalties",
      "Blockchain-powered artist hiring system",
      "$TOKN token: 1.2B supply — payments, staking, governance",
    ],
    details: [
      "Architected multi-chain abstraction layer",
      "Designed escrow smart contracts for creator-brand agreements",
      "Built dispute resolution engine with on-chain evidence",
      "Implemented royalty distribution and tracking system",
      "Created real-time analytics dashboard",
      "Planning RWA (real-world asset) integration",
    ],
  },
  {
    slug: "ggras",
    title: "Ghana Gaming Revenue Assurance System",
    tagline: "National-scale revenue monitoring and compliance platform.",
    description:
      "A national-level monitoring platform designed for regulators to verify real gaming revenue, detect tampering, ensure compliance, and preserve player privacy. Direct engagement with the Gaming Commission and national stakeholders.",
    role: "Technical Lead & System Architect",
    tags: ["Government", "Compliance", "Audit", "Privacy", "Blockchain"],
    icon: "M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3",
    highlights: [
      "Append-only event stores for tamper detection",
      "Permissioned ledger with Merkle root logging",
      "Pseudonymous player identifiers",
      "Privacy controls: auditability without exposing PII",
      "Multi-country rollout potential",
    ],
    details: [
      "Designed append-only event store architecture",
      "Implemented Merkle root logging for integrity verification",
      "Built pseudonymous identity layer for player privacy",
      "Created regulator dashboard with real-time revenue monitoring",
      "Engaging directly with Gaming Commission and stakeholders",
      "Architecture supports multi-country deployment",
    ],
  },
];
