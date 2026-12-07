export type ProjectIconName = "stethoscope" | "handshake" | "factory" | "bot" | "utensils" | "glasses" | "building";

export type Project = {
  slug: string;
  name: string;
  title: string;
  category: "Healthcare" | "Marketplace" | "SEO & AEO" | "Automation" | "Hospitality" | "Retail" | "PropTech";
  icon: ProjectIconName;
  flagship?: boolean;
  year: string;
  summary: string;
  outcome: string;
  challenge: string;
  solution: string;
  decision: string;
  features: string[];
  metrics: { value: string; label: string }[];
  stack: string[];
  live?: string;
  /** Whether the external live site allows cross-origin iframe embedding */
  embeddable?: boolean;
  /** Local screenshot path under /public/projects used as card preview and embed backdrop */
  screenshot?: string;
  /** Built-in interactive visualization when there is no external web UI */
  preview?: "workflow";
  github?: string;
  /** two-stop gradient used for the 3D card art */
  hue: [string, string];
  relatedPost?: string;
};

export const projects: Project[] = [
  {
    slug: "aroclin",
    name: "AroClin",
    title: "AroClin — Multi-Speciality Clinic & OPD Portal",
    category: "Healthcare",
    icon: "stethoscope",
    flagship: true,
    year: "2026",
    summary:
      "A healthcare SaaS with five role-isolated portals, live OPD queues, WhatsApp booking confirmations and an offline-capable PWA.",
    outcome: "5 role-isolated portals (Patient, Doctor, Reception, TV Board, Admin) with live OPD queues and offline PWA.",
    challenge:
      "Clinics juggle walk-ins, phone bookings and doctor schedules on paper, while waiting rooms need a public queue screen that must never leak patient data.",
    solution:
      "A single platform with dedicated portals for each role: 1-tap symptom triage across 8 specialists, WhatsApp booking confirmations, a 24/7 AI receptionist with missed-call voice callback, and bilingual English/Hinglish flows.",
    decision:
      "Patient Firebase sessions are isolated from staff JWT/CSRF routes, so the waiting-room TV queue stays read-only and never exposes OPD patient PII.",
    features: [
      "1-tap symptom triage across 8 doctors",
      "Live OPD queue & waiting-room TV board",
      "WhatsApp booking confirmations",
      "24/7 AI receptionist & voice callback",
      "Bilingual English / Hinglish UX",
      "Installable offline PWA",
    ],
    metrics: [
      { value: "5", label: "Role-isolated portals" },
      { value: "8", label: "Specialists triaged" },
      { value: "24/7", label: "AI receptionist" },
    ],
    stack: ["Tailwind CSS", "JavaScript", "REST APIs", "Firebase Auth", "PWA", "AI", "WhatsApp Automation"],
    live: "https://arolin.vercel.app/",
    embeddable: false,
    screenshot: "/projects/aroclin.png",
    github: "https://github.com/Priyanka-meena85/aroclin",
    hue: ["#8b5cf6", "#22d3ee"],
    relatedPost: "multi-role-rbac-healthcare-portal",
  },
  {
    slug: "kaammitra",
    name: "KaamMitra",
    title: "KaamMitra — Bharat-First Service Marketplace",
    category: "Marketplace",
    icon: "handshake",
    flagship: true,
    year: "2026",
    summary:
      "A service marketplace connecting verified blue-collar professionals with local customers, with OTP-verified jobs and tamper-proof booking states.",
    outcome: "3-role RBAC marketplace with a server-enforced job lifecycle and dual-party OTP verification.",
    challenge:
      "Local service marketplaces suffer from fake completions and booking tampering — a customer or worker flipping a job status from the client side.",
    solution:
      "Customer, Worker and Admin portals on a JWT/OTP-secured API. Every job moves through a finite state machine (Requested → Assigned → Verified) with real-time notifications.",
    decision:
      "Job transitions are enforced server-side with strict resource-ownership checks instead of trusting client status flags — preventing IDOR booking tampering. Start and completion each need an OTP from both parties before settlement.",
    features: [
      "Customer, Worker & Admin portals",
      "JWT + OTP authentication",
      "Finite state-machine job lifecycle",
      "IDOR protection & audit log",
      "Real-time notifications",
      "Verified worker profiles",
    ],
    metrics: [
      { value: "3", label: "Role portals" },
      { value: "0", label: "Client-trusted state flags" },
      { value: "2×", label: "OTP checks per job" },
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT", "Tailwind CSS", "Vercel"],
    live: "https://kaammitra-blue.vercel.app/",
    embeddable: true,
    screenshot: "/projects/kaammitra.png",
    github: "https://github.com/Priyanka-meena85/kaammitra",
    hue: ["#8b5cf6", "#e9c46a"],
    relatedPost: "preventing-idor-with-server-side-state-machines",
  },
  {
    slug: "forgeflow",
    name: "ForgeFlow",
    title: "ForgeFlow — Industrial SEO & AEO Engine",
    category: "SEO & AEO",
    icon: "factory",
    flagship: true,
    year: "2026",
    summary:
      "An Answer Engine Optimization platform that turns dense machinery specs into AI-indexable structured content.",
    outcome: "8 automated QA gates and native JSON-LD emission across 7 heavy-industry taxonomies.",
    challenge:
      "Industrial catalogs are buried in PDFs and spec sheets, so neither Google nor AI answer engines can understand or cite them.",
    solution:
      "A Next.js engine that normalizes specs into structured pages with Product and FAQ JSON-LD, semantic HTML and an AEO console for editors.",
    decision:
      "Schema generation is gated behind 8 deterministic, closed-loop QA assertions, so invalid or incomplete structured data never reaches production.",
    features: [
      "7 heavy-industry taxonomies",
      "Product & FAQ JSON-LD emission",
      "8-gate closed-loop QA",
      "AEO editorial console",
      "Zero-CLS semantic layouts",
      "85+ Lighthouse budget",
    ],
    metrics: [
      { value: "8", label: "QA validation gates" },
      { value: "7", label: "Industry taxonomies" },
      { value: "85+", label: "Lighthouse budget" },
    ],
    stack: ["Next.js", "TypeScript", "JSON-LD", "AEO / SEO", "Closed-loop QA", "Vercel"],
    live: "https://forgeflow-three-khaki.vercel.app/",
    embeddable: false,
    screenshot: "/projects/forgeflow.png",
    github: "https://github.com/Priyanka-meena85/forgeflow",
    hue: ["#22d3ee", "#8b5cf6"],
    relatedPost: "answer-engine-optimization-guide",
  },
  {
    slug: "ai-content-automation",
    name: "AI Content Engine",
    title: "AI Content Automation Engine",
    category: "Automation",
    icon: "bot",
    flagship: true,
    year: "2026",
    summary:
      "A high-throughput Node.js worker pipeline that turns structured JSON into verified static pages with schema, sitemaps and link checks.",
    outcome: "50+ production pages published per day with a +40% lift in organic visibility.",
    challenge:
      "Publishing hundreds of SEO landing pages by hand is slow, inconsistent and error-prone — broken links and missing schema hurt rankings.",
    solution:
      "Node workers synthesize JSON datasets into static pages, inject Schema.org JSON-LD, atomically update XML sitemaps and validate every link before deploy.",
    decision:
      "Build-time JSON-to-static synthesis with zero runtime query overhead — pages are as fast as plain HTML and can't fail at request time.",
    features: [
      "JSON-to-static page synthesis",
      "Schema.org JSON-LD injection",
      "Atomic XML sitemap updates",
      "Pre-deploy link validation",
      "Automated QA scripts",
      "Zero runtime queries",
    ],
    metrics: [
      { value: "50+", label: "Pages / day" },
      { value: "+40%", label: "Organic growth" },
      { value: "0", label: "Runtime queries" },
    ],
    stack: ["Node.js", "JSON-LD", "XML Sitemaps", "QA Scripts", "SEO"],
    preview: "workflow",
    github: "https://github.com/Priyanka-meena85/auto-fill-json-data",
    hue: ["#e9c46a", "#8b5cf6"],
    relatedPost: "automating-50-seo-pages-a-day-with-nodejs",
  },
  {
    slug: "restonexa",
    name: "RestoNexa",
    title: "RestoNexa — Complete Restaurant OS",
    category: "Hospitality",
    icon: "utensils",
    year: "2026",
    summary:
      "A zero-commission restaurant operating system: geofenced QR ordering, kitchen display, inventory, loyalty and multi-branch reports.",
    outcome: "One PWA replacing ordering, KDS, stock, loyalty and reporting tools for restaurants.",
    challenge:
      "Restaurants pay heavy commissions to aggregators and run separate tools for ordering, kitchen, stock and loyalty.",
    solution:
      "QR table ordering with a 100m geofence lock, 1-tap waiter calls, a Kitchen Display System with 15-minute prep alerts, auto stock-outs, a loyalty stamp club, WhatsApp retention offers and multi-branch Z-reports.",
    decision:
      "A 100m Haversine geofence check on every table order stops remote prank orders without forcing guests to sign up.",
    features: [
      "Geofenced QR table ordering",
      "Kitchen Display System",
      "Auto stock-outs",
      "Loyalty stamp club",
      "WhatsApp retention offers",
      "Cash / UPI / Card reconciliation",
    ],
    metrics: [
      { value: "0%", label: "Commission" },
      { value: "100m", label: "Order geofence" },
      { value: "15 min", label: "KDS prep alerts" },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PWA", "Vercel"],
    live: "https://restrosutra-demo.vercel.app/",
    embeddable: false,
    screenshot: "/projects/restonexa.png",
    github: "https://github.com/Priyanka-meena85/restrosutra-demo",
    hue: ["#22d3ee", "#e9c46a"],
  },
  {
    slug: "the-optical-hub",
    name: "The Optical Hub",
    title: "The Optical Hub — Eyewear Store & Admin",
    category: "Retail",
    icon: "glasses",
    year: "2026",
    summary:
      "A full-stack eyewear store with virtual try-on, lens price calculator, prescription vault and an AI optical assistant.",
    outcome: "A complete storefront plus admin portal for an optical retail business.",
    challenge:
      "Optical stores need more than a catalog — customers want to try frames, understand lens pricing and store prescriptions.",
    solution:
      "A frames catalog with virtual try-on, a lens price calculator, an Rx Vault, repair desk, eye-test booking and a 24/7 AI optical assistant.",
    decision:
      "Lens pricing is modelled as composable options, so the calculator and admin catalog share one source of truth.",
    features: [
      "Frames catalog & virtual try-on",
      "Lens price calculator",
      "Rx prescription vault",
      "Repair desk",
      "Eye-test booking",
      "24/7 AI assistant",
    ],
    metrics: [
      { value: "6", label: "Customer modules" },
      { value: "24/7", label: "AI assistant" },
      { value: "1", label: "Unified admin" },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    live: "https://theopticalhub.vercel.app/",
    embeddable: true,
    screenshot: "/projects/the-optical-hub.png",
    github: "https://github.com/Priyanka-meena85/THE-OPTICAL-HUB",
    hue: ["#8b5cf6", "#22d3ee"],
  },
  {
    slug: "rentmitraa",
    name: "RentMitraa",
    title: "RentMitraa — Verified Zero-Brokerage Rentals",
    category: "PropTech",
    icon: "building",
    year: "2026",
    summary:
      "A zero-brokerage home and shop rental platform for Delhi-NCR with locality search, scorecards, token lock and digital agreements.",
    outcome: "Search-to-agreement rental flow with tenant and agent portals.",
    challenge:
      "Renters in Delhi-NCR pay heavy brokerage and struggle to compare listings or trust that a property is still available.",
    solution:
      "Multi-filter locality search, property and scorecard comparison, a ₹2,000 instant token lock, 24-hour digital agreements, and separate Tenant and Agent portals.",
    decision:
      "A refundable token lock reserves a listing instantly, removing the double-booking problem common in offline rentals.",
    features: [
      "Multi-filter locality search",
      "Property scorecard comparison",
      "₹2,000 instant token lock",
      "24-hour digital agreements",
      "Tenant & Agent portals",
      "Zero brokerage",
    ],
    metrics: [
      { value: "0", label: "Brokerage" },
      { value: "24h", label: "Digital agreement" },
      { value: "2", label: "Role portals" },
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "Node.js"],
    live: "https://rentmitra-ruby.vercel.app/",
    embeddable: true,
    screenshot: "/projects/rentmitraa.png",
    github: "https://github.com/Priyanka-meena85/rentmitra",
    hue: ["#e9c46a", "#22d3ee"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
