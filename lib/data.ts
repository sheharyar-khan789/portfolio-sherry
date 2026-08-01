// ============================================================================
// SINGLE SOURCE OF TRUTH
// Update your links, projects, and info here. No component files need to
// change when you add a repo URL, swap a screenshot, or edit copy.
// ============================================================================

export const profile = {
  name: "Sheharyar Khan",
  initials: "SK",
  role: "Final Year BSIT Student",
  roles: [
    "React Native Developer",
    "Aspiring AI & ML Engineer",
    "Software Developer",
  ],
  location: "Sarai Alamgir, Pakistan",
  email: "khansheharyar987@gmail.com",
  phone: "+92 370 0594677",
  // TODO: confirm final GitHub username — currently unconfirmed in source material.
  github: "https://github.com/sheharyar-khan789",
  linkedin: "https://linkedin.com/in/sheharyar-khan789",
  resumeUrl: "/Sheharyar_Khan_CV.pdf",
  summary:
    "Final-year BSIT student from Pakistan with a strong passion for software engineering, mobile development, and artificial intelligence. I enjoy solving real-world problems with technology — currently deepening my skills in Python, Machine Learning, and React Native while shipping practical, end-to-end projects.",
  education: {
    degree: "BSIT",
    institution: "University of Education, Lahore",
    period: "2022 – 2026",
    detail: "Final semester in progress · CGPA 3.5 / 4.0",
  },
  goals: [
    "Become an AI & Machine Learning Engineer",
    "Build intelligent, real-world software",
    "Pursue an MS in Computer Science / AI in Germany or Italy",
  ],
} as const;

export type Project = {
  slug: string;
  title: string;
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
  hasRepo: boolean;
  hasLiveDemo: boolean;
  cover: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "spicevilla",
    title: "SpiceVilla",
    tagline: "Modern React Native food ordering application",
    description:
      "A full-stack food ordering platform built for a local business, spanning three coordinated apps — customer, admin, and rider. Built as a Final Year Project with a team of three, supervised by Mr. Shahbaz Javaid. I led the state management architecture, payment integration, and production security hardening.",
    role: "Final Year Project · Team of 3 · Lead Developer",
    year: "2025 – 2026",
    tech: ["React Native", "Expo", "Firebase", "TypeScript", "Zustand", "Stripe"],
    features: [
      "Customer, Rider & Admin apps",
      "Firebase authentication",
      "Cart & checkout flow",
      "Stripe payments",
      "Live order tracking",
      "Push notifications",
    ],
    githubUrl: "#",
    liveUrl: "#",
    hasRepo: false,
    hasLiveDemo: false,
    cover: "/images/projects-preview.webp",
    featured: true,
  },
  {
    slug: "smart-fitness",
    title: "Smart Fitness App",
    tagline: "Workout, step & calorie tracking app",
    description:
      "A fitness tracking application designed around daily consistency — step counting, calorie tracking, workout plans, and reminders wrapped in a clean, modern interface.",
    role: "Independent Project",
    year: "2025",
    tech: ["React Native", "Expo", "Firebase"],
    features: [
      "Workout tracking",
      "Calorie counter",
      "Step counter",
      "Daily progress view",
      "Modern UI",
    ],
    githubUrl: "#",
    liveUrl: "#",
    hasRepo: false,
    hasLiveDemo: false,
    cover: "/images/ai-objects.webp",
    featured: true,
  },
  {
    slug: "school-management",
    title: "School Management Website",
    tagline: "Responsive student & records web app",
    description:
      "A responsive web application for managing school records — built to cover the day-to-day administrative workflow of a small institution, from student profiles to reporting.",
    role: "Independent Project",
    year: "2024",
    tech: ["HTML", "CSS", "JavaScript"],
    features: [
      "Student management",
      "Teacher management",
      "Dashboard overview",
      "Reports",
    ],
    githubUrl: "#",
    liveUrl: "#",
    hasRepo: false,
    hasLiveDemo: false,
    cover: "/images/laptop.webp",
    featured: false,
  },
  {
    slug: "frontend-clones",
    title: "Frontend Clone Projects",
    tagline: "Responsive UI clones — HTML, CSS, JS & React",
    description:
      "A set of 3–4 responsive interface clones built to practice front-end fundamentals and component-driven thinking, from static HTML/CSS builds to React implementations.",
    role: "Independent Practice",
    year: "2023 – 2024",
    tech: ["HTML", "CSS", "JavaScript", "React"],
    features: [
      "Pixel-accurate layouts",
      "Fully responsive",
      "Component-based builds",
    ],
    githubUrl: "#",
    liveUrl: "#",
    hasRepo: false,
    hasLiveDemo: false,
    cover: "/images/about.webp",
    featured: false,
  },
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
  { year: "2025", title: "Built Real Projects", detail: "SpiceVilla, Smart Fitness & more", status: "past" },
  { year: "2026", title: "Learning AI & Machine Learning", detail: "Python, ML foundations, final semester", status: "current" },
  { year: "Next", title: "MS in Germany or Italy", detail: "Computer Science / Artificial Intelligence", status: "future" },
];

export type SkillGroup = {
  category: string;
  items: { name: string; icon: string }[];
};

// icon values map to react-icons component names, resolved in Skills.tsx
export const skills: SkillGroup[] = [
  {
    category: "Programming",
    items: [
      { name: "Python", icon: "SiPython" },
      { name: "JavaScript", icon: "SiJavascript" },
      { name: "TypeScript", icon: "SiTypescript" },
      { name: "HTML5", icon: "SiHtml5" },
      { name: "CSS3", icon: "SiCss3" },
    ],
  },
  {
    category: "Frameworks",
    items: [
      { name: "React Native", icon: "SiReact" },
      { name: "Expo", icon: "SiExpo" },
      { name: "React", icon: "SiReact" },
    ],
  },
  {
    category: "Backend & Tools",
    items: [
      { name: "Firebase", icon: "SiFirebase" },
      { name: "Git", icon: "SiGit" },
      { name: "GitHub", icon: "SiGithub" },
    ],
  },
  {
    category: "Currently Learning",
    items: [
      { name: "Machine Learning", icon: "SiScikitlearn" },
      { name: "Artificial Intelligence", icon: "TbBrain" },
      { name: "Data Science", icon: "SiNumpy" },
    ],
  },
];

export const siteConfig = {
  title: "Sheharyar Khan — Software Developer & Aspiring AI/ML Engineer",
  description:
    "Portfolio of Sheharyar Khan, a final-year BSIT student and React Native developer building real-world software and preparing for a career in AI & Machine Learning.",
  url: "https://sheharyar-khan.vercel.app",
};
