// ============================================================================
// SINGLE SOURCE OF TRUTH FOR SITE CONTENT
//
// Every project claim below was checked against the project's source code,
// its live deployment, or the owner's CV (Nov 2026). When you add or change a
// claim, keep that rule: describe only what can be verified.
// ============================================================================

export const siteConfig = {
  // Production URL. Feeds canonical URLs, Open Graph tags, the sitemap and
  // structured data. Change it here if you move to a custom domain.
  url: "https://portfolio-sherry.vercel.app",
  title: "Shaharyar Khan — Full-Stack Developer · SK Web Studio",
  description:
    "Shaharyar Khan is a full-stack developer (Next.js, TypeScript, Firebase, Python) and founder of SK Web Studio. Multi-role web platforms, e-commerce, business websites, automation and AI solutions — with live projects you can open today.",
} as const;

export const profile = {
  name: "Shaharyar Khan",
  brand: "SK Web Studio",
  role: "Full-Stack Developer",
  location: "Sarai Alamgir, Pakistan",
  email: "khansheharyar1122@gmail.com",
  phone: "+92 370 0594677",
  whatsappNumber: "923700594677",
  whatsappMessage: "Hi Shaharyar, I saw your portfolio and would like to discuss a project.",
  github: "https://github.com/sheharyar-khan789",
  linkedin: "https://www.linkedin.com/in/sheharyar-khan-857b48427",
  resumeUrl: "/Shaharyar_Khan_CV.pdf",
  socials: [
    { label: "Instagram", url: "https://www.instagram.com/skweb.dev" },
    { label: "TikTok", url: "https://www.tiktok.com/@sk.web.studio.web" },
    { label: "Facebook", url: "https://www.facebook.com/share/1Dp9ztCFNt/" },
  ],
} as const;

export const whatsappLink = (text: string = profile.whatsappMessage) =>
  `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(text)}`;

export const education = {
  degree: "BS Information Technology",
  institution: "University of Education, Lahore",
  period: "2022 – 2026",
  cgpa: "3.5 / 4.0",
};

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------

export type ProjectLink = { label: string; href: string; kind: "live" | "code" | "download" };

export type Shot = {
  src: string;
  alt: string;
  caption: string;
  /** What the frame's address bar shows: the real host the shot was taken on. */
  source: string;
  width: number;
  height: number;
};

export type FeatureGroup = { title: string; items: string[] };

export type Project = {
  slug: string;
  title: string;
  kind: string;
  summary: string;
  year: string;
  role: string;
  status: string;
  client?: string;
  stack: string[];
  links: ProjectLink[];
  privateNote?: string;
  cover: Shot | null; // null -> illustrated cover (see CoverArt)
  /** Phone-size capture of the live product, used in device compositions. */
  mobile?: Shot;
  /** Short highlight chips shown on showcase cards. */
  highlights?: string[];
  gallery: Shot[];
  problem: string;
  solution: string;
  features: FeatureGroup[];
  /** Where the feature list was verified — shown under the Features heading. */
  verifiedBy: string;
  engineering?: string[];
  outcome?: string;
  tier: "flagship" | "featured" | "more";
};

const W = 1440;
const H = 900;

export const projects: Project[] = [
  {
    slug: "allied-school-management-system",
    title: "Allied School Management System",
    kind: "Multi-role school management platform",
    summary:
      "A school operations platform with separate portals for administrators, teachers, students and parents — admissions, attendance, timetables, exams, fees and reporting in one system.",
    year: "2026",
    role: "Full-stack development, testing and deployment",
    status: "Live",
    client: "Allied School, Dhoria Campus",
    stack: [
      "Next.js 15",
      "TypeScript",
      "Firebase Auth",
      "Cloud Firestore",
      "Firebase Storage",
      "Tailwind CSS",
      "Zod",
      "Claude API",
      "Resend / SMTP",
      "GitHub Actions",
      "Vercel",
    ],
    links: [
      { label: "Live system", href: "https://www.dhoriacampus.com", kind: "live" },
      { label: "Source code", href: "https://github.com/sheharyar-khan789/Allied-management-sytem", kind: "code" },
    ],
    cover: {
      src: "/images/work/allied-admin-dashboard.webp",
      alt: "Allied School Management System admin dashboard with student, teacher, fee and attendance summaries",
      caption: "Admin dashboard — local demo environment with seeded sample data",
      source: "local demo · sample data",
        width: W,
      height: H,
    },
    mobile: { src: "/images/work/allied-login-mobile.webp", alt: "Allied School Management System sign-in on a phone", caption: "Production sign-in on mobile", source: "dhoriacampus.com", width: 585, height: 1266 },
    highlights: ["4 role portals", "Emulator-tested security rules", "Automated tests + CI"],
    gallery: [
      {
        src: "/images/work/allied-login.webp",
        alt: "Allied School Management System sign-in screen with Admin, Teacher, Student and Parent role tabs",
        caption: "Production sign-in at dhoriacampus.com — one entry point, four role portals",
        source: "dhoriacampus.com",
        width: W,
        height: H,
      },
      {
        src: "/images/work/allied-classes.webp",
        alt: "Classes and curriculum screen with class cards, in-charge teachers, enrolment and subjects",
        caption: "Classes, sections, in-charge teachers and subjects — demo data",
        source: "local demo · sample data",
        width: W,
        height: H,
      },
      {
        src: "/images/work/allied-attendance.webp",
        alt: "Daily attendance register with present, absent, late and leave status per student",
        caption: "Daily attendance register — demo data",
        source: "local demo · sample data",
        width: W,
        height: H,
      },
      {
        src: "/images/work/allied-fees.webp",
        alt: "Fee challans and collection ledger with expected, collected and outstanding totals",
        caption: "Fee challans and collection ledger — demo data",
        source: "local demo · sample data",
        width: W,
        height: H,
      },
    ],
    problem:
      "A school's daily operations — admissions, attendance registers, timetables, exam marks, fee challans and parent communication — were spread across paper registers, spreadsheets and messaging groups. Information was duplicated and hard to audit, and parents and students had no direct view of attendance, results or dues.",
    solution:
      "One web platform with a single sign-in and four role-based portals. Administrators run the school; teachers mark attendance, enter marks and submit lesson plans for the classes they are allocated; students and parents see their own timetable, attendance, results and fee account. Access is enforced on the server and in the database, not only in the interface.",
    features: [
      {
        title: "School administration",
        items: [
          "Student admissions, roster and individual student records",
          "Bulk student import from spreadsheets",
          "Teacher records, activation and class allocation",
          "Classes, subjects and school settings",
          "Announcements targeted by audience",
        ],
      },
      {
        title: "Academics",
        items: [
          "Daily attendance registers, restricted to the class in-charge",
          "Timetables with teacher and room conflict checks",
          "Timetable import from a spreadsheet or a photographed timetable (AI extraction with a review step)",
          "Exams in six categories, marks entry and server-side grade calculation",
          "Printable report cards and attendance reports",
          "Weekly and daily lesson plans with review and correction",
          "Student observations with edit history",
        ],
      },
      {
        title: "Finance",
        items: [
          "Fee charges, collection and printable fee challans",
          "Twelve-month fee ledger per student",
          "Staff payroll records",
        ],
      },
      {
        title: "Student and parent portals",
        items: [
          "Students: timetable, attendance, results, fees and profile",
          "Parents: linked children, attendance, results, fees and announcements",
        ],
      },
    ],
    engineering: [
      "Role-based access enforced in middleware and API routes, backed by Firestore security rules that isolate each school's data — with rules tests run against the Firebase emulator.",
      "Defence in depth on authentication: rate-limited sign-in, cross-site request checks on state-changing routes, a Content Security Policy, optional TOTP two-factor authentication for administrators and an append-only audit log.",
      "Input validated with Zod on the server; grades and percentages are computed server-side, never trusted from the browser.",
      "Automated test suites for each module, run in GitHub Actions together with type-checking and linting.",
      "Firestore quota resilience: request caching and lazy loading, with a clear 503 response instead of a failed sign-in when the quota is exhausted.",
      "Transactional email (password reset, notifications) through Resend or SMTP.",
    ],
    outcome:
      "Deployed at dhoriacampus.com and extended in phases — exams and report cards, fee ledgers, lesson plans, timetable import and student account management — each shipped with its own test suite.",
    verifiedBy: "Checked against the source code and the live deployment.",
    tier: "flagship",
  },
  {
    slug: "sadiq-pearl-marquee",
    title: "Sadiq Pearl Marquee",
    kind: "Venue website, booking system and admin panel",
    summary:
      "A wedding and event venue's website with online booking requests, a customer portal and an admin panel for bookings, payments, quotations and event operations.",
    year: "2026",
    role: "Design and full-stack development",
    status: "Live",
    client: "Sadiq Pearl Marquee, Sarai Alamgir",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Firebase Auth", "Cloud Firestore", "Firebase Storage", "pdf-lib", "Vercel"],
    links: [{ label: "Live site", href: "https://www.sadiqpearlmarquee.com", kind: "live" }],
    cover: {
      src: "/images/work/sadiq-pearl.webp",
      alt: "Sadiq Pearl Marquee website hero with the venue name, booking buttons and a stage décor video",
      caption: "Home page with a video of the venue's stage décor",
      source: "sadiqpearlmarquee.com",
      width: W,
      height: H,
    },
    mobile: { src: "/images/work/sadiq-pearl-mobile.webp", alt: "Sadiq Pearl Marquee website on a phone", caption: "Home page on mobile", source: "sadiqpearlmarquee.com", width: 585, height: 1266 },
    highlights: ["Double bookings prevented on the server", "Quotations and receipts as PDFs", "Admin panel with a full audit trail"],
    gallery: [
      {
        src: "/images/work/sadiq-pearl-admin.webp",
        alt: "Sadiq Pearl admin dashboard with new booking requests, today's Day and Night events and pending counts",
        caption: "Admin dashboard — test environment with sample bookings",
        source: "admin panel · test data",
        width: 1280,
        height: 1000,
      },
    ],
    problem:
      "Bookings for the venue were taken over the phone and WhatsApp. Date clashes, advance payments and event preparation were tracked by hand, and customers had no way to see availability or follow the status of their booking.",
    solution:
      "A public website that presents the venue, menus and gallery, connected to a booking system. Customers see free dates and Day / Night slots and send requests; the server allows only one booking per date, hall and slot. A Super Admin panel runs bookings, the calendar, payments, quotations, event preparation, vendors and reviews — and every change is audited.",
    features: [
      {
        title: "Public website",
        items: [
          "Venue, stages and décor, events, menus and gallery with video reels",
          "Google rating and real guest reviews",
          "WhatsApp inquiry and booking calls to action",
          "Search-engine metadata, structured data and sitemap",
        ],
      },
      {
        title: "Booking and customer portal",
        items: [
          "Live availability of dates and Day / Night slots",
          "Booking requests from verified accounts (email or Google sign-in)",
          "Booking status timeline, change and cancellation requests",
          "Quotations, payment history and receipt PDFs",
          "In-app notifications and reviews of completed events",
        ],
      },
      {
        title: "Admin panel",
        items: [
          "Dashboard with new-request alerts, booking review and staff-created bookings",
          "Calendar in month, week and day views",
          "Payments (cash, bank, cheque), voids with a reason, numbered quotations and receipts",
          "Event sheets with preparation checklist, status and vendor assignments",
          "Communication centre with prepared WhatsApp messages",
          "Review moderation, customers, reports and versioned business settings",
        ],
      },
    ],
    verifiedBy: "Checked against the source code and the live site. The repository is private.",
    engineering: [
      "Firestore transactions enforce one booking per date, hall and slot, and re-check the balance before each payment — two admins can't double-book a slot or overpay a booking.",
      "Issued quotations and receipts are immutable snapshots; payments are voided with a reason, never deleted, and every admin change is written to an audit log.",
      "Super Admin access comes from a server-set role; payments, prices and cancellations require a fresh sign-in within 15 minutes, with optional TOTP two-step sign-in.",
      "Nonce-based Content Security Policy, secure httpOnly session cookies and rate limits on sign-in, availability and booking endpoints.",
      "Booking-engine unit tests plus Firestore and security-rules tests on the Firebase emulator.",
    ],
    outcome:
      "Live at sadiqpearlmarquee.com, built in phases: booking engine, customer portal, admin panel, payments and quotations, event operations, notifications, reviews and security hardening.",
    tier: "featured",
  },
  {
    slug: "sk-web-studio-lead-engine",
    title: "SK Web Studio Lead Engine",
    kind: "Lead discovery and qualification system",
    summary:
      "An internal system that stores verified business prospects, scores them on evidence, audits their websites and prepares outreach drafts that are never sent without approval.",
    year: "2026",
    role: "Design and development",
    status: "Private · internal tool",
    stack: ["Python 3.11", "SQLite", "Flask", "openpyxl", "Node.js", "Playwright", "GitHub Actions"],
    links: [],
    privateNote:
      "The repository is private because it works with real business contact data. A walkthrough can be arranged on request.",
    cover: null,
    highlights: ["Evidence-based scoring", "Automated site audits", "Human approval required"],
    gallery: [],
    problem:
      "Finding clients through cold outreach produces lists of unverified leads, generic messages and no record of why a lead was contacted. Without evidence and scoring, effort goes to businesses that have no real need.",
    solution:
      "A command-line tool and local browser dashboard over one SQLite database. Leads are added with their source, checked for duplicates, scored on verified facts and their websites audited automatically. Outreach drafts are generated only for eligible leads and need explicit approval — the software contains no code that sends messages.",
    features: [
      {
        title: "Lead database",
        items: [
          "Lead records with source evidence and duplicate detection",
          "CSV import with a validation preview before anything is written",
          "Master CSV / Excel export and daily snapshots",
        ],
      },
      {
        title: "Qualification and scoring",
        items: [
          "Entry check plus an evidence-based priority (Hot / Warm / Cold / Rejected)",
          "Unknown facts are recorded as unknown and can never raise a lead's priority",
          "Score history for every re-score, with an explanation of each result",
        ],
      },
      {
        title: "Website audits",
        items: [
          "Automated check of a prospect's site at phone size with Playwright",
          "Broken internal links, missing image alt text, viewport and outdated copyright year",
          "Stores only counts of contact links, never the contact values",
        ],
      },
      {
        title: "Outreach preparation",
        items: [
          "Personalised drafts built only from stored, sourced facts",
          "Eligibility re-checked at approval time",
          "Approve / reject workflow — sending is always manual",
        ],
      },
      {
        title: "Dashboard and operations",
        items: [
          "Browser dashboard: overview, leads, outreach, import, reports, settings",
          "Daily and weekly reports",
          "Backups, restore and a health-check command",
        ],
      },
    ],
    engineering: [
      "More than 240 unit and integration tests, run in CI with a lint gate.",
      "A privacy scan keeps live lead data out of version control.",
      "The dashboard binds to localhost by default and shares the same database as the CLI.",
    ],
    verifiedBy: "Checked against the source code and its test suite. The repository is private.",
    tier: "featured",
  },
  {
    slug: "italian-shoes",
    title: "Italian Shoes",
    kind: "E-commerce store and admin panel",
    summary:
      "An online store for a footwear retailer with a 3D product hero, server-priced checkout and an admin panel where the owner manages products, stock, delivery and content.",
    year: "2026",
    role: "Design and full-stack development",
    status: "Live",
    client: "Italian Shoes, Sarai Alamgir",
    stack: ["JavaScript", "Vite", "Three.js", "Firebase Auth", "Cloud Firestore", "Vercel Functions", "Vercel Blob", "Zod"],
    links: [
      { label: "Live store", href: "https://italian-shoes.vercel.app", kind: "live" },
      { label: "Source code", href: "https://github.com/sheharyar-khan789/italian-shoes", kind: "code" },
    ],
    cover: {
      src: "/images/work/italian-shoes.webp",
      alt: "Italian Shoes storefront with an editorial headline and an interactive 3D sneaker on a pedestal",
      caption: "Storefront home page with the interactive 3D product hero",
      source: "italian-shoes.vercel.app",
      width: 1440,
      height: 656,
    },
    mobile: { src: "/images/work/italian-shoes-mobile.webp", alt: "Italian Shoes storefront on a phone", caption: "Storefront on mobile", source: "italian-shoes.vercel.app", width: 585, height: 1266 },
    highlights: ["Server-priced checkout", "Admin panel", "3D product hero"],
    gallery: [],
    problem:
      "A local shoe shop needed to sell online without a platform subscription, while keeping prices, stock and delivery charges under the owner's control and safe from tampering in the browser.",
    solution:
      "A storefront and admin panel backed by Firebase. Everything the shop sells and says comes from the database. At checkout the server re-prices the order in a single transaction, reserves stock and applies coupons, so the browser can never set a price, discount or delivery charge.",
    features: [
      {
        title: "Storefront",
        items: [
          "Catalogue by category with search and a size guide",
          "Interactive 3D product hero (Three.js)",
          "Customer accounts with order tracking",
          "Policy pages managed by the owner",
        ],
      },
      {
        title: "Ordering",
        items: [
          "Server-side delivery quotes by city",
          "Transactional order placement that prevents overselling",
          "Coupons and cash-on-delivery orders",
        ],
      },
      {
        title: "Admin panel",
        items: [
          "Products with photos, colours, sizes and stock",
          "Delivery methods and charges, banners, FAQs and settings",
          "Order management for staff",
        ],
      },
    ],
    engineering: [
      "Firestore security rules and server logic tested against the Firebase emulators.",
      "One check command runs a secret scan, lint, type-check, unit tests and the production build.",
    ],
    verifiedBy: "Checked against the public repository and the live store.",
    tier: "featured",
  },
  {
    slug: "pakistan-electricity-calculator",
    title: "Pakistan Electricity Calculator",
    kind: "Public utility web tool",
    summary:
      "A bill-check and calculator site for Pakistani electricity consumers covering all twelve distribution companies, with provider-specific reference-number validation.",
    year: "2026",
    role: "Design and development",
    status: "Live",
    stack: ["Next.js", "React", "TypeScript"],
    links: [
      { label: "Live site", href: "https://pakistan-electricity-calculator.vercel.app", kind: "live" },
      { label: "Source code", href: "https://github.com/sheharyar-khan789/pakistan-electricity-calculator", kind: "code" },
    ],
    cover: {
      src: "/images/work/electricity-calculator.webp",
      alt: "Pakistan Electricity Calculator home page with a bill check form",
      caption: "Bill check with provider selection and reference-number validation",
      source: "pakistan-electricity-calculator.vercel.app",
        width: W,
      height: H,
    },
    mobile: { src: "/images/work/electricity-calculator-mobile.webp", alt: "Pakistan Electricity Calculator bill check on a phone", caption: "Bill check on mobile", source: "pakistan-electricity-calculator.vercel.app", width: 585, height: 1266 },
    highlights: ["12 distribution companies", "Format validation", "No sign-up"],
    gallery: [],
    problem:
      "Consumers have to find the right official bill page for their distribution company and often enter reference numbers in the wrong format.",
    solution:
      "A fast site that validates the number for the selected provider and sends the user to that provider's official bill page — the number stays in the browser — plus bill calculators and plain-language guides.",
    features: [
      {
        title: "Features",
        items: [
          "Bill check for LESCO, IESCO, MEPCO, FESCO, GEPCO, PESCO, HESCO, SEPCO, QESCO, TESCO, HAZECO and K-Electric",
          "Reference-number and customer-ID format rules per provider",
          "Electricity bill calculators and provider pages",
          "Guides, with every tool labelled by its current status",
        ],
      },
    ],
    verifiedBy: "Checked against the live site and the public repository.",
    tier: "more",
  },
  {
    slug: "autofixhub",
    title: "AutoFixHub",
    kind: "Automotive knowledge platform",
    summary:
      "A repair-knowledge site with guides, warning-light and fault-code explanations, YouTube videos and a scroll-driven exploded-view vehicle animation.",
    year: "2026",
    role: "Design and development",
    status: "Live",
    stack: ["Next.js", "React", "Firebase", "Zod"],
    links: [
      { label: "Live site", href: "https://autofixhub.vercel.app", kind: "live" },
      { label: "Source code", href: "https://github.com/sheharyar-khan789/Autofixhub", kind: "code" },
    ],
    cover: {
      src: "/images/work/autofixhub.webp",
      alt: "AutoFixHub home page with a vehicle animation and repair guide navigation",
      caption: "Home page with the scroll-driven vehicle animation",
      source: "autofixhub.vercel.app",
        width: W,
      height: H,
    },
    mobile: { src: "/images/work/autofixhub-mobile.webp", alt: "AutoFixHub home page on a phone", caption: "Home page on mobile", source: "autofixhub.vercel.app", width: 585, height: 1266 },
    gallery: [],
    problem:
      "Owners of Volkswagen Group diesel and Toyota hybrid vehicles struggle to find reliable, structured explanations of faults before visiting a workshop.",
    solution:
      "A content platform organised around how people search — fault code, warning light, symptom or part — combining written guides with the channel's YouTube videos.",
    features: [
      {
        title: "Features",
        items: [
          "Searchable repair guides by vehicle and category",
          "Warning-light and fault-code explanations",
          "Latest YouTube videos on the site",
          "Scroll-driven exploded-view animation of a vehicle",
        ],
      },
    ],
    verifiedBy: "Checked against the live site and the public repository.",
    tier: "more",
  },
  {
    slug: "spicevilla",
    title: "SpiceVilla",
    kind: "Food ordering mobile app · Final Year Project",
    summary:
      "A React Native food ordering app with customer, admin and rider roles, built as a final-year project in a team of three.",
    year: "2025 – 2026",
    role: "Team of three — state management, payments and security",
    status: "Android APK",
    stack: ["React Native", "TypeScript", "Firebase", "Zustand", "Stripe", "Claude API"],
    links: [{ label: "Download APK (48 MB)", href: "/SpiceVilla.apk", kind: "download" }],
    cover: null,
    gallery: [],
    problem:
      "A restaurant ordering flow involves three parties — customers, the restaurant and riders — who each need their own view of the same order.",
    solution: "One app with three coordinated roles over Firebase, with Stripe payments and Claude API features.",
    features: [
      {
        title: "Features",
        items: ["Customer, admin and rider roles", "Menu, cart and checkout", "Stripe payment integration", "Order status shared across roles"],
      },
    ],
    engineering: [
      "Moved API keys out of the app to server-side handling.",
      "Added Firebase ID-token authentication middleware to protect server endpoints.",
    ],
    verifiedBy: "As documented for the Final Year Project; there is no public deployment to check against.",
    tier: "more",
  },
  {
    slug: "master-photos",
    title: "Master Photos",
    kind: "Studio website",
    summary:
      "A website for a photography, videography and cinematography studio in Jhelum, presenting its services, portfolio and team with direct WhatsApp and map contact.",
    year: "2026",
    role: "Design and development",
    status: "Live",
    stack: ["Next.js", "React", "TypeScript"],
    links: [
      { label: "Live site", href: "https://www.masterphotos85.store", kind: "live" },
      { label: "Source code", href: "https://github.com/sheharyar-khan789/Masterphotos", kind: "code" },
    ],
    cover: {
      src: "/images/work/master-photos.webp",
      alt: "Master Photos studio website hero with a camera on set",
      caption: "Home page",
      source: "masterphotos85.store",
        width: W,
      height: H,
    },
    mobile: { src: "/images/work/master-photos-mobile.webp", alt: "Master Photos studio website on a phone", caption: "Home page on mobile", source: "masterphotos85.store", width: 585, height: 1266 },
    gallery: [],
    problem: "The studio needed a credible web presence that shows its work and turns visitors into bookings.",
    solution: "A visual, portfolio-led site with service breakdowns, a team section and direct WhatsApp, phone and map contact.",
    features: [
      {
        title: "Features",
        items: [
          "Services: photography, videography, cinematography, printing and scanning",
          "Portfolio of wedding and event work",
          "Team section",
          "WhatsApp contact, studio location and Google Maps link",
        ],
      },
    ],
    verifiedBy: "Checked against the live site and the public repository.",
    tier: "more",
  },
  {
    slug: "mr-foodie",
    title: "Mr. Foodie",
    kind: "Restaurant ordering website",
    summary:
      "A menu-driven website for a pizza, burger and shawarma restaurant with deals, platters, a late-night offer and call-to-order.",
    year: "2026",
    role: "Design and development",
    status: "Live",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    links: [
      { label: "Live site", href: "https://mr-foodie-website.vercel.app", kind: "live" },
      { label: "Source code", href: "https://github.com/sheharyar-khan789/mr-foodie-website", kind: "code" },
    ],
    cover: {
      src: "/images/work/mr-foodie.webp",
      alt: "Mr. Foodie restaurant website hero with combo deals",
      caption: "Home page",
      source: "mr-foodie-website.vercel.app",
        width: W,
      height: H,
    },
    gallery: [],
    problem: "The restaurant's menu and deals lived in printed flyers and social posts that were hard to browse on a phone.",
    solution: "A fast, mobile-first menu site with categorised items, size variants, deals and one-tap ordering by phone.",
    features: [
      {
        title: "Features",
        items: ["Categorised menu with size and price variants", "Combo deals and platters", "Late-night offer section", "Family, birthday and celebration packages", "One-tap call ordering"],
      },
    ],
    verifiedBy: "Checked against the live site and the public repository.",
    tier: "more",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

// ---------------------------------------------------------------------------
// Services — grouped by the business outcome they serve
// ---------------------------------------------------------------------------

export type SolutionGroup = {
  id: string;
  label: string;
  title: string;
  problem: string;
  areas: { title: string; items: string[] }[];
  evidence: { label: string; slug: string }[];
};

export const solutionGroups: SolutionGroup[] = [
  {
    id: "platforms",
    label: "01",
    title: "Web platforms and business software",
    problem:
      "For organisations running operations on spreadsheets, paper and chat groups — or needing a website that actually brings in work.",
    areas: [
      {
        title: "Web development",
        items: ["Business websites", "E-commerce websites", "Custom web applications", "School management systems and ERP"],
      },
      { title: "Data analytics", items: ["Business dashboards", "Sales reporting", "Data visualisation"] },
    ],
    evidence: [
      { label: "Allied School Management System", slug: "allied-school-management-system" },
      { label: "Italian Shoes", slug: "italian-shoes" },
    ],
  },
  {
    id: "automation",
    label: "02",
    title: "Automation and AI assistants",
    problem: "For teams answering the same questions, booking appointments by hand and copying data between tools.",
    areas: [
      { title: "AI chatbots", items: ["Website chatbots", "WhatsApp customer support", "Appointment booking assistants"] },
      { title: "AI voice agents", items: ["Automated calling", "Customer support agents", "Appointment scheduling"] },
      {
        title: "Workflow automation",
        items: ["CRM workflows", "Email automation", "Lead management systems", "Business process automation"],
      },
    ],
    evidence: [
      { label: "AI timetable import in Allied", slug: "allied-school-management-system" },
      { label: "SK Web Studio Lead Engine", slug: "sk-web-studio-lead-engine" },
    ],
  },
  {
    id: "growth",
    label: "03",
    title: "Lead generation and marketing content",
    problem: "For businesses that need a steady pipeline of qualified prospects and content that holds attention.",
    areas: [
      {
        title: "Lead generation",
        items: ["Business prospect research", "Qualified lead discovery", "Outreach and lead management systems"],
      },
      { title: "AI video ads", items: ["Promotional videos", "Product advertisements", "Social media creatives"] },
    ],
    evidence: [{ label: "SK Web Studio Lead Engine", slug: "sk-web-studio-lead-engine" }],
  },
];

// Options for the contact form. The API route validates against these lists.
export const projectTypes = [
  "Business website",
  "E-commerce website",
  "Custom web application",
  "School management / ERP system",
  "AI chatbot",
  "AI voice agent",
  "Workflow automation",
  "Lead generation",
  "AI video ads",
  "Data analytics / dashboards",
  "Something else",
] as const;

export const budgetRanges = [
  "Under $500",
  "$500 – $1,500",
  "$1,500 – $5,000",
  "$5,000 – $15,000",
  "$15,000+",
  "Not sure yet",
] as const;

// ---------------------------------------------------------------------------
// How I build — each practice is visible in the projects above
// ---------------------------------------------------------------------------

export const practices = [
  {
    title: "Security by default",
    body: "Access is checked on the server and in the database, not just hidden in the interface. Rate-limited sign-in, CSRF checks, emulator-tested security rules and secrets kept server-side.",
  },
  {
    title: "Tested before it ships",
    body: "Automated test suites per module, run in CI with type-checking and linting before deployment.",
  },
  {
    title: "The server owns the numbers",
    body: "Prices, grades and totals are calculated on the server. The browser is never trusted with values that matter.",
  },
  {
    title: "Honest data",
    body: "Unknown stays unknown. Empty states say so plainly instead of showing sample content, and nothing is sent on anyone's behalf without approval.",
  },
  {
    title: "Built to be handed over",
    body: "TypeScript, validation at every boundary, setup documentation and settings the owner can change without a developer.",
  },
  {
    title: "Works on real devices",
    body: "Responsive layouts checked at phone and desktop sizes, accessible markup and pages that load quickly on mobile networks.",
  },
];

// ---------------------------------------------------------------------------
// Process and engagement
// ---------------------------------------------------------------------------

export const processSteps = [
  {
    title: "Discovery call",
    body: "We talk through the problem, the people who will use the system and what success looks like. You get honest advice, including when something isn't worth building.",
  },
  {
    title: "Scope and proposal",
    body: "A written scope with features, milestones, timeline and price. Anything uncertain is named as uncertain.",
  },
  {
    title: "Build in milestones",
    body: "Work is delivered in reviewable stages on a staging link, so you see progress early and can change direction cheaply.",
  },
  {
    title: "Test and launch",
    body: "Automated and manual testing on real devices, then deployment, domain set-up and handover notes.",
  },
  {
    title: "Support and improve",
    body: "Fixes, updates and new features after launch on a simple support arrangement.",
  },
];

export const engagementModels = [
  { title: "Fixed-scope project", body: "A defined build — website, platform or automation — with an agreed price and milestones." },
  { title: "Ongoing development", body: "Monthly hours for continuous improvement, maintenance and new modules on an existing system." },
  { title: "Agency and team support", body: "Development capacity for agencies and product teams, working inside your process and tools." },
];

export const reasons = [
  {
    title: "You work with the developer directly",
    body: "No account managers or hand-offs. The person you talk to is the person writing the code.",
  },
  { title: "Evidence you can check", body: "Live systems and public repositories you can open today, not mock-ups." },
  {
    title: "Business problems first",
    body: "Software shaped around how your organisation actually works — roles, approvals, money and reporting.",
  },
  {
    title: "Clear written communication",
    body: "Scope, progress and trade-offs in writing, so decisions are never lost in a call.",
  },
];

// ---------------------------------------------------------------------------
// Skills
// ---------------------------------------------------------------------------

export const skillGroups = [
  { title: "Languages", items: ["TypeScript", "JavaScript", "Python", "HTML", "CSS"] },
  { title: "Frontend", items: ["React", "Next.js", "React Native", "Tailwind CSS", "Three.js", "Vite"] },
  {
    title: "Backend and data",
    items: ["REST APIs", "Next.js route handlers", "Firebase Auth", "Cloud Firestore", "Firebase Storage", "PostgreSQL", "MySQL", "Prisma", "SQLite", "Flask"],
  },
  { title: "AI and automation", items: ["Claude API", "Playwright", "AI-assisted development", "Prompt engineering"] },
  { title: "Data and analytics", items: ["Pandas", "NumPy", "Power BI"] },
  {
    title: "Quality and delivery",
    items: ["Git and GitHub", "GitHub Actions", "Vercel", "Firebase emulator testing", "Role-based access control", "Security hardening"],
  },
];

// ---------------------------------------------------------------------------
// Experience and education
// ---------------------------------------------------------------------------

export const experience = [
  {
    period: "2025 – present",
    title: "Founder and full-stack developer",
    org: "SK Web Studio (independent)",
    body: "Websites, web platforms and automation tools for businesses and institutions — from requirements and design through deployment and maintenance.",
  },
  {
    period: "2025 – 2026",
    title: "Final Year Project — SpiceVilla",
    org: "University of Education, Lahore",
    body: "Multi-role React Native food ordering app built in a team of three; responsible for state management, payments and security hardening.",
  },
  {
    period: "1 month",
    title: "Supply chain management placement",
    org: "Condis Company",
    body: "Practical experience in a supply chain management work environment.",
  },
];

// ---------------------------------------------------------------------------
// FAQ
// ---------------------------------------------------------------------------

export const faqs = [
  {
    q: "Do you work with clients outside Pakistan?",
    a: "Yes. Projects run remotely with written scopes, regular progress updates and staging links you can review at any time. Calls are scheduled to suit your time zone.",
  },
  {
    q: "Are you a solo developer or a team?",
    a: "SK Web Studio is an independent studio led by me. I personally handle design, development, testing and deployment, so you always know who is responsible for your project. If a project needs more capacity than I can give it, I will say so before we start.",
  },
  {
    q: "What does a typical project cost?",
    a: "It depends on scope — a business website is a very different job from a multi-role platform. After a short discovery call you receive a written proposal with a fixed price or a monthly estimate.",
  },
  {
    q: "Who owns the code and the accounts?",
    a: "You do. Hosting, domains and databases are set up in your own accounts wherever possible, and the source code is handed over on completion.",
  },
  {
    q: "Can you take over or improve an existing system?",
    a: "Yes. I start with an audit of the code and set-up, then propose fixes and improvements in priority order — security and data-loss risks first.",
  },
  {
    q: "What happens after launch?",
    a: "You get handover notes and a support period for fixes. Maintenance and new features can continue on a monthly arrangement.",
  },
];

// ---------------------------------------------------------------------------
// Proof points (all countable from the projects above / their repositories)
// ---------------------------------------------------------------------------

export const stats = [
  { value: projects.length, suffix: "", label: "Projects shipped", note: "Platforms, stores, venue systems and a mobile app" },
  { value: projects.filter((p) => p.status === "Live").length, suffix: "", label: "Live deployments", note: "Open any of them today" },
  { value: 4, suffix: "", label: "Role portals", note: "In the Allied school platform" },
  { value: 240, suffix: "+", label: "Automated tests", note: "In the Lead Engine alone" },
];

// How engagements are run — commitments shown to prospective clients.
export const commitments = [
  { icon: "user", title: "Direct access to the developer", body: "You talk to the person designing and writing your software — no account managers, no hand-offs." },
  { icon: "doc", title: "Written scope, clear pricing", body: "Features, milestones, timeline and a fixed price or monthly estimate — agreed in writing before work begins." },
  { icon: "eye", title: "Progress you can see", body: "Regular updates and a staging link, so you review real software throughout — not just at the end." },
  { icon: "key", title: "You own everything", body: "Code, domains, hosting and databases live in your accounts. Full source handed over on completion." },
  { icon: "shield", title: "Security from day one", body: "Server-side access control, validated input, tested security rules and secrets kept off the client." },
  { icon: "life", title: "Support after launch", body: "Fixes, improvements and new features continue on a simple monthly arrangement." },
];

export const nextSteps = [
  { title: "You send a brief", body: "A few lines about the problem, the users and any deadline." },
  { title: "We talk it through", body: "A short call to understand the requirements and constraints properly." },
  { title: "You get a written proposal", body: "Scope, milestones, timeline and a fixed price or monthly estimate." },
];

// ---------------------------------------------------------------------------
// Services — one card each, with the business problem it solves
// ---------------------------------------------------------------------------

export type Service = {
  icon: string;
  title: string;
  outcome: string;
  items: string[];
  evidence?: { label: string; slug: string };
  wide?: boolean;
};

export const services: Service[] = [
  {
    icon: "layout",
    title: "Web development",
    outcome: "Websites and web applications that replace spreadsheets, paper and manual follow-ups — from a business site to a full management system.",
    items: ["Business websites", "E-commerce websites", "Custom web applications", "School management systems and ERP"],
    evidence: { label: "See Allied School Management System", slug: "allied-school-management-system" },
    wide: true,
  },
  {
    icon: "bot",
    title: "AI chatbots",
    outcome: "Answer customers instantly, day and night, without growing the support team.",
    items: ["Website chatbots", "WhatsApp customer support", "Appointment booking assistants"],
  },
  {
    icon: "phone",
    title: "AI voice agents",
    outcome: "Handle routine calls and bookings automatically and hand complex ones to people.",
    items: ["Automated calling", "Customer support agents", "Appointment scheduling"],
  },
  {
    icon: "flow",
    title: "Workflow automation",
    outcome: "Remove repetitive admin by connecting the tools your team already uses.",
    items: ["CRM workflows", "Email automation", "Lead management systems", "Business process automation"],
    evidence: { label: "See the Lead Engine", slug: "sk-web-studio-lead-engine" },
  },
  {
    icon: "target",
    title: "Lead generation",
    outcome: "A steady pipeline of researched, qualified prospects instead of cold lists.",
    items: ["Business prospect research", "Qualified lead discovery", "Outreach and lead management"],
    evidence: { label: "See the Lead Engine", slug: "sk-web-studio-lead-engine" },
  },
  {
    icon: "chart",
    title: "Data analytics",
    outcome: "See sales, performance and operations clearly — and decide faster.",
    items: ["Business dashboards", "Sales reporting", "Data visualisation"],
  },
  {
    icon: "film",
    title: "AI video ads",
    outcome: "Promotional content produced quickly for campaigns and social channels.",
    items: ["Promotional videos", "Product advertisements", "Social media creatives"],
  },
];
