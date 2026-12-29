import PhiMart from "../assets/PhiMart.webp";
import PhiMart1 from "../assets/PhiMart1.webp";
import PhiMart2 from "../assets/PhiMart2.webp";
import DailyNews from "../assets/DailyNews.webp";
import DailyNews1 from "../assets/DailyNews1.webp";
import DailyNews2 from "../assets/DailyNews2.webp";
import tripbooking_public from "../assets/tripbooking_public.webp";
import syncme from "../assets/syncme.png";

// Canonical project data used by the Projects section, project detail pages, and the /play game world.
export const PROJECTS = [
  {
    id: "tripbooking-public",
    title: "tripbooking.ai — AI Hotel Booking Platform",
    tagline: "AI hotel booking platform built with React & TypeScript",
    summary:
      "tripbooking.ai is a public hotel-booking platform for people planning hotel stays. Mehedi Hasan contributed as a Frontend Developer, building responsive and reusable interfaces with React, TypeScript, and Tailwind CSS. His work included REST API integration, performance optimization, and collaboration with designers and backend engineers across desktop and mobile experiences.",
    problem:
      "The public booking experience needs responsive interfaces that present hotel and booking information while connecting to REST APIs.",
    role:
      "Mehedi Hasan worked as a Frontend Developer, building and maintaining reusable UI components, integrating REST APIs, and optimizing performance.",
    outcome:
      "The project description documents responsive interface development, REST API integration, and performance optimization; it provides no measured outcome.",
    image: tripbooking_public,
    imageSize: [1902, 887],
    imageSizes: [[1902, 887]],
    shortDescription:
      "Contributed to the development of a production AI-powered hotel booking platform as a Frontend Developer.",
    fullDescription:
      "As a Frontend Developer at tripbooking.ai, I worked on the company's public-facing hotel booking platform, developing new features and maintaining existing ones. I built responsive and reusable UI components using React, TypeScript, and Tailwind CSS, integrated REST APIs, optimized application performance, and collaborated closely with UI/UX designers, backend engineers, and product managers to deliver a seamless hotel booking experience across desktop and mobile devices.",
    technologies: [
      "React",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "REST API",
      "Git",
      "Responsive Design",
      "Frontend Development",
    ],
    features: [
      "Developed and maintained production-ready frontend features for the public booking platform.",
      "Built reusable, responsive UI components using React, TypeScript, and Tailwind CSS.",
      "Integrated REST APIs to display hotel listings, booking information, and dynamic content.",
      "Optimized application performance to improve loading speed and user experience.",
      "Collaborated with UI/UX designers and backend developers to deliver new features.",
      "Participated in code reviews, bug fixes, and continuous improvements within an Agile development team.",
    ],
    images: [tripbooking_public],
    liveUrl: "https://tripbooking.ai",
    codeUrl: "",
    highlights: [
      "Frontend Development",
      "Production Application",
      "Responsive UI",
      "REST API Integration",
      "Performance Optimization",
    ],
  },
  {
    id: "syncme",
    title: "SyncMe — Shared Clipboard for All Devices",
    tagline: "Peer-to-peer clipboard synced live across your devices",
    summary:
      "SyncMe is a shared clipboard for people who want to move text between their own phones, laptops, and tablets. Mehedi Hasan built it with React, TypeScript, WebRTC, Supabase, and Yjs. Devices exchange clipboard content peer-to-peer, while Supabase stores workspace and device membership metadata rather than clipboard content.",
    problem:
      "SyncMe addresses the need to share clipboard text across a person's devices without storing that content on a server.",
    role:
      "Mehedi Hasan built the application using React and TypeScript, with WebRTC for peer-to-peer transfers, Yjs for collaborative text merging, and Supabase for workspace management.",
    outcome:
      "The project is designed so clipboard text travels peer-to-peer and is not stored on a server; no measured performance results are listed.",
    image: syncme,
    imageSize: [1918, 887],
    imageSizes: [[1918, 887]],
    shortDescription:
      "A peer-to-peer shared clipboard that keeps text in sync across phones, laptops, and tablets — with nothing stored on a server.",
    fullDescription:
      "SyncMe gives every device you own one shared clipboard. Instead of emailing links to yourself or pasting snippets into a chat, you can type on your phone and watch the text appear instantly on your laptop. Devices connect directly over encrypted WebRTC, so clipboard content always stays peer-to-peer and is never stored on a server. Supabase holds only membership metadata — workspaces, devices, and hashed pairing codes — while Yjs CRDTs merge simultaneous edits instead of overwriting them. Pairing is secured with short-lived, single-use QR codes approved from a trusted device, and any device can be revoked instantly.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Vite",
      "Supabase",
      "PostgreSQL",
      "Row Level Security",
      "Supabase Auth",
      "Realtime",
      "WebRTC",
      "PeerJS",
      "Yjs",
      "Vitest",
      "GitHub Actions",
      "Vercel",
    ],
    features: [
      "Real-time shared clipboard synced peer-to-peer over encrypted WebRTC.",
      "Yjs CRDT text merging so simultaneous edits combine instead of overwriting.",
      "Private workspaces with QR-code device pairing and trusted-device approval.",
      "Short-lived, single-use pairing codes with per-device revocation.",
      "Zero clipboard content on servers — Supabase stores only membership metadata.",
      "Supabase anonymous auth, Postgres, RLS, and Realtime for workspace management.",
      "Responsive Vite + React + TypeScript + Tailwind SPA deployed on Vercel.",
      "Vitest suite covering sync, pairing, and the transfer protocol.",
    ],
    images: [syncme],
    liveUrl: "https://sync-me-theta.vercel.app",
    codeUrl: "https://github.com/Mehedi-Hasan-18/SyncMe",
    highlights: [
      "Peer-to-Peer Sync",
      "Secure Device Pairing",
      "Zero Server Content",
    ],
  },
  {
    id: "phimart",
    title: "PhiMart",
    tagline: "Full-stack e-commerce platform with auth & admin dashboard",
    summary:
      "PhiMart is an e-commerce platform for online shoppers, built by Mehedi Hasan with a React frontend and Django REST APIs. It brings product listings together with JWT-based authentication and an admin dashboard for product management. Its responsive interface uses Tailwind CSS and connects frontend shopping features to backend services.",
    problem:
      "The project brings product listings, user authentication, and product management together in a responsive e-commerce application.",
    role:
      "Mehedi Hasan developed the React frontend, integrated Django REST APIs, implemented JWT authentication, and built the admin dashboard.",
    outcome:
      "The existing project description reports a 70% reduction in product-management time and a 95% mobile compatibility score.",
    image: PhiMart,
    imageSize: [1909, 819],
    imageSizes: [[1909, 819], [1917, 876], [1906, 873]],
    shortDescription:
      "A full-stack e-commerce platform handling product listings, integrating Django REST APIs with React frontend.",
    fullDescription:
      "PhiMart is a comprehensive e-commerce solution designed to handle modern online shopping requirements. The platform seamlessly integrates Django REST APIs with a React-based frontend, providing a smooth user experience across all devices. We implemented a secure user authentication system with JWT tokens and developed a powerful admin dashboard that reduces product management time by 70%. The responsive design, built using Tailwind CSS, achieves 95% mobile compatibility score and ensures accessibility across all devices.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Tailwind CSS",
      "Vite",
      "Supabase",
      "Vercel",
      "Django",
      "RESTful API",
      "JWT Authentication",
    ],
    features: [
      "Full-stack e-commerce platform with product listings",
      "Secure JWT-based user authentication system",
      "Admin dashboard for product management",
      "Shopping cart and checkout functionality",
      "Order tracking and management",
      "Responsive design optimized for mobile",
      "95% mobile compatibility score",
      "70% reduction in product management time",
    ],
    images: [PhiMart, PhiMart1, PhiMart2],
    liveUrl: "https://phiimart.netlify.app/",
    codeUrl: "https://github.com/Mehedi-Hasan-18/PhiMart-Client",
    highlights: ["Secure Authentication", "Admin Dashboard", "Mobile Optimized"],
  },
  {
    id: "dailynews",
    title: "Daily News",
    tagline: "Scalable news platform with JWT auth and 99.9% uptime",
    summary:
      "Daily News is a responsive news platform for readers, created by Mehedi Hasan with a React frontend and Django REST APIs. It combines news listings with JWT-based authentication and admin endpoints for content management. The project demonstrates connecting frontend features to backend APIs and organizing a mobile-first reading experience with Tailwind CSS.",
    problem:
      "The project brings news listings, authentication, and content-management endpoints together in a responsive application.",
    role:
      "Mehedi Hasan created the platform and worked on its React frontend, API integration, authentication, and responsive presentation.",
    outcome:
      "The existing project description reports 99.9% uptime, a 40% response-time reduction, and a 95% mobile compatibility score.",
    image: DailyNews,
    imageSize: [1550, 777],
    imageSizes: [[1908, 862], [1908, 874], [1910, 876]],
    shortDescription:
      "Created a scalable news platform handling news listings, integrating Django REST APIs with React frontend.",
    fullDescription:
      "Daily News is a scalable news platform built to handle high-traffic news listings and content delivery. The platform integrates Django REST APIs with a modern React frontend, providing a seamless reading experience. We architected a secure JWT-based authentication system and admin endpoints, achieving 99.9% uptime with 40% reduced response time. The responsive design using Tailwind CSS ensures 95% mobile compatibility, making news accessible to users on any device.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Tailwind CSS",
      "Vite",
      "Supabase",
      "Vercel",
      "Django",
      "RESTful API",
      "JWT Authentication",
    ],
    features: [
      "Scalable news platform with high-traffic handling",
      "Secure JWT-based authentication and authorization",
      "Admin endpoints for content management",
      "News categorization and filtering",
      "Search functionality across news articles",
      "99.9% uptime achievement",
      "40% response time reduction",
      "Responsive mobile-first design",
    ],
    images: [DailyNews, DailyNews1, DailyNews2],
    liveUrl: "https://dailyneeews.netlify.app/",
    codeUrl: "https://github.com/Mehedi-Hasan-18/Daily-News-Client",
    highlights: ["High Performance", "99.9% Uptime", "JWT Security"],
  },
];

export const PROJECTS_BY_ID = Object.fromEntries(
  PROJECTS.map((project) => [project.id, project]),
);
