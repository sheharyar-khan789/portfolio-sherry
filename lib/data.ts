// ============================================================================
// SINGLE SOURCE OF TRUTH
// Update your links, projects, and info here. No component files need to
// change when you add a repo URL, swap a screenshot, or edit copy.
// ============================================================================

export const profile = {
  brand: "SK Web Studio",
  name: "Sheharyar Khan",
  initials: "SK",
  role: "Web Developer, Digital Solutions",
  roles: [
    "Web Developer",
    "React Native Developer",
    "Digital Solutions",
  ],
  location: "Jhelum, Pakistan",
  email: "Khansheharyar1122@gmail.com",
  phone: "+92 370 0594677",
  whatsappNumber: "923700594677",
  whatsappMessage: "Hi, I found your portfolio and I'd like to discuss a website project.",
  github: "https://github.com/sheharyar-khan789",
  linkedin: "https://linkedin.com/in/sheharyar-khan789",
  resumeUrl: "/Sheharyar_Khan_CV.pdf",
  summary:
    "I'm a web developer building modern, responsive websites and digital solutions for businesses — from restaurant ordering sites and studio portfolios to custom management systems and mobile apps. Real projects, shipped and live, not just mockups.",
  socials: [
    { label: "Instagram", handle: "@skweb.dev", url: "https://www.instagram.com/skweb.dev?stkn=MWlwaDBmdG96dTRvbg==" },
    { label: "TikTok", handle: "@sk.web.studio.web", url: "https://www.tiktok.com/@sk.web.studio.web" },
    { label: "Facebook", handle: "SK Web Studio", url: "https://www.facebook.com/share/1Dp9ztCFNt/" },
  ],
} as const;

export type Project = {
  slug: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  role: string;
  year: string;
  tech: string[];
  features: string[];
  // Leave URLs as "#" placeholders until real links exist — buttons stay
  // wired up and simply won't navigate anywhere destructive.
  githubUrl: string;
  liveUrl: string;
  apkUrl: string;
  hasRepo: boolean;
  hasLiveDemo: boolean;
  hasApk: boolean;
  cover: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "mr-foodie",
    title: "Mr. Foodie",
    category: "Restaurant / Food Ordering Website",
    tagline: "Full restaurant ordering website with live menu & deals",
    description:
      "A complete online ordering website for a pizza, burger & shawarma restaurant — full categorized menu with size/price variants, combo deals, a midnight offer countdown, family & birthday feast packages, and one-tap WhatsApp and call ordering.",
    role: "Design & Development",
    year: "2026",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    features: [
      "Full categorized menu with size variants",
      "Combo deals & bundle pricing",
      "Midnight offer countdown section",
      "Family & birthday feast packages",
      "WhatsApp & call-to-order CTAs",
      "Mobile-first, fast-loading build",
    ],
    githubUrl: "#",
    liveUrl: "https://mr-foodie-website.vercel.app/",
    apkUrl: "",
    hasRepo: false,
    hasLiveDemo: true,
    hasApk: false,
    cover: "/images/projects-preview.webp",
    featured: true,
  },
  {
    slug: "master-photos",
    title: "Master Photos",
    category: "Photography & Videography Studio Website",
    tagline: "Studio portfolio site for a photography & cinematography team",
    description:
      "A premium portfolio website for a Jhelum-based photography, videography and cinematography studio — service breakdown across weddings, events and corporate work, a filterable photo/film gallery, a team section, and a booking-ready contact flow with WhatsApp and a studio inquiry form.",
    role: "Design & Development",
    year: "2026",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    features: [
      "Filterable photo & film portfolio gallery",
      "Detailed service breakdown by category",
      "Team / crew section",
      "WhatsApp fast-booking CTA",
      "Studio inquiry contact form",
      "Google Maps location embed",
    ],
    githubUrl: "#",
    liveUrl: "https://www.masterphotos85.store",
    apkUrl: "",
    hasRepo: false,
    hasLiveDemo: true,
    hasApk: false,
    cover: "/images/about.webp",
    featured: true,
  },
  {
    slug: "dhoria-campus",
    title: "Dhoria Campus",
    category: "School Management System",
    tagline: "Role-based school management portal for admin, teachers & parents",
    description:
      "A cloud-based school management system with secure, role-based sign-in for admins, teachers, students and parents — built to cover the day-to-day administrative workflow of a campus from a single portal.",
    role: "Design & Development",
    year: "2026",
    tech: ["Web App", "Role-based Auth", "Responsive UI"],
    features: [
      "Four role-based portals — Admin, Teacher, Student, Parent",
      "Secure cloud-based sign-in",
      "Institutional-email login support",
      "Responsive dashboard-ready design",
    ],
    githubUrl: "#",
    liveUrl: "https://www.dhoriacampus.com",
    apkUrl: "",
    hasRepo: false,
    hasLiveDemo: true,
    hasApk: false,
    cover: "/images/laptop.webp",
    featured: true,
  },
  {
    slug: "spicevilla",
    title: "SpiceVilla",
    category: "Mobile Application — Food Ordering",
    tagline: "React Native food ordering app — customer, admin & rider",
    description:
      "A full-stack food ordering mobile app spanning three coordinated roles — customer, admin, and rider. Built as a Final Year Project with a team of three, supervised by Mr. Shahbaz Javed. Led the state management architecture, payment integration, and production security hardening, including moving API keys server-side and adding Firebase ID token authentication.",
    role: "Lead Developer · Team of 3",
    year: "2025 – 2026",
    tech: ["React Native", "Expo", "Firebase", "TypeScript", "Zustand", "Stripe"],
    features: [
      "Customer, rider & admin apps",
      "Firebase authentication",
      "Cart & checkout flow",
      "Stripe payments",
      "Live order tracking",
      "Push notifications",
    ],
    githubUrl: "#",
    liveUrl: "#",
    apkUrl: "/SpiceVilla.apk",
    hasRepo: false,
    hasLiveDemo: false,
    hasApk: true,
    cover: "/images/ai-objects.webp",
    featured: true,
  },
];

export type Service = {
  title: string;
  description: string;
};

export const services: Service[] = [
  {
    title: "Business Website Development",
    description: "Modern, professional websites that give a business a strong, credible online presence.",
  },
  {
    title: "Restaurant & Food Ordering Websites",
    description: "Menu-driven ordering sites with deals, combos, and WhatsApp/call-to-order flows.",
  },
  {
    title: "Photography & Portfolio Websites",
    description: "Gallery-led sites built to showcase visual work — filterable portfolios, team pages, and booking forms.",
  },
  {
    title: "School & Management Systems",
    description: "Role-based web systems for institutions — admin, staff and user portals from a single platform.",
  },
  {
    title: "Custom Web Applications",
    description: "Purpose-built web apps for specific business workflows, beyond a standard template site.",
  },
  {
    title: "Mobile App Development",
    description: "Cross-platform apps with React Native & Expo — from UI to backend and app-store-ready builds.",
  },
  {
    title: "Website Redesign & UI/UX Improvement",
    description: "Modernizing an existing site's design, usability and mobile experience.",
  },
  {
    title: "Responsive Web Development",
    description: "Interfaces that work cleanly across mobile, tablet, and desktop — no broken layouts.",
  },
  {
    title: "SEO Fundamentals & Performance",
    description: "On-page SEO, metadata, semantic structure, and Core Web Vitals-conscious builds.",
  },
  {
    title: "Website Maintenance & Support",
    description: "Ongoing updates, fixes, and support after launch.",
  },
];

export type ProcessStep = {
  title: string;
  detail: string;
};

export const process: ProcessStep[] = [
  { title: "Discover", detail: "Understand the business, the goal, and who the site needs to convert." },
  { title: "Plan", detail: "Map out pages, features, and content before any design work starts." },
  { title: "Design", detail: "Build a clean, modern visual direction suited to the brand." },
  { title: "Develop", detail: "Build it properly — responsive, accessible, and production-ready code." },
  { title: "Test", detail: "Check functionality, links, forms, and layout across real devices." },
  { title: "Launch", detail: "Deploy and go live." },
  { title: "Support", detail: "Stay available for fixes, updates, and future changes." },
];

export type FAQ = {
  question: string;
  answer: string;
};

export const faqs: FAQ[] = [
  {
    question: "What types of websites do you build?",
    answer: "Business websites, e-commerce and food ordering sites, portfolio and studio sites, school and management systems, landing pages, and custom web applications.",
  },
  {
    question: "Can you build a custom web application?",
    answer: "Yes — beyond template sites, I build purpose-built web apps and management systems tailored to a specific workflow.",
  },
  {
    question: "Can you redesign an existing website?",
    answer: "Yes, I can modernize the design, improve usability, and make an existing site properly responsive.",
  },
  {
    question: "Do you build mobile-responsive websites?",
    answer: "Every site is built responsive by default — mobile, tablet, laptop, and desktop.",
  },
  {
    question: "Can you integrate WhatsApp ordering or contact?",
    answer: "Yes — WhatsApp click-to-chat with pre-filled messages is a standard part of my project and contact builds.",
  },
  {
    question: "Can you provide maintenance and support?",
    answer: "Yes, ongoing maintenance and support is available after launch.",
  },
  {
    question: "How can I start a project?",
    answer: "Reach out on WhatsApp or email with a short description of what you need, and I'll follow up from there.",
  },
];

export const whyWorkWithMe: string[] = [
  "Modern, responsive design on every project",
  "Business-focused solutions, not generic templates",
  "Mobile-friendly experiences by default",
  "Clean, maintainable development practices",
  "Clear, direct communication",
  "Support available after launch",
];

export type TimelineEntry = {
  year: string;
  title: string;
  detail: string;
  status: "past" | "current" | "future";
};

export const timeline: TimelineEntry[] = [
  { year: "2022", title: "Started BSIT", detail: "University of Education, Lahore", status: "past" },
  { year: "2023", title: "Learned Web Development", detail: "HTML, CSS, JavaScript foundations", status: "past" },
  { year: "2024", title: "Started React Native", detail: "Mobile app development track", status: "past" },
  { year: "2025", title: "Founded SK Web Studio", detail: "SpiceVilla, Mr. Foodie, Master Photos & more", status: "past" },
  { year: "2026", title: "Building for real clients", detail: "Dhoria Campus, production web & mobile work", status: "current" },
];

export type SkillGroup = {
  category: string;
  items: { name: string; icon: string }[];
};

// icon values map to react-icons component names, resolved in Skills.tsx
export const skills: SkillGroup[] = [
  {
    category: "Web Development",
    items: [
      { name: "HTML5", icon: "SiHtml5" },
      { name: "CSS3", icon: "SiCss3" },
      { name: "JavaScript", icon: "SiJavascript" },
      { name: "TypeScript", icon: "SiTypescript" },
      { name: "React", icon: "SiReact" },
      { name: "Next.js", icon: "SiExpo" },
      { name: "Tailwind CSS", icon: "SiCss3" },
    ],
  },
  {
    category: "Mobile & Backend",
    items: [
      { name: "React Native", icon: "SiReact" },
      { name: "Expo", icon: "SiExpo" },
      { name: "Firebase", icon: "SiFirebase" },
    ],
  },
  {
    category: "Programming & Data",
    items: [
      { name: "Python", icon: "SiPython" },
      { name: "NumPy", icon: "SiNumpy" },
      { name: "Pandas", icon: "SiNumpy" },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git", icon: "SiGit" },
      { name: "GitHub", icon: "SiGithub" },
    ],
  },
];

export const siteConfig = {
  title: "SK Web Studio — Web Developer, Digital Solutions",
  description:
    "SK Web Studio builds modern websites and digital solutions for businesses — restaurant ordering sites, portfolio sites, school management systems, custom web apps, and mobile apps.",
  url: "https://sheharyar-khan.vercel.app",
} as const;
