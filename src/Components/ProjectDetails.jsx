import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import PhiMart from "../assets/PhiMart.png";
import PhiMart1 from "../assets/PhiMart1.png";
import PhiMart2 from "../assets/PhiMart2.png";
import DailyNews from "../assets/DailyNews.png";
import DailyNews1 from "../assets/DailyNews1.png";
import DailyNews2 from "../assets/DailyNews2.png";
import tripbooking_public from "../assets/tripbooking_public.png";
import syncme from "../assets/syncme.png";
import { Helmet } from "react-helmet-async";

const projectsData = {
  phimart: {
    id: "phimart",
    title: "PhiMart",
    image: PhiMart,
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
    highlights: [
      "Secure Authentication",
      "Admin Dashboard",
      "Mobile Optimized",
    ],
  },
  dailynews: {
    id: "dailynews",
    title: "Daily News",
    image: DailyNews,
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
  // jobtracker: {
  //   id: "jobtracker",
  //   title: "JobTrackr — Full Stack Web App",
  //   image: job_tracker,
  //   shortDescription:
  //     "A Complete Web App to track your all job in one place",
  //   fullDescription:
  //     "With The Help of this Job Tracker Webapp you can manage your job application very smartly with one place. If You don't get any reply within 30 days it's automaticly go to Ghost option. EveryDay 9 am a self reminder email will remind you about your application.",
  //   technologies: [
  //     "Django REST Framework",
  //     "Redis",
  //     "JavaScript",
  //     "React",
  //     "Tailwind",
  //     "JWT Auth",
  //     "Django",
  //     "PostgreSQL",
  //     "Celery",
  //   ],
  //   features: [
  //     "Built REST API with DRF serving 8 endpoints with JWT authentication.",
  //     "Implemented async email reminders using Celery + Upstash Redis.",
  //     "Auto-status system that detects ghosted applications after 30 days.",
  //     "Deployed backend on Render, frontend on Nitlify with CI/CD via GitHub",
  //   ],
  //   images: [job_tracker],
  //   liveUrl: "https://jobtraker.netlify.app/",
  //   codeUrl: "https://github.com/Mehedi-Hasan-18/job_tracker_frontend",
  //   highlights: [
  //     "Track Job Application",
  //     "Auto email Remainder",
  //     "Search and Filter Option",
  //   ],
  // },
  "tripbooking-public": {
  id: "tripbooking-public",
  title: "tripbooking.ai — AI Hotel Booking Platform",
  image: tripbooking_public,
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
syncme: {
  id: "syncme",
  title: "SyncMe — Shared Clipboard for All Devices",
  image: syncme,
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
};

const ProjectDetails = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const project = projectsData[projectId];

  const siteUrl = `https://meheedi-hasan.netlify.app/project/${projectId}`;
  const pageTitle = `${project?.title || "Project"} | Mehedi Hasan`;
  const pageDescription = project?.shortDescription || "View project details";
  const ogImage = project?.image ? `https://meheedi-hasan.netlify.app${project.image}` : "https://meheedi-hasan.netlify.app/src/assets/heroPhotonew_photo.png";

  if (!project) {
    return (
      <>
        <Helmet>
          <title>Project Not Found | Mehedi Hasan</title>
          <meta name="description" content="The requested project was not found." />
          <link rel="canonical" href={siteUrl} />
          <meta property="og:type" content="website" />
          <meta property="og:url" content={siteUrl} />
          <meta property="og:title" content="Project Not Found | Mehedi Hasan" />
          <meta property="og:description" content="The requested project was not found." />
          <meta property="og:image" content="https://meheedi-hasan.netlify.app/src/assets/heroPhotonew_photo.png" />
          <meta property="og:site_name" content="Mehedi Hasan Portfolio" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:url" content={siteUrl} />
          <meta name="twitter:title" content="Project Not Found | Mehedi Hasan" />
          <meta name="twitter:description" content="The requested project was not found." />
          <meta name="twitter:image" content="https://meheedi-hasan.netlify.app/src/assets/heroPhotonew_photo.png" />
        </Helmet>
        <div className="min-h-screen pb-5 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-white mb-4">
              Project Not Found
            </h1>
            <button
              onClick={() => navigate("/")}
              className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-2 rounded-lg transition"
            >
              Back to Home
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={siteUrl} />
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={siteUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:site_name" content="Mehedi Hasan Portfolio" />
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={siteUrl} />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={ogImage} />
      </Helmet>
      <div className="min-h-screen pb-5 bg-gray-950">
      {/* Header Section */}
      <div className="pt-20 pb-10">
        <button
          onClick={() => navigate("/")}
          className="ml-6 md:ml-10 mb-6 flex items-center gap-2 text-indigo-400 hover:text-indigo-300 transition"
        >
          <span>←</span> Back to Projects
        </button>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 md:px-4">
        {/* Title Section */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {project.title}
          </h1>
          <p className="text-white/70 text-lg max-w-3xl">
            {project.shortDescription}
          </p>
        </div>

        {/* Hero Image */}
        <div className="mb-12 rounded-2xl overflow-hidden border border-white/10">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          {project.highlights.map((highlight) => (
            <div
              key={highlight}
              className="bg-white/5 border border-white/10 rounded-lg p-4"
            >
              <p className="text-white font-semibold text-center">
                {highlight}
              </p>
            </div>
          ))}
        </div>

        {/* Full Description */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-4">
            About This Project
          </h2>
          <p className="text-white/80 text-lg leading-relaxed">
            {project.fullDescription}
          </p>
        </div>

        {/* Technologies Used */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">
            Technologies Used
          </h2>
          <div className="flex flex-wrap gap-3">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="bg-indigo-500/20 border border-indigo-400/50 text-indigo-300 px-4 py-2 rounded-full text-sm md:text-base hover:bg-indigo-500/30 transition"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Key Features */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {project.features.map((feature, index) => (
              <div
                key={index}
                className="bg-gray-900/60 border border-white/10 rounded-lg p-4 hover:border-indigo-400/50 transition"
              >
                <div className="flex gap-3">
                  <div className="flex-shrink-0 mt-1">
                    <span className="flex items-center justify-center h-6 w-6 rounded-full bg-indigo-500 text-white text-sm font-bold">
                      ✓
                    </span>
                  </div>
                  <p className="text-white">{feature}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Project Gallery */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">
            Project Gallery
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {project.images.map((img, index) => (
              <div
                key={index}
                className="rounded-lg overflow-hidden border border-white/10 hover:border-indigo-400/50 transition cursor-pointer h-48 md:h-64"
              >
                <img
                  src={img}
                  alt={`${project.title} ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition duration-300"
                />
              </div>
            ))}
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-20">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 rounded-lg text-center transition transform hover:scale-105"
          >
            View Live Project
          </a>
          <a
            href={project.codeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-gray-800 hover:bg-gray-700 text-white font-semibold py-3 rounded-lg text-center border border-white/20 transition transform hover:scale-105"
          >
            View Source Code
          </a>
        </div>
      </div>
    </div>
    </>
  );
};

export default ProjectDetails;
