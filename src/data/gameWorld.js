import { PROJECTS } from "./projects";
import profileImg from "../assets/heroPhotonew_photo.webp";
import uniImg from "../assets/University.png";

export const GAME = {
  groundY: 420,
  worldWidth: 7600,
  playerStartX: 140,
  speed: { walk: 260, run: 430 },
};

export const CONTACT = {
  email: "mdmehedihasanroby@gmail.com",
  phone: "+8801626759496",
  whatsapp: "https://wa.link/8i0d7s",
  socials: [
    { label: "GitHub", href: "https://github.com/Mehedi-Hasan-18" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mehedi-hasan-85278b2a0/" },
    { label: "Facebook", href: "https://www.facebook.com/mehedi.hasan.312630/" },
    { label: "Instagram", href: "https://www.instagram.com/meheeeeedi_hasan/" },
    { label: "X", href: "https://x.com/MehediHasa48813" },
  ],
};

export const ABOUT = {
  name: "Mehedi Hasan",
  role: "Frontend Software Engineer",
  location: "Dhaka, Bangladesh",
  image: profileImg,
  bio: "Frontend-focused software engineer who builds responsive web applications with React, Next.js, and TypeScript. He also works across the stack, connecting interfaces to APIs and building useful product features.",
  bullets: [
    "Building modern, responsive web applications",
    "Solving algorithmic and coding challenges",
    "Creating content for aspiring students abroad",
    "Always learning and exploring new technologies",
  ],
};

export const EDUCATION = {
  degree: "Diploma in Information Technology",
  school: "University of Dhaka",
  location: "Dhaka, Bangladesh",
  period: "2023 - 2026",
  cgpa: "3.8 / 4.0",
  logo: uniImg,
  details: [
    "Relevant Coursework: Web Development, Data Structures, Database Systems",
    "Member: IT Club",
    "Capstone Project: E-commerce Web App with Django & React",
  ],
};

export const EXPERIENCE = {
  role: "Software Engineer (Frontend)",
  company: "tripbooking.ai",
  period: "May 2026 – Present",
  location: "Dhaka, Bangladesh",
  points: [
    "Improved application performance by optimizing React components, reducing page load times and delivering a smoother user experience.",
    "Developed and maintained scalable frontend features using React.js, TypeScript, Tailwind CSS, and modern JavaScript for hotel booking and CRM platforms.",
    "Integrated REST APIs and collaborated with backend developers to build responsive, user-friendly interfaces for B2B and customer-facing applications.",
    "Worked closely with designers, product managers, and engineers in an Agile environment to deliver high-quality features and improve overall user experience.",
  ],
};

export const SKILL_GROUPS = [
  { title: "Languages", items: ["Python", "TypeScript", "JavaScript (ES6+)", "SQL", "HTML", "CSS"] },
  { title: "Frontend", items: ["React.js", "Next.js", "Tailwind CSS", "Zustand", "Redux Toolkit", "DaisyUI"] },
  { title: "Backend & Data", items: ["Supabase", "PostgreSQL", "Row Level Security (RLS)", "Redis", "Django", "Node.js (Basics)", "Firebase"] },
  { title: "Auth & Security", items: ["Supabase Auth", "JWT Authentication", "Role-Based Access Control", "Secure Pairing and Revocation Flows"] },
  { title: "APIs", items: ["FastAPI", "Django REST Framework", "RESTful API Design", "Swagger/OpenAPI", "Postman"] },
  { title: "Workflow & Testing", items: ["Git/GitHub", "CI/CD (GitHub Actions)", "Vitest", "Docker (Basics)", "Vercel", "Netlify"] },
  { title: "Core Competencies", items: ["Full-Stack Development", "API Design", "Scalable Architecture", "Database Optimization", "Performance Tuning", "Agile Development"] },
  { title: "AI-Assisted Development", items: ["Claude", "Codex", "GitHub Copilot", "OpenCode"] },
];

export const ACTIVITIES = [
  {
    title: "CodeChef • 2★ Coder",
    stat: "County Rank: 1150",
    description: "Solved a wide range of algorithmic problems regularly, improving speed and accuracy through contests and practice sets.",
    href: "https://www.codechef.com/users/mehedi_hasan18",
  },
  {
    title: "Codeforces • 1035 Max Rating",
    stat: "Max Rating: 1035",
    description: "Consistently participated in Codeforces rounds, sharpening problem-solving skills under time pressure.",
    href: "https://codeforces.com/profile/mehedi_hasan_18",
  },
  {
    title: "YouTube Content Creator",
    stat: "1000+ Subscribers",
    description: "Produce videos on Education and Study Abroad topics—planning, scripting, filming, and editing to deliver clear, helpful content.",
    href: "https://www.youtube.com/@meheeeedi_hasan",
  },
];

export const YOUTUBE = {
  channelUrl: "https://youtube.com/@meheeeedi_hasan",
  videos: [
    { id: "8L_TqjwJ85M", title: "The Pros and Cons of Studying in Malaysia" },
    { id: "9cZEJtiXujI", title: "Malaysia Student Visa 2026 — Complete Guide" },
    { id: "D4VrvMYdOCU", title: "Living Cost in Malaysia" },
    { id: "EU6mn8FzNx0", title: "Two Major Updates About German Student Visa" },
    { id: "JI1xVT4wATw", title: "Study in China from Bangladesh — Complete Guide" },
  ],
};

// World stops in left-to-right order. "projects" expands into one building per project.
export const STOPS = [
  { id: "start", kind: "start", label: "Start", x: 140 },
  { id: "about", kind: "about", label: "About", x: 760 },
  { id: "education", kind: "education", label: "Education", x: 1450 },
  { id: "experience", kind: "experience", label: "Experience", x: 2140 },
  { id: "skills", kind: "skills", label: "Skills", x: 2830 },
  // Project buildings (one per repo project)
  ...PROJECTS.map((p, i) => ({
    id: `project-${p.id}`,
    kind: "project",
    label: p.title,
    shortLabel: p.id === "tripbooking-public" ? "tripbooking.ai" : p.title.split("—")[0].trim(),
    x: 3600 + i * 620,
    project: p,
  })),
  { id: "activities", kind: "activities", label: "Activities", x: 3600 + PROJECTS.length * 620 + 520 },
  { id: "youtube", kind: "youtube", label: "YouTube", x: 3600 + PROJECTS.length * 620 + 1260 },
  { id: "contact", kind: "contact", label: "Contact", x: 3600 + PROJECTS.length * 620 + 2000 },
];

// Total width derived from last stop.
export const WORLD_WIDTH = Math.max(GAME.worldWidth, STOPS[STOPS.length - 1].x + 900);
