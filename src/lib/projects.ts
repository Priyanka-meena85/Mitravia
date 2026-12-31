export type ProjectIconName = "stethoscope" | "handshake" | "factory" | "bot" | "utensils" | "glasses" | "building" | "graduation" | "sparkles" | "briefcase" | "globe" | "code";

export type Project = {
  slug: string;
  name: string;
  title: string;
  category:
    | "Healthcare" | "Marketplace" | "Export & Trade" | "SEO & AEO" | "Automation" | "Education & Community"
    | "CRM" | "Hospitality" | "Food & Bakery" | "Retail" | "Beauty & Wellness" | "PropTech";
  icon: ProjectIconName;
  flagship?: boolean;
  /** "client" = built for and used by a real client. Anything else is a Mitravya demo project. */
  kind?: "client";
  /** Public name of the client, shown on client products. */
  clientName?: string;
  /** One-line description of the client, shown in client stories. */
  clientType?: string;
  /** Plain-language "What we built" line. Client projects with this set appear in the homepage client stories. */
  built?: string;
  /** "What changed": a real, client-approved result. Leave unset until there is one. */
  result?: string;
  /** Fill in only with a quote the client has approved in writing. */
  clientQuote?: { text: string; by: string; role: string };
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
    screenshot: "/projects/aroclin.webp",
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
    outcome: "A marketplace with separate access for three roles, where both sides confirm each job with a one-time code.",
    challenge:
      "Local service marketplaces suffer from fake completions and booking tampering — a customer or worker flipping a job status from the client side.",
    solution:
      "Customer, Worker and Admin portals on a JWT/OTP-secured API. Every job moves through a finite state machine (Requested → Assigned → Verified) with real-time notifications.",
    decision:
      "Job transitions are enforced server-side with strict resource-ownership checks instead of trusting client status flags — so nobody can change another person's booking. Start and completion each need an OTP from both parties before settlement.",
    features: [
      "Customer, Worker & Admin portals",
      "JWT + OTP authentication",
      "Finite state-machine job lifecycle",
      "Booking tamper protection & audit log",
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
    screenshot: "/projects/kaammitra.webp",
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
    outcome: "8 automated quality checks and search-ready product details across 7 heavy-industry categories.",
    challenge:
      "Industrial catalogs are buried in PDFs and spec sheets, so neither Google nor AI answer engines can understand or cite them.",
    solution:
      "A Next.js engine that normalizes specs into structured pages with product and FAQ details search engines can read, clean page structure and an AEO console for editors.",
    decision:
      "Schema generation is gated behind 8 deterministic, closed-loop QA assertions, so invalid or incomplete structured data never reaches production.",
    features: [
      "7 heavy-industry taxonomies",
      "Product & FAQ details for search results",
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
    stack: ["Next.js", "TypeScript", "Structured data", "AEO / SEO", "Closed-loop QA", "Vercel"],
    live: "https://forgeflow-three-khaki.vercel.app/",
    embeddable: false,
    screenshot: "/projects/forgeflow.webp",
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
      "Node workers synthesize JSON datasets into static pages, add search-ready page details, atomically update XML sitemaps and validate every link before deploy.",
    decision:
      "Build-time JSON-to-static synthesis with zero runtime query overhead — pages are as fast as plain HTML and can't fail at request time.",
    features: [
      "JSON-to-static page synthesis",
      "Search-ready page details",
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
    stack: ["Node.js", "Structured data", "XML Sitemaps", "QA Scripts", "SEO"],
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
    screenshot: "/projects/restonexa.webp",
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
    screenshot: "/projects/the-optical-hub.webp",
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
    screenshot: "/projects/rentmitraa.webp",
    github: "https://github.com/Priyanka-meena85/rentmitra",
    hue: ["#e9c46a", "#22d3ee"],
  },
  {
    slug: "padavo",
    name: "Padavo",
    title: "Padavo — Milestone Tracking & Payment Release for Export Houses",
    category: "Export & Trade",
    icon: "factory",
    year: "2026",
    summary:
      "A milestone-tracking SaaS for Indian export houses: factory staff upload photo proof, overseas buyers sign off, and approval releases bank-wire details.",
    outcome: "Shop-floor photo proof connected to buyer sign-off and faster overseas payments, with no buyer login required.",
    challenge:
      "Exporters chase foreign buyers for advance and balance payments because buyers cannot see real production progress.",
    solution:
      "Milestone tranches per purchase order, a zero-login buyer tracking page with one-tap approval, and a WhatsApp 'Floor Mode' where staff send photo proof with offline sync.",
    decision:
      "Buyers approve through a shareable link instead of an account, and shop-floor staff work through WhatsApp, so adoption needs no training.",
    features: [
      "Milestone tranche setup per PO (e.g. 30/40/30)",
      "Zero-login buyer tracking page with approval stamp",
      "WhatsApp Floor Mode with photo compression and offline queue",
      "Hindi voice notes with AI translation",
      "Cluster presets with QC checklists",
      "Exporter dashboard and ROI calculator",
    ],
    metrics: [
      { value: "3", label: "Role flows (exporter, buyer, floor)" },
      { value: "30s", label: "Photo proof upload" },
      { value: "0", label: "Buyer logins needed" },
    ],
    stack: ["Web app", "WhatsApp workflow", "Vercel"],
    live: "https://padavo.vercel.app/",
    screenshot: "/projects/padavo.webp",
    hue: ["#8b5cf6", "#22d3ee"],
  },
  {
    slug: "house-of-dseehra",
    name: "House of D\u2019Seehra",
    title: "House of D\u2019Seehra \u2014 Ethnic Wear Store with Checkout, Try-On & Supplier Portal",
    category: "Retail",
    kind: "client",
    clientName: "House of D\u2019Seehra",
    clientType: "Women\u2019s ethnic wear store",
    built:
      "A store where you can shop by clothing type or by occasion, with online payment, an AI stylist, virtual try-on, WhatsApp help and a supplier area.",
    icon: "sparkles",
    year: "2026",
    summary:
      "A client product: an Indian women\u2019s ethnic wear store with category and occasion browsing, online payments, an AI stylist, virtual try-on and a supplier portal.",
    outcome: "A branded, mobile-first store where shoppers browse by silhouette or occasion, try styles virtually and pay online.",
    challenge:
      "The label wanted an online store that felt like its own brand and helped shoppers choose without trying clothes on.",
    solution:
      "Six clothing categories and five occasion edits, a size and fabric guide, an AI fashion stylist, virtual try-on, Razorpay checkout, free-shipping thresholds, customisation requests, a WhatsApp concierge and a separate supplier area.",
    decision:
      "Browse by occasion as well as by product type, because shoppers buy for a wedding or festival first and a garment second.",
    features: [
      "Six categories: 3-piece sets, 2-piece sets, co-ord sets, kurtis, festive wear, bottom wear",
      "Shop by occasion: wedding guest, festive, everyday, party, wedding",
      "AI fashion stylist and virtual try-on",
      "Razorpay checkout with account, wishlist and cart",
      "Size guide, fabric guide and customisation requests",
      "WhatsApp concierge",
      "Supplier portal",
      "Structured data for search results",
    ],
    metrics: [
      { value: "6", label: "Product categories" },
      { value: "5", label: "Occasion edits" },
      { value: "2", label: "Portals (shop, supplier)" },
    ],
    stack: ["Next.js", "Razorpay", "Cloudinary", "Vercel"],
    live: "https://wardrobe-well.vercel.app/",
    embeddable: false,
    screenshot: "/projects/house-of-dseehra.webp",
    hue: ["#c9a46a", "#0f3a52"],
  },
  {
    slug: "eca-meena-alumni",
    name: "ECA Meena Alumni Platform",
    title: "SANGAM 2026 — Alumni, Scholarship & Welfare Platform",
    category: "Education & Community",
    kind: "client",
    clientName: "ECA Meena Welfare Association",
    clientType: "Alumni and welfare association",
    built:
      "A Hindi and English platform with a member directory, QR-verified digital ID cards, scholarship applications, a welfare desk, donation receipts and an admin panel.",
    result: "506 member profiles are now in one directory.",
    icon: "graduation",
    year: "2026",
    summary:
      "A client product: the digital home of an alumni and welfare association, with a member directory, scholarships, welfare aid, mentorship and transparent donations.",
    outcome: "A member portal with QR-verified digital ID cards and an admin ERP with 11-role access control.",
    challenge:
      "Members from many batches had no single place for profiles, scholarships, help requests and tracking of funds.",
    solution:
      "A directory of members from 1998 to 2025, a scholarship finder with online applications, a welfare desk, mentorship and referrals, and a donation page with audit receipts.",
    decision:
      "Role-based governance with an audit trail comes first, because community money and member data need clear accountability.",
    features: [
      "Alumni and student directory (506 profiles)",
      "Member portal with flip digital ID and QR verification",
      "Scholarship finder with eligibility checker",
      "Student welfare: fee aid, laptops, blood donors",
      "Jobs, referrals and mentorship",
      "Fund transparency with donation receipts",
      "Admin ERP with 11-role access and audit log",
      "Hindi and English",
    ],
    metrics: [
      { value: "506", label: "Member profiles" },
      { value: "11", label: "Admin access roles" },
      { value: "2", label: "Languages (EN / \u0939\u093f\u0902\u0926\u0940)" },
    ],
    stack: ["Role-based access", "QR verification", "Vercel"],
    live: "https://eca-meena-alumini.vercel.app/",
    screenshot: "/projects/eca-meena-alumni.webp",
    hue: ["#8b5cf6", "#e9c46a"],
  },
  {
    slug: "flo-india-crm",
    name: "Flo India CRM",
    title: "Flo India CRM — Leads, POS Billing & Sleep Trials",
    category: "CRM",
    icon: "briefcase",
    year: "2026",
    summary:
      "A CRM for a mattress and sleep-solutions brand with a visual deal pipeline, store POS billing and 100-night trial tracking.",
    outcome: "One workspace for mattress inquiries, billing and trial or warranty support for owner and sales roles.",
    challenge:
      "Leads, store sales and long free-trial returns lived in separate places, so follow-ups and trials were hard to track.",
    solution:
      "A kanban deal pipeline from new lead to won, store POS with invoicing and stock sync, Razorpay and COD support, and a trial, warranty and support inbox.",
    decision:
      "Trials and warranties sit beside the sales pipeline, so the team sees a customer's whole history in one place.",
    features: [
      "Visual deal pipeline from New Lead to Won",
      "Store POS and instant invoicing",
      "Stock sync",
      "Razorpay and COD support",
      "100-night trial and returns tracking",
      "Warranty and support inbox",
      "Owner and sales-rep accounts",
    ],
    metrics: [
      { value: "3", label: "Core modules" },
      { value: "100", label: "Night trial tracking" },
      { value: "2", label: "Role accounts" },
    ],
    stack: ["Web app", "Razorpay", "Vercel"],
    live: "https://crm-delta-wine-70.vercel.app/",
    screenshot: "/projects/flo-india-crm.webp",
    hue: ["#22d3ee", "#8b5cf6"],
  },
  {
    slug: "priya-boutique-crm",
    name: "Priya Boutique CRM",
    title: "Priya Boutique CRM — VIP Clients, Billing & Concierge",
    category: "CRM",
    icon: "briefcase",
    year: "2026",
    summary:
      "A CRM for a bridal and festive boutique in Nathdwara: fast billing, VIP client records with sizing, and a sales pipeline with an AI concierge.",
    outcome: "A showroom tool where owner and staff bill in three steps and never lose a client's measurements or follow-up.",
    challenge:
      "A boutique depends on remembering clients, sizes, alterations and celebrations, which paper notes and chats lose.",
    solution:
      "3-step express billing with PDF invoices, a VIP client registry for sizing and alterations, a kanban sales pipeline with follow-ups, and a 24x7 AI concierge.",
    decision:
      "Sizing and alteration history is stored on the client record, so repeat customers get service that feels personal.",
    features: [
      "3-step express billing and PDF invoices",
      "VIP client registry with sizing and alterations",
      "Kanban sales pipeline and follow-ups",
      "24x7 AI concierge",
      "Owner and staff roles",
    ],
    metrics: [
      { value: "3", label: "Step express billing" },
      { value: "24x7", label: "AI concierge" },
      { value: "2", label: "Role accounts" },
    ],
    stack: ["Web app", "AI assistant", "Vercel"],
    live: "https://crm-project-eta-five.vercel.app/",
    screenshot: "/projects/priya-boutique-crm.webp",
    hue: ["#e9c46a", "#8b5cf6"],
  },
  {
    slug: "zovi-atelier",
    name: "Zovi Atelier",
    title: "Zovi — Bridal & Unisex Atelier Booking Site",
    category: "Beauty & Wellness",
    icon: "sparkles",
    year: "2026",
    summary:
      "A luxury bridal salon site in Ajmer with a 3D bridal mirror, AI look matching from a selfie, live date availability and WhatsApp booking.",
    outcome: "Brides preview looks, check live availability and lock their date online, with the owner managing slots from an admin view.",
    challenge:
      "Bridal bookings depend on trust and dates; clients want to see a look first and know a muhurat slot is really free.",
    solution:
      "An interactive 3D studio mirror, an AI advisor that matches a look from a selfie, a 12-month muhurat calendar with 48-hour holds, services, gallery and reviews.",
    decision:
      "Unpaid holds auto-release after 48 hours, so the calendar stays accurate without manual follow-up.",
    features: [
      "Interactive 3D bridal mirror and carousel",
      "AI look matching from a selfie",
      "12-month muhurat calendar with live availability",
      "Date holds that auto-release after 48 hours",
      "Services, gallery and reviews",
      "WhatsApp booking and owner admin",
      "English and Hindi",
    ],
    metrics: [
      { value: "48h", label: "Auto date hold" },
      { value: "12", label: "Month booking calendar" },
      { value: "2", label: "Languages (EN / \u0939\u093f\u0902)" },
    ],
    stack: ["3D web", "AI advisor", "Vercel"],
    live: "https://fusion-green.vercel.app/",
    screenshot: "/projects/fusion-green.webp",
    hue: ["#e9c46a", "#8b5cf6"],
  },
  {
    slug: "nutragen-agro-tech",
    name: "NutraGen Agro Tech",
    title: "NutraGen Agro Tech — Organic Botanicals Export Site",
    category: "Export & Trade",
    kind: "client",
    clientName: "NutraGen Agro Tech",
    clientType: "Organic botanicals exporter",
    built:
      "An export website with eight ingredient categories, quote requests, sample kit ordering, a buyer area, four languages and five currencies.",
    icon: "globe",
    year: "2026",
    summary:
      "A client product: an export-focused site for an Indian organic botanicals company, with category pages, a quote bag, sample kits and multi-language, multi-currency browsing.",
    outcome: "A buyer-facing storefront where international formulators browse ingredients, request quotes and order a sample kit.",
    challenge:
      "Overseas buyers need product details, compliance information and a quick quote before they trust a new supplier.",
    solution:
      "Eight ingredient categories with specs and MOQs, a quote bag, export-desk contact, a buyer portal, an installable app, and language and currency switching.",
    decision:
      "Quoting comes before checkout, because export buyers negotiate batches, MOQs and documents rather than pay at once.",
    features: [
      "Eight ingredient categories (botanicals, superfoods, extracts, spices, teas)",
      "Quote bag and export quote request",
      "Sample kit ordering",
      "Buyer portal",
      "Language switch (EN, DE, AR, ES)",
      "Currency switch (USD, EUR, AED, GBP, INR)",
      "Installable app (PWA)",
      "Compliance and journal pages",
    ],
    metrics: [
      { value: "8", label: "Ingredient categories" },
      { value: "4", label: "Languages" },
      { value: "5", label: "Currencies" },
    ],
    stack: ["Web app", "PWA", "Vercel"],
    live: "https://nutragenagro.com/",
    embeddable: false,
    screenshot: "/projects/nutragen-agro-tech.webp",
    hue: ["#22d3ee", "#e9c46a"],
  },
  {
    slug: "chanda-bakery",
    name: "Chanda Bakery",
    title: "Chanda Bakery — Online Cake Ordering for Dibiyapur",
    category: "Food & Bakery",
    icon: "utensils",
    year: "2026",
    summary:
      "An online cake menu and ordering site for a local bakery, with sizes, eggless options, messages, order tracking and an account area.",
    outcome: "Customers browse cakes, customise and place an order in a few steps, then the bakery confirms by phone.",
    challenge:
      "A small local bakery took orders by calls and chats, which made custom messages and sizes easy to miss.",
    solution:
      "A cake menu with half-kilo and one-kilo sizes, eggless and message options, a bag and order flow, order tracking, a bakery team view and FAQs.",
    decision:
      "Payment stays cash or UPI at the bakery with a confirmation call, which matches how customers in town actually buy.",
    features: [
      "Cake menu with sizes and prices",
      "Eggless, message, candle and topper options",
      "Bag and simple order placement",
      "Order tracking",
      "Customer account",
      "Bakery team view",
      "Pickup and local delivery",
    ],
    metrics: [
      { value: "3", label: "Step ordering" },
      { value: "2", label: "Cake sizes (\u00bd kg / 1 kg)" },
    ],
    stack: ["Web app", "Vercel"],
    live: "https://chanda-bakery.vercel.app/",
    screenshot: "/projects/chanda-bakery.webp",
    hue: ["#e9c46a", "#8b5cf6"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** Navbar / catalogue groups, ordered by business importance. Projects inside a group list flagships first, then in the order above. */
export type ProjectGroup = { id: string; label: string; blurb: string; icon: ProjectIconName; categories: Project["category"][] };

export const projectGroups: ProjectGroup[] = [
  { id: "healthcare", label: "Healthcare & Clinics", blurb: "Clinic, OPD and patient platforms", icon: "stethoscope", categories: ["Healthcare"] },
  { id: "marketplaces", label: "Marketplaces & Platforms", blurb: "Two-sided, trust-first products", icon: "handshake", categories: ["Marketplace"] },
  { id: "export-trade", label: "Export & Trade", blurb: "Milestones, quotes and global buyers", icon: "globe", categories: ["Export & Trade"] },
  { id: "seo-automation", label: "SEO, AEO & Automation", blurb: "Content engines and AI pipelines", icon: "bot", categories: ["SEO & AEO", "Automation"] },
  { id: "education-community", label: "Education & Community", blurb: "Alumni, scholarships and welfare", icon: "graduation", categories: ["Education & Community"] },
  { id: "crm", label: "CRM & Business Tools", blurb: "Leads, billing and client records", icon: "briefcase", categories: ["CRM"] },
  { id: "hospitality-food", label: "Hospitality & Food", blurb: "Restaurants and bakeries", icon: "utensils", categories: ["Hospitality", "Food & Bakery"] },
  { id: "retail-beauty", label: "Retail & Local Business", blurb: "Stores, salons and shops", icon: "glasses", categories: ["Retail", "Beauty & Wellness"] },
  { id: "proptech", label: "PropTech", blurb: "Rentals and property flows", icon: "building", categories: ["PropTech"] },
];

export const isClientProject = (p: Project) => p.kind === "client";
/** Real client products, highlighted first everywhere. */
export const clientProjects = projects.filter(isClientProject);
/** Everything else is a Mitravya demo project. */
export const demoProjects = projects.filter((p) => !isClientProject(p));

export const groupedProjects = projectGroups
  .map((g) => ({
    ...g,
    projects: demoProjects
      .filter((p) => g.categories.includes(p.category))
      .sort((a, b) => Number(!!b.flagship) - Number(!!a.flagship)),
  }))
  .filter((g) => g.projects.length > 0);
