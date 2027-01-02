import { projects } from "@/lib/projects";

const CANONICAL = "https://www.mitravya.com";
/** The public address. A leftover *.vercel.app value is ignored so search engines always see the real domain. */
function resolveSiteUrl() {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || "").trim().replace(/\/$/, "");
  if (!raw) return CANONICAL;
  try {
    return new URL(raw).hostname.endsWith(".vercel.app") ? CANONICAL : raw;
  } catch {
    return CANONICAL;
  }
}
/** Public contact address. Set NEXT_PUBLIC_CONTACT_EMAIL to a mitravya.com mailbox once that mailbox can receive mail. */
const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "Priyankameena4656@gmail.com";

export const site = {
  name: "Mitravya",
  legalName: "Mitravya",
  tagline: "Engineering fast, secure, search-ready web platforms.",
  description:
    "Mitravya is a product engineering studio founded by Priyanka Meena. We design and build custom web apps, SaaS products, portals and marketplaces with Next.js & Node.js — for clinics, restaurants, retail, real estate and any idea you bring. Fast, secure and built to rank on Google.",
  url: resolveSiteUrl(),
  locale: "en_US",
  email: contactEmail,
  emailHref: `mailto:${contactEmail}`,
  gmailHref:
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactEmail)}&su=Project%20Enquiry%20%E2%80%94%20Mitravya`,
  instagram: "https://www.instagram.com/mitra_vya/",
  instagramHandle: "@mitra_vya",
  location: { city: "Jaipur", region: "Rajasthan", country: "IN", countryName: "India" },
  founder: {
    name: "Priyanka Meena",
    image: "/images/priyanka-meena.webp",
    role: "Founder & Full-Stack Software Engineer",
    portfolio: "https://priyanka-meena-portfolio-xgl3.vercel.app/",
    linkedin: "https://www.linkedin.com/in/priyanka-meena-012939255/",
    github: "https://github.com/Priyanka-meena85",
  },
  keywords: [
    "Mitravya",
    "Mitravya web development",
    "custom web development",
    "custom web application development India",
    "clinic management software",
    "restaurant ordering system",
    "marketplace app development",
    "Next.js development agency",
    "Node.js developer India",
    "full-stack developer Jaipur",
    "SaaS development studio",
    "web application development",
    "technical SEO services",
    "Core Web Vitals optimization",
    "programmatic SEO",
    "Answer Engine Optimization",
    "PWA development",
    "Priyanka Meena",
  ],
};

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const learnNav = [
  { href: "/resources", label: "Resource Center", text: "Guides, playbooks and everything in one place", icon: "library" },
  { href: "/blog", label: "Blog", text: "Build stories, guides and engineering notes", icon: "pen" },
  { href: "/articles", label: "Articles", text: "In-depth guides on SEO, speed and security", icon: "book" },
  { href: "/work", label: "Case Studies", text: "How our demos and client products were built", icon: "briefcase" },
  { href: "/faq", label: "FAQ's", text: "Pricing, timelines and process answered", icon: "help" },
  { href: "/contact", label: "Support", text: "Talk to us — we reply within a day", icon: "life" },
] as const;

export const stats = [
  { value: 3, suffix: "", label: "Enterprise SaaS platforms we built features for", note: "Founder\u2019s work at JRS Innovation" },
  { value: projects.length, suffix: "+", label: "Client products & demos built", note: "Healthcare, marketplace, export, CRM, retail, PropTech" },
  { value: 50, suffix: "+", label: "Pages / day automated", note: "JSON-to-web SEO pipeline" },
  { value: 40, suffix: "%", label: "Organic visibility lift", note: "From automated technical SEO" },
];

/** Add a real name and photo (under /public/images) to a member once they have agreed to be shown. */
export type TeamMember = { role: string; name?: string; image?: string; text: string };

export const team: TeamMember[] = [
  { role: "Founder & Full-Stack Lead", name: "Priyanka Meena", image: "/images/priyanka-meena.webp", text: "Scopes every project, owns architecture and delivery." },
  { role: "Backend Engineer", name: "Kartik Pareek", image: "/images/kartik-pareek.webp", text: "APIs, databases, integrations and performance." },
  { role: "Security Engineer", text: "Access control, hardening, audits and incident readiness." },
  { role: "Social Media Manager", text: "Launch content, brand presence and growth after go-live." },
];

export const pedigree = [
  "Mitravya · Product Engineering Studio",
  "House of D’Seehra · Client Product",
  "DRDO · Applied Cryptography R&D",
  "GAIL (India) Ltd. · Anomaly Detection",
  "JRS Innovation · Enterprise SaaS",
];

export const testimonials = [
  {
    quote:
      "Priyanka is a dependable and thoughtful full-stack engineer who consistently brings a strong sense of ownership to her work.",
    name: "Karan Singh Rathore",
    role: "Software Developer, JRS Innovation",
  },
  {
    quote:
      "During her research internship at DRDO, Priyanka demonstrated exceptional technical acumen.",
    name: "Internship supervisor",
    role: "DRDO · Internship project review",
  },
  {
    quote:
      "Priyanka developed a robust water-consumption monitoring and anomaly detection system using Python and SQL.",
    name: "Engineering mentor",
    role: "GAIL (India) Limited · Trainee review",
  },
];

export const experience = [
  {
    role: "Full-Stack Software Engineering Intern",
    org: "JRS Innovation Pvt. Ltd.",
    period: "Feb 2026 – Present",
    place: "Jaipur, Rajasthan",
    points: [
      "Built REST APIs on Node.js/Express and Next.js (SSR/ISR) frontends across 3 live enterprise SaaS platforms.",
      "Raised Lighthouse Performance to 85+ with LCP under 2.5s and CLS under 0.1.",
      "Built a Node.js content automation pipeline (XML sitemaps, structured data, automated QA) publishing 50+ pages/day and driving a 40% organic traffic surge.",
      "Shipped internal analytics dashboards on the Google Search Console and Ahrefs APIs.",
    ],
  },
  {
    role: "Research & Development Intern",
    org: "DRDO — Defence Research & Development Organisation",
    period: "Jul 2025 – Sep 2025",
    place: "New Delhi",
    points: [
      "Prototyped a server-client telemetry module under simulated packet loss.",
      "Benchmarked AES-256, RSA and ECC for latency, throughput and key-exchange overhead; profiled socket I/O.",
    ],
  },
  {
    role: "Software Engineering Trainee",
    org: "GAIL (India) Limited",
    period: "May 2025 – Jul 2025",
    place: "Jaipur",
    points: [
      "Built a Python & SQL industrial water-consumption monitoring pipeline with statistical anomaly detection.",
      "Delivered near real-time sensor-leak flags and visual dashboards.",
    ],
  },
];

export const skills = {
  "Frontend": ["Next.js (App Router, SSR/ISR)", "React 19", "TypeScript", "Tailwind CSS", "PWA", "WCAG / ARIA"],
  "Backend": ["Node.js", "Express", "REST APIs", "MongoDB", "PostgreSQL / SQL", "Firebase"],
  "Security": ["JWT / OTP auth", "Role-based access", "Protection from forged requests", "Private-data access checks", "Applied cryptography"],
  "Growth & Delivery": ["Core Web Vitals", "Technical SEO", "AEO", "AI automation", "Vercel & Docker", "GitHub Actions CI"],
};

export const faqs = [
  {
    q: "What kind of projects does Mitravya take on?",
    a: "We build web products end-to-end: SaaS dashboards, multi-role portals (clinics, restaurants, marketplaces, rentals), e-commerce storefronts, and automated SEO/content pipelines. If it runs in a browser and needs to be fast, secure and discoverable, we can help.",
  },
  {
    q: "Which technologies do you use?",
    a: "Our core stack is Next.js, React and TypeScript on the frontend, Node.js/Express with MongoDB or PostgreSQL on the backend, and Vercel for deployment. We add Firebase, PWA support, WhatsApp automation and AI assistants where they solve a real problem.",
  },
  {
    q: "Will my website rank on Google?",
    a: "Every build ships with technical SEO built in: server-rendered pages, details Google can read and show in results, a sitemap, and pages built to load in under 2.5 seconds. Rankings also depend on content and competition, so we help you plan articles and landing pages too.",
  },
  {
    q: "How long does a project take?",
    a: "A marketing website typically takes 2–3 weeks. A multi-role web app or SaaS MVP usually takes 6–10 weeks. You get a clear timeline with milestones after the discovery call.",
  },
  {
    q: "How do we get started?",
    a: "Book a free 30-minute demo call. We'll walk through your goals, show relevant demos and client products, and send a scoped proposal within 48 hours.",
  },
];

/** Starting points and typical timelines, shown on the home and services pages. */
/** Markets we sell to. Used for structured data and the time-zone note on the contact page. */
export const markets = [
  { code: "US", name: "United States", tz: "America/New_York" },
  { code: "GB", name: "United Kingdom", tz: "Europe/London" },
  { code: "CA", name: "Canada", tz: "America/Toronto" },
  { code: "AU", name: "Australia", tz: "Australia/Sydney" },
  { code: "AE", name: "United Arab Emirates", tz: "Asia/Dubai" },
  { code: "SG", name: "Singapore", tz: "Asia/Singapore" },
] as const;

export const pricing = [
  { name: "Marketing website", price: "From USD 3,000", time: "2\u20133 weeks", text: "A fast, search-ready site for your business. The price depends on pages and features." },
  { name: "Web app or SaaS MVP", price: "Priced per milestone, from USD 8,000", time: "6\u201310 weeks", text: "Portals, stores and dashboards. You pay as each part is delivered." },
  { name: "Not sure yet?", price: "Free 30-minute call", time: "Proposal in 48 hours", text: "Tell us the problem and you get an itemised, fixed-price proposal." },
];

/** What happens after launch. Keep the length and monthly price out of here until they are decided. */
export const afterLaunch = [
  { title: "Included with every project", text: "A support window after launch to fix problems and answer questions." },
  { title: "Optional monthly plan", text: "Updates, monitoring, SEO content and new features." },
  { title: "Agreed before you start", text: "The support length and any monthly cost are written into your proposal." },
];

/**
 * One-tap contact. Set NEXT_PUBLIC_PHONE (e.g. +919876543210) and optionally NEXT_PUBLIC_WHATSAPP
 * (defaults to the phone). Until a number is configured the mobile bar falls back to Email / Book demo.
 */
const digits = (v?: string) => (v ?? "").replace(/\D/g, "");
const phoneDigits = digits(process.env.NEXT_PUBLIC_PHONE);
const waDigits = digits(process.env.NEXT_PUBLIC_WHATSAPP) || phoneDigits;
export const contactLinks = {
  phoneDisplay: process.env.NEXT_PUBLIC_PHONE?.trim() || "",
  telHref: phoneDigits ? `tel:+${phoneDigits}` : "",
  whatsappHref: waDigits ? `https://wa.me/${waDigits}?text=${encodeURIComponent("Hi, I want to enquire")}` : "",
};
