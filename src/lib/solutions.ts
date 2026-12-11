export type SolutionIcon = "stethoscope" | "handshake" | "utensils" | "glasses" | "building" | "factory" | "rocket" | "search";

export type Solution = {
  slug: string;
  name: string;
  /** one line used in menus and cards */
  short: string;
  icon: SolutionIcon;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  accent: string;
  intro: string;
  problems: string[];
  builds: string[];
  /** integration group ids (see integrations.ts) */
  integrations: string[];
  /** existing project that proves it */
  project?: string;
  /** extra live projects shown under "More live work" on the solution page */
  moreProjects?: string[];
  faqs: { q: string; a: string }[];
  keywords: string[];
};

export const solutions: Solution[] = [
  {
    slug: "clinics-healthcare",
    name: "Clinics & Healthcare",
    short: "Booking, live OPD queues and patient portals that protect privacy.",
    icon: "stethoscope",
    metaTitle: "Clinic Management Software & Patient Portals",
    metaDescription:
      "Custom clinic management software: patient booking, live OPD queues, doctor and reception portals, WhatsApp confirmations and an AI receptionist. See AroClin, our live 5-portal clinic platform.",
    headline: "Clinic software that patients",
    accent: "actually use.",
    intro:
      "Clinics juggle walk-ins, phone calls, doctor schedules and a waiting room full of people. We build one connected platform for all of it — with the privacy rules a medical practice needs.",
    problems: [
      "Front-desk staff lose time on phone bookings and manual queues.",
      "Patients miss appointments because nobody reminded them.",
      "The waiting-room screen must never reveal patient details.",
    ],
    builds: [
      "Patient booking with 1-tap symptom triage",
      "Live OPD queue and waiting-room TV board",
      "Separate doctor, reception and admin portals",
      "WhatsApp confirmations and reminders",
      "24/7 AI receptionist with missed-call callback",
      "Bilingual (English / Hinglish) patient flows",
    ],
    integrations: ["whatsapp-ai", "auth-security", "realtime", "data"],
    project: "aroclin",
    faqs: [
      {
        q: "Can the system handle several doctors and specialities?",
        a: "Yes. AroClin routes patients to the right specialist among 8 doctors using a one-tap symptom triage, and each doctor sees only their own queue.",
      },
      {
        q: "How is patient data kept private on the waiting-room screen?",
        a: "The TV board runs as an isolated read-only kiosk session that only receives token numbers and room names. Patient sessions are kept completely separate from staff routes.",
      },
    ],
    keywords: ["clinic management software", "OPD queue management system", "patient portal development", "doctor appointment booking app"],
  },
  {
    slug: "service-marketplaces",
    name: "Service Marketplaces",
    short: "Two-sided platforms with verified providers and tamper-proof bookings.",
    icon: "handshake",
    metaTitle: "Service Marketplace & Booking App Development",
    metaDescription:
      "Build a secure service marketplace: customer, provider and admin portals, OTP-verified jobs, server-enforced booking states and real-time notifications. See KaamMitra, our live marketplace.",
    headline: "Marketplaces people can",
    accent: "trust.",
    intro:
      "A marketplace lives or dies on trust. We build the customer, provider and admin sides together — with job states the server controls, so nobody can fake a completion.",
    problems: [
      "Fake or disputed job completions erode trust.",
      "Anyone can tamper with a booking if the app trusts the client.",
      "Providers and customers need clear, real-time status.",
    ],
    builds: [
      "Customer, worker and admin portals",
      "Verified provider profiles",
      "Booking lifecycle as a server-side state machine",
      "Start and completion OTPs for both parties",
      "Real-time notifications and audit logs",
      "Role-based access with ownership checks",
    ],
    integrations: ["auth-security", "payments", "whatsapp-ai", "data"],
    project: "kaammitra",
    faqs: [
      {
        q: "How do you stop fake completions?",
        a: "Every job moves through a finite state machine enforced on the server, and start and completion each need an OTP from the other party. Clients can request an action but never set a status.",
      },
      {
        q: "Can you build a marketplace for my niche?",
        a: "Yes — home services, tutors, freelancers, rentals, healthcare visits and more. The core (roles, bookings, verification, payments) is the same; we tailor the flow to your niche.",
      },
    ],
    keywords: ["marketplace app development", "service booking platform", "two-sided marketplace development", "on-demand services app"],
  },
  {
    slug: "restaurants-hospitality",
    name: "Restaurants & Hospitality",
    short: "QR ordering, kitchen display, loyalty, and online cake or menu ordering.",
    icon: "utensils",
    metaTitle: "Restaurant Ordering System & QR Menu Software",
    metaDescription:
      "Zero-commission restaurant software: geofenced QR table ordering, kitchen display system, auto stock-outs, loyalty and multi-branch reports. See RestoNexa, our live restaurant OS, and Chanda Bakery, an online cake ordering site for a local bakery.",
    headline: "Run the whole restaurant from",
    accent: "one screen.",
    intro:
      "Stop paying aggregator commissions and juggling separate tools. Whether you run a restaurant, café or neighbourhood bakery, we build ordering, kitchen, stock and loyalty into one fast web app guests use without installing anything.",
    problems: [
      "Aggregators take a large commission on every order.",
      "Orders, kitchen and stock live in different tools.",
      "Regulars have no reason to come back, and custom cake orders get lost in calls and chats.",
    ],
    builds: [
      "QR table ordering with a geofence lock",
      "Kitchen Display System with prep timers",
      "Auto stock-outs when an item runs out",
      "Loyalty stamp club and WhatsApp offers",
      "Table reservations and 1-tap waiter calls",
      "Multi-branch Z-reports and payment reconciliation",
      "Online cake and menu ordering with sizes, eggless options and custom messages",
      "Order tracking with confirmation calls or WhatsApp updates",
    ],
    integrations: ["payments", "whatsapp-ai", "realtime", "cloud"],
    project: "restonexa",
    moreProjects: ["chanda-bakery"],
    faqs: [
      {
        q: "Do guests need to download an app?",
        a: "No. RestoNexa is a progressive web app — guests scan the table QR and order from the browser.",
      },
      {
        q: "How do you prevent fake or remote orders?",
        a: "Each table order is checked against a 100 m geofence around the restaurant, so only people actually in the venue can place it.",
      },
      {
        q: "Can you build a website for a small bakery or café?",
        a: "Yes. Chanda Bakery is a live example: a cake menu with half-kilo and one-kilo sizes, eggless and message options, a simple order flow, order tracking and a bakery team view, with cash or UPI at the bakery and a confirmation call.",
      },
    ],
    keywords: ["restaurant ordering system", "QR code menu software", "kitchen display system", "restaurant management app India", "bakery website", "cake ordering website"],
  },
  {
    slug: "retail-ecommerce",
    name: "Retail & E-commerce",
    short: "Storefronts, boutique CRMs and salon booking with smart customer tools.",
    icon: "glasses",
    metaTitle: "E-commerce Website & Retail Store Development",
    metaDescription:
      "Custom e-commerce and retail web apps: product catalogs, virtual try-on, price calculators, customer vaults, booking and an AI shopping assistant. See The Optical Hub, our live eyewear store, plus boutique and mattress-brand CRMs and a bridal salon booking site.",
    headline: "Stores that sell,",
    accent: "and serve.",
    intro:
      "A catalog is not enough. We add the tools your customers actually need — whether that is trying frames on, calculating a price, booking a visit or asking an AI assistant.",
    problems: [
      "Shoppers can't judge products online and leave.",
      "Complex pricing needs a human to explain it.",
      "After-sales records, client sizes and follow-ups are handled on paper or in chats.",
    ],
    builds: [
      "Fast product catalog with filters",
      "Virtual try-on and visual tools",
      "Live price calculators for complex options",
      "Customer record vault and repair desk",
      "Appointment and test booking",
      "24/7 AI shopping assistant",
      "Store POS billing, client records and sales pipeline (CRM)",
      "Date and appointment booking with live availability",
    ],
    integrations: ["payments", "whatsapp-ai", "seo", "data"],
    project: "the-optical-hub",
    moreProjects: ["priya-boutique-crm", "flo-india-crm", "zovi-atelier"],
    faqs: [
      {
        q: "Can you build for products other than eyewear?",
        a: "Yes. The same store and admin foundation fits jewellery, furniture, fashion, electronics and more — we add the tools that suit your product.",
      },
      {
        q: "Will the store rank on Google?",
        a: "Product pages are server-rendered with Product structured data, clean URLs, sitemaps and fast Core Web Vitals, which is exactly what search engines reward.",
      },
    ],
    keywords: ["ecommerce website development", "custom online store", "retail web app", "virtual try-on website"],
  },
  {
    slug: "real-estate-rentals",
    name: "Real Estate & Rentals",
    short: "Zero-brokerage search, comparison, token lock and digital agreements.",
    icon: "building",
    metaTitle: "Rental & Property Listing Platform Development",
    metaDescription:
      "Build a property or rental platform: locality search, listing comparison and scorecards, instant token lock, digital agreements and tenant and agent portals. See RentMitraa, our live rental platform.",
    headline: "Rentals without the",
    accent: "brokerage.",
    intro:
      "Renters want trustworthy listings and a fast decision. We build the search, comparison, reservation and paperwork into one smooth journey.",
    problems: [
      "Brokerage fees make renting expensive.",
      "Listings are stale or already taken.",
      "Agreements take days of back-and-forth.",
    ],
    builds: [
      "Multi-filter locality and budget search",
      "Side-by-side property scorecard comparison",
      "Instant refundable token lock",
      "24-hour digital agreements",
      "Separate tenant and agent portals",
      "Verified listing workflows",
    ],
    integrations: ["payments", "auth-security", "seo", "data"],
    project: "rentmitraa",
    faqs: [
      {
        q: "Can this work for sales as well as rentals?",
        a: "Yes. The listing, comparison and reservation flow adapts to resale, commercial space, PG/hostels and co-working.",
      },
      {
        q: "How does the token lock prevent double booking?",
        a: "Paying the refundable token reserves the listing instantly, so it disappears from search for everyone else while paperwork completes.",
      },
    ],
    keywords: ["rental platform development", "property listing website", "real estate web app", "zero brokerage app"],
  },
  {
    slug: "industrial-manufacturing",
    name: "Industrial & Manufacturing",
    short: "Operations dashboards, anomaly detection and AI-ready product catalogs.",
    icon: "factory",
    metaTitle: "Industrial & Manufacturing Software Development",
    metaDescription:
      "Software for manufacturing, export houses and heavy industry: operations dashboards, sensor anomaly detection, export milestone tracking, buyer quote sites and AI-indexable machinery catalogs. Built by an engineer shipping production industrial SaaS.",
    headline: "Software that keeps",
    accent: "plants running.",
    intro:
      "Our founder ships features on live industrial SaaS platforms and has built sensor anomaly detection for a national energy company. We bring that operations-first mindset to your plant, fleet or catalog.",
    problems: [
      "Data from sensors and logs never becomes a decision.",
      "Machinery specs are locked in PDFs no one can search.",
      "Operations teams track maintenance on spreadsheets, and exporters chase buyers for payments.",
    ],
    builds: [
      "Operations and monitoring dashboards",
      "Sensor data pipelines with anomaly flags",
      "Work-order and maintenance-style workflows",
      "Machinery catalogs with structured data (AEO)",
      "Role-based portals for plant teams",
      "Reports and exports your auditors expect",
      "Export milestone tracking with buyer sign-off (see Padavo)",
      "Export-buyer sites with quote bags, sample kits and multi-currency browsing",
    ],
    integrations: ["sensors", "seo", "data", "apis"],
    project: "forgeflow",
    moreProjects: ["padavo", "nutragen-agro-tech"],
    faqs: [
      {
        q: "Do you have industrial experience?",
        a: "Yes. Our founder builds features on live enterprise SaaS platforms (OxMaint AI, iFactory AI, FleetRabbit) and built a water-consumption anomaly-detection pipeline at GAIL (India) Ltd.",
      },
      {
        q: "Can you connect to our existing systems?",
        a: "We integrate through REST APIs, webhooks and file imports — we review your systems on the discovery call and propose the safest connection.",
      },
    ],
    keywords: ["industrial software development", "manufacturing dashboard", "anomaly detection system", "industrial SEO and AEO"],
  },
  {
    slug: "seo-content-platforms",
    name: "SEO & Content Platforms",
    short: "Programmatic pages, schema and automated publishing at scale.",
    icon: "search",
    metaTitle: "Programmatic SEO & Content Automation",
    metaDescription:
      "Programmatic SEO and content automation: JSON-to-page pipelines, JSON-LD schema, XML sitemaps and QA gates that publish 50+ verified pages a day. Proven with a 40% lift in organic visibility.",
    headline: "Publish at scale, rank with",
    accent: "confidence.",
    intro:
      "If your business has many products, cities or use cases, a content pipeline can give you a search advantage competitors cannot match by hand — without sacrificing quality.",
    problems: [
      "Hand-writing hundreds of landing pages is too slow.",
      "Broken links and missing schema quietly hurt rankings.",
      "Nobody can tell which pages actually perform.",
    ],
    builds: [
      "JSON-to-static page pipelines",
      "Schema.org JSON-LD generation",
      "Atomic XML sitemap updates",
      "Pre-deploy link and quality gates",
      "Search Console and Ahrefs dashboards",
      "AI-answer (AEO) friendly content structure",
    ],
    integrations: ["seo", "cloud", "data", "apis"],
    project: "ai-content-automation",
    faqs: [
      {
        q: "Will thousands of generated pages get penalised?",
        a: "Not when each page carries unique, useful content and passes quality gates. Our pipeline blocks thin or invalid pages before they ship.",
      },
      {
        q: "How do you measure results?",
        a: "We connect Google Search Console and Ahrefs data into a dashboard so you can see impressions, indexed pages and rankings per page group.",
      },
    ],
    keywords: ["programmatic SEO", "content automation pipeline", "technical SEO services", "JSON-LD schema generation"],
  },
  {
    slug: "startups-saas",
    name: "Startups & SaaS MVPs",
    short: "From idea to a launched, scalable MVP — in weeks, not months.",
    icon: "rocket",
    metaTitle: "SaaS MVP & Startup Web App Development",
    metaDescription:
      "Launch your SaaS or startup MVP fast with Next.js and Node.js: multi-role dashboards, secure auth, payments-ready architecture and SEO built in. Hands-on engineering from the founder.",
    headline: "Launch your MVP before your",
    accent: "idea goes stale.",
    intro:
      "You get a senior engineer who has shipped three live SaaS products — not a hand-off chain. We scope ruthlessly, build the core flow first and make sure it can scale when users arrive.",
    problems: [
      "Too many features, not enough runway.",
      "Agencies disappear after launch.",
      "An MVP that can't scale means a costly rewrite.",
    ],
    builds: [
      "Scoped MVP with a clear launch milestone",
      "Multi-role dashboards and admin panel",
      "Secure authentication and permissions",
      "Payments-ready architecture",
      "Landing pages with technical SEO built in",
      "Post-launch support and iteration",
    ],
    integrations: ["auth-security", "payments", "cloud", "apis"],
    project: "aroclin",
    moreProjects: ["padavo", "eca-meena-alumni"],
    faqs: [
      {
        q: "How long does an MVP take?",
        a: "Most MVPs take 6–10 weeks. We agree a launch milestone on the discovery call and demo progress weekly.",
      },
      {
        q: "Do I own the code?",
        a: "Yes. You receive full ownership of the source code, repository and deployment accounts.",
      },
    ],
    keywords: ["SaaS MVP development", "startup web app development", "Next.js developer for hire", "MVP development India"],
  },
];

export const getSolution = (slug: string) => solutions.find((s) => s.slug === slug);

/** Ideas shown on the custom-development page. Anything web-based is in scope. */
export const customIdeas = [
  "Booking & appointment systems",
  "Customer, vendor or student portals",
  "CRM and lead-management tools",
  "Inventory, billing & invoicing",
  "Learning platforms & coaching apps",
  "Internal dashboards & admin tools",
  "Directory, listing & membership sites",
  "Event, ticketing & RSVP platforms",
  "Workflow & approval automation",
  "Reporting dashboards from your data",
  "Multi-branch / franchise management",
  "NGO, community & donation platforms",
];
