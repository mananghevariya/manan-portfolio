export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface ProjectItem {
  title: string;
  subtitle: string;
  badge: string;
  tech: string[];
  description: string;
  highlights: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ServiceItem {
  title: string;
  description: string;
  deliverables: string;
}

export const PROFILE = {
  name: "Manan Ghevariya",
  fullName: "Manan Mukeshbhai Ghevariya",
  title: "Frontend & Full-Stack Engineer",
  tagline: "React.js • Next.js • TypeScript • MERN Stack • AI Automation",
  location: "Surat, Gujarat, India",
  availability: "Available Immediately · Remote, Hybrid & On-site",
  email: "mananghevariya29@gmail.com",
  phone: "+91 9016349587",
  whatsappUrl:
    "https://wa.me/919016349587?text=Hi%20Manan%2C%20I%20saw%20your%20online%20resume%20and%20would%20like%20to%20connect.",
  resumePdfPath: "/Manan_Ghevariya_Resume_3Yrs.pdf",
  summary:
    "Results-driven Frontend & Full-Stack Engineer with 3+ years of experience building SEO-optimized, high-converting web applications, SaaS dashboards, and e-commerce platforms using React.js, Next.js (SSR/SSG), TypeScript, and the MERN stack. Proven track record of improving Core Web Vitals, integrating Razorpay/Stripe/UPI payments, and shipping AI RAG chatbots & workflow automations.",
  links: {
    github: "https://github.com/mananghevariya",
    linkedin: "https://www.linkedin.com/in/manan-ghevariya",
    freelancer: "https://www.freelancer.com/u/manang64",
    refrens: "https://www.refrens.com/app/manan-ghevariya/profile",
  },
  stats: [
    { label: "Experience", value: "3+ Years" },
    { label: "Production Apps", value: "4+ Live" },
    { label: "GST Engine Tests", value: "17 Passing" },
    { label: "AI & Automation", value: "RAG + Bots" },
  ],
  education: {
    degree: "B.Tech in Information Technology",
    institution: "RK University, Rajkot",
    period: "2022 – 2026",
    score: "CGPA: 6.7",
  },
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Frontend Developer",
    company: "Sharnam Infotech",
    location: "Surat, India",
    period: "Aug 2025 – Present",
    highlights: [
      "Architected and shipped scalable React.js and Next.js client applications with SSR/SSG and technical SEO, improving page load speed and Core Web Vitals.",
      "Engineered role-based admin portals (RBAC), interactive multi-step validation wizards, and real-time analytics dashboards with TypeScript and Recharts.",
      "Reduced redundant API calls and improved UI responsiveness using Redux Toolkit, RTK Query automated caching, and optimistic updates.",
      "Partnered with backend engineers on RESTful API contracts, Postman test suites, code reviews, and cross-browser responsive fixes.",
    ],
  },
  {
    role: "Full-Stack & Web Engineer (Contract / Freelance)",
    company: "Independent Clients",
    location: "Remote",
    period: "Jan 2024 – Jul 2025",
    highlights: [
      "Delivered end-to-end business websites, SaaS MVPs, and custom web applications for global and Indian clients using Next.js, React, Node.js, and MongoDB.",
      "Built conversion-focused landing pages and reusable TypeScript component libraries, cutting duplicate UI code by ~35% across client deliverables.",
      "Implemented secure JWT authentication, Razorpay/Stripe payment checkout with webhook verification, and zero-downtime Vercel deployments.",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    title: "EventSphere – Advanced Event Management System",
    subtitle: "Full-Stack MERN Event Booking & Ticketing Platform",
    badge: "Live Production",
    tech: ["React 19", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Razorpay", "PDFKit"],
    description:
      "End-to-end event booking platform with separate portals for Users, Organizers, and Admins, featuring smooth scroll animations and real-time analytics.",
    highlights: [
      "Integrated Razorpay checkout, automated QR e-ticket generation & scanning (html5-qrcode), and PDFKit ticket downloads.",
      "Implemented JWT authentication, Cloudinary media uploads, Nodemailer confirmations, and Recharts organizer analytics.",
    ],
    liveUrl: "https://event-sphere-khaki.vercel.app",
    githubUrl: "https://github.com/mananghevariya",
  },
  {
    title: "GST Invoice & Billing SaaS Platform",
    subtitle: "Split-Screen Live A4 Invoicing & Indian GST Engine",
    badge: "17 Unit Tests",
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "MongoDB", "Recharts", "Vitest"],
    description:
      "Modern Indian GST billing web application designed for SMBs with real-time split-screen A4 invoice preview and tax-accurate calculations.",
    highlights: [
      "Built a precision CGST/SGST/IGST calculation engine with paise-anchored rounding verified by 17 Vitest unit tests.",
      "Added dynamic UPI QR codes, Indian currency amount-in-words, 1-click WhatsApp sharing, PDF/print export, and catalogs.",
    ],
    githubUrl: "https://github.com/mananghevariya",
  },
  {
    title: "DocChat AI – Multi-Document RAG Chat App",
    subtitle: "AI Document Intelligence & Source Citation Platform",
    badge: "Live AI App",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Google Gemini API", "RAG Pipeline"],
    description:
      "AI-powered document chat application enabling users to upload multiple PDFs concurrently and query across them with grounded citations.",
    highlights: [
      "Implemented server-side PDF parsing, semantic text chunking, cross-document citations, and Gemini model fallback handling.",
    ],
    liveUrl: "https://ai-doc-chat-nine.vercel.app",
    githubUrl: "https://github.com/mananghevariya/ai-doc-chat",
  },
  {
    title: "Mandal Management Platform (PWA)",
    subtitle: "Role-Based Progressive Web App & Ledger Dashboard",
    badge: "Full-Stack PWA",
    tech: ["Next.js", "TypeScript", "MongoDB", "JWT Auth", "ShadCN UI"],
    description:
      "Installable Progressive Web App with granular Admin/Member access control and real-time financial ledger tracking.",
    highlights: [
      "Engineered secure JWT role-based workflows, responsive ShadCN UI components, and transparent member ledger reporting.",
    ],
    githubUrl: "https://github.com/mananghevariya",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend Architecture",
    items: [
      "React.js",
      "Next.js (App Router, SSR/SSG)",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "Framer Motion",
      "ShadCN UI",
      "Material UI",
      "PWA",
    ],
  },
  {
    category: "State & Data Fetching",
    items: [
      "Redux Toolkit",
      "RTK Query",
      "TanStack Query",
      "Zustand",
      "React Hook Form",
      "Zod",
      "Axios",
      "REST APIs",
    ],
  },
  {
    category: "Backend, DB & Payments",
    items: [
      "Node.js",
      "Express.js",
      "Next.js API Routes",
      "MongoDB (Mongoose)",
      "MySQL",
      "JWT Auth",
      "Razorpay / Stripe / UPI",
      "PDFKit & QRCode",
      "Cloudinary",
    ],
  },
  {
    category: "AI, Chatbots & Automation",
    items: [
      "Google Gemini API",
      "RAG Pipelines",
      "AI Chatbot Development",
      "ChatGPT",
      "Claude AI",
      "Antigravity",
      "AI Workflow Automation",
      "Webhook Integrations",
    ],
  },
  {
    category: "Tools & Testing",
    items: ["Git & GitHub", "Vercel", "Postman", "Vite", "Vitest", "Recharts", "Figma to Code", "Jest / RTL"],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    title: "Business & Startup Websites",
    description: "Fast, SEO-ready Next.js + Tailwind websites built to convert visitors into leads.",
    deliverables: "Responsive UI, Contact/WhatsApp CTA, 90+ Lighthouse Speed",
  },
  {
    title: "E-Commerce & Booking Platforms",
    description: "Complete storefronts and event/service booking systems with Indian & global payments.",
    deliverables: "Razorpay/Stripe/UPI, Cart, Order Tracking, PDF Receipts",
  },
  {
    title: "Custom Admin & SaaS Dashboards",
    description: "Role-based portals, billing/GST tools, and real-time analytics for operations teams.",
    deliverables: "RBAC Auth, Recharts Analytics, CRUD Workflows, Exports",
  },
  {
    title: "AI Chatbots & Workflow Automation",
    description: "Custom RAG document chatbots and automated workflows using Gemini, ChatGPT & APIs.",
    deliverables: "PDF/Knowledge Chatbots, API Webhooks, Automated Pipelines",
  },
];
