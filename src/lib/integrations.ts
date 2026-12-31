export type IntegrationIcon = "message" | "shield" | "card" | "database" | "chart" | "cloud" | "pin" | "cpu" | "plug";

export type IntegrationGroup = {
  id: string;
  name: string;
  short: string;
  icon: IntegrationIcon;
  description: string;
  items: { name: string; text: string }[];
  /** projects that already use this */
  seenIn: string[];
};

export const integrationGroups: IntegrationGroup[] = [
  {
    id: "whatsapp-ai",
    name: "WhatsApp & AI",
    short: "Confirmations, offers, AI assistants and callbacks",
    icon: "message",
    description: "Reach customers where they already are, and answer them around the clock.",
    items: [
      { name: "WhatsApp automation", text: "Booking confirmations, reminders and retention offers." },
      { name: "AI receptionist & assistants", text: "24/7 answers for patients, diners or shoppers." },
      { name: "Missed-call voice callback", text: "Call people back instead of losing them." },
      { name: "Bilingual flows", text: "English and Hinglish interfaces." },
    ],
    seenIn: ["aroclin", "restonexa", "the-optical-hub"],
  },
  {
    id: "auth-security",
    name: "Auth & Security",
    short: "Firebase, JWT, OTP, roles and hardening",
    icon: "shield",
    description: "Sign-in and permissions designed so that private data stays private.",
    items: [
      { name: "Firebase Auth", text: "Fast, managed sign-in for patients and customers." },
      { name: "JWT & OTP login", text: "Token sessions and one-time passwords." },
      { name: "Role-based access", text: "Separate portals and permissions per role." },
      { name: "Private-data protection", text: "People can only open their own records, and changes are logged." },
    ],
    seenIn: ["aroclin", "kaammitra"],
  },
  {
    id: "payments",
    name: "Payments & Billing",
    short: "UPI, cards, token locks and reconciliation",
    icon: "card",
    description: "Take money safely and know exactly where every rupee went.",
    items: [
      { name: "UPI, card & cash reconciliation", text: "Daily Z-reports across payment modes." },
      { name: "Token locks & escrow-style flows", text: "Reserve now, settle after verification." },
      { name: "Invoices & receipts", text: "Branded, downloadable and audit-ready." },
      { name: "Multi-branch reports", text: "Compare outlets in one dashboard." },
    ],
    seenIn: ["restonexa", "rentmitraa", "kaammitra"],
  },
  {
    id: "data",
    name: "Databases & Storage",
    short: "MongoDB, PostgreSQL, Firebase and file storage",
    icon: "database",
    description: "The right database for the job, modelled so it scales.",
    items: [
      { name: "MongoDB", text: "Flexible documents for fast-moving products." },
      { name: "PostgreSQL / SQL", text: "Relational data, reporting and analytics." },
      { name: "Firebase", text: "Real-time data and managed auth." },
      { name: "Image & file storage", text: "Uploads, media libraries and exports." },
    ],
    seenIn: ["kaammitra", "aroclin"],
  },
  {
    id: "seo",
    name: "SEO & Analytics",
    short: "Search Console, Ahrefs, rich results and sitemaps",
    icon: "chart",
    description: "Be found on Google and in AI answers — and measure it.",
    items: [
      { name: "Google Search Console API", text: "Impressions, clicks and indexing in your dashboard." },
      { name: "Ahrefs API", text: "Keyword and backlink data alongside your pages." },
      { name: "Rich search results", text: "Product, FAQ and article details Google can show." },
      { name: "XML sitemaps & indexing", text: "Atomic updates with link checks before deploy." },
    ],
    seenIn: ["forgeflow", "ai-content-automation"],
  },
  {
    id: "cloud",
    name: "Cloud & DevOps",
    short: "Vercel, Docker, CI/CD and Linux",
    icon: "cloud",
    description: "Reliable releases and hosting without drama.",
    items: [
      { name: "Vercel deployments", text: "Preview links for every change and instant rollbacks." },
      { name: "Docker", text: "Consistent environments from laptop to server." },
      { name: "GitHub Actions CI/CD", text: "Automated tests and safe releases." },
      { name: "Linux servers", text: "Self-hosted options when you need them." },
    ],
    seenIn: ["ai-content-automation", "forgeflow"],
  },
  {
    id: "realtime",
    name: "Location & Real-time",
    short: "Geofencing, live queues, notifications and offline PWA",
    icon: "pin",
    description: "Experiences that react instantly and keep working offline.",
    items: [
      { name: "Geofencing", text: "Radius checks so only on-site users can order." },
      { name: "Live queues & boards", text: "Waiting-room and kitchen displays that update instantly." },
      { name: "Real-time notifications", text: "Status updates for customers and staff." },
      { name: "Offline-ready PWA", text: "Installable apps that survive patchy internet." },
    ],
    seenIn: ["restonexa", "aroclin", "kaammitra"],
  },
  {
    id: "sensors",
    name: "Sensors & Telemetry",
    short: "Sensor data, anomaly detection and secure sockets",
    icon: "cpu",
    description: "Turn machine data into alerts and decisions.",
    items: [
      { name: "Sensor data pipelines", text: "Python and SQL pipelines with dashboards." },
      { name: "Anomaly detection", text: "Statistical flags for leaks and outliers." },
      { name: "Secure telemetry", text: "Encrypted client-server links tested under packet loss." },
      { name: "CSV / Excel import-export", text: "Bring data in and take reports out." },
    ],
    seenIn: ["forgeflow"],
  },
  {
    id: "apis",
    name: "Your Existing Tools",
    short: "REST APIs, webhooks, CRM, ERP, email and SMS",
    icon: "plug",
    description: "If it has an API, we can connect it. If it doesn't, we'll find another way.",
    items: [
      { name: "REST APIs & webhooks", text: "Clean, documented endpoints for any system." },
      { name: "CRM, ERP & accounting", text: "Sync leads, orders and invoices." },
      { name: "Email & SMS gateways", text: "Transactional messages and alerts." },
      { name: "Custom connectors", text: "Bespoke bridges to legacy software." },
    ],
    seenIn: [],
  },
];

export const getIntegration = (id: string) => integrationGroups.find((g) => g.id === id);
