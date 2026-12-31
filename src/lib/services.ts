export type Service = {
  id: string;
  title: string;
  short: string;
  description: string;
  deliverables: string[];
  icon: "layers" | "server" | "gauge" | "search" | "bot" | "shield" | "sparkles";
};

export const services: Service[] = [
  {
    id: "custom",
    title: "Custom Web Development",
    short: "Got a unique idea? We design and build it from scratch.",
    description:
      "You are not limited to the products we have already built. Tell us the problem and we will design, build and launch a web product made for your business — from a booking system or internal tool to a full SaaS platform.",
    deliverables: ["Discovery & scoping call", "Tailor-made design", "Full-stack build", "Launch & training", "Ongoing support"],
    icon: "sparkles",
  },
  {
    id: "web-apps",
    title: "Full-Stack Web Apps & SaaS",
    short: "Production-grade Next.js and Node.js platforms, built end-to-end.",
    description:
      "From the database schema to the last pixel: multi-role portals, dashboards and SaaS MVPs built with Next.js, React, Node.js and MongoDB/PostgreSQL — the same tools our founder uses on enterprise SaaS platforms at JRS Innovation.",
    deliverables: ["Product architecture", "Next.js SSR/ISR frontend", "REST APIs", "Admin dashboards", "Vercel deployment"],
    icon: "layers",
  },
  {
    id: "seo",
    title: "Technical SEO & Programmatic Content",
    short: "Websites engineered to be found — on Google and in AI answers.",
    description:
      "We make your pages easy for Google and AI assistants to read, find and recommend, and set up automated publishing when you need many landing pages.",
    deliverables: ["SEO audit", "Rich search results setup", "Programmatic landing pages", "Sitemaps & indexing", "Search Console setup"],
    icon: "search",
  },
  {
    id: "performance",
    title: "Performance & Core Web Vitals",
    short: "Sub-2.5s loads that keep visitors and lift rankings.",
    description:
      "We audit and rebuild slow pages with server rendering, smart caching, image optimization and zero-layout-shift layouts to hit LCP < 2.5s and CLS < 0.1.",
    deliverables: ["Lighthouse audit", "Rendering strategy", "Caching & CDN", "Image pipeline", "Performance budget"],
    icon: "gauge",
  },
  {
    id: "apis",
    title: "APIs, Integrations & Backends",
    short: "Reliable APIs, auth and workflows your business can trust.",
    description:
      "RESTful APIs, JWT/OAuth/OTP authentication, role-based access, state-machine workflows, payments and WhatsApp integrations — designed for correctness under real-world load.",
    deliverables: ["API design", "Sign-in & staff permissions", "Workflow engines", "Third-party integrations", "Documentation"],
    icon: "server",
  },
  {
    id: "ai",
    title: "AI Assistants & Automation",
    short: "AI receptionists, assistants and pipelines that save hours.",
    description:
      "24/7 AI receptionists, product assistants, WhatsApp automation and data pipelines that remove repetitive work from your team.",
    deliverables: ["AI chat assistants", "WhatsApp automation", "Content pipelines", "Data dashboards", "Workflow automation"],
    icon: "bot",
  },
  {
    id: "security",
    title: "Security Hardening",
    short: "Defence-grade thinking applied to your product.",
    description:
      "Informed by cryptography R&D at DRDO: we check that people only see their own data, close the gaps attackers use, and keep a record of who changed what.",
    deliverables: ["Security review", "Access-control fixes", "Audit logging", "Session hardening", "Remediation report"],
    icon: "shield",
  },
];

export const process = [
  { step: "01", title: "Discover", text: "A free demo call to understand your business, users and goals. You get a scoped proposal within 48 hours." },
  { step: "02", title: "Design", text: "Information architecture, SEO keyword map and a high-fidelity interface you approve before we write code." },
  { step: "03", title: "Build", text: "Weekly demos on a live preview URL. Clean, typed code with security and performance budgets from day one." },
  { step: "04", title: "Launch & Grow", text: "Deployment, Search Console, analytics and a content plan — then ongoing support as you scale." },
];
