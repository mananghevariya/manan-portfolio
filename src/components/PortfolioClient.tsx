"use client";

import React, { useEffect, useState } from "react";
import Lenis from "lenis";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  Briefcase,
  Check,
  Copy,
  Download,
  ExternalLink,
  FolderGit2,
  Globe,
  GraduationCap,
  Lightbulb,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
  User,
  X,
} from "lucide-react";
import {
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  ProjectItem,
  SERVICES,
  SKILL_GROUPS,
} from "@/data/portfolio";
import {
  CursorAura,
  InteractiveBlueprintCard,
  LeftPixelRuler,
  Magnetic,
  RevealBlock,
  ScrollProgressBar,
  ScrollProjectGlide,
  StarfieldCanvas,
  TwoRowMarquee,
} from "@/components/MotionPrimitives";

const MARQUEE_ROW_1 = [
  { label: "Frontend", highlight: "React.js & Next.js 16" },
  { label: "Language", highlight: "TypeScript & ES6+" },
  { label: "AI Stack", highlight: "Gemini API & RAG" },
  { label: "Billing SaaS", highlight: "17/17 Vitest Passing" },
  { label: "Payments", highlight: "Razorpay, Stripe & UPI" },
  { label: "Location", highlight: "Surat, Gujarat (IST)" },
];

const MARQUEE_ROW_2 = [
  { label: "Backend", highlight: "Node.js, Express & MongoDB" },
  { label: "AI Tools", highlight: "ChatGPT, Claude & Antigravity" },
  { label: "Automation", highlight: "Webhooks & AI Workflows" },
  { label: "EventSphere", highlight: "Live QR + PDFKit Tickets" },
  { label: "DocChat AI", highlight: "Multi-PDF Citations" },
  { label: "Availability", highlight: "Full-Time & Freelance" },
];

function GitHubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export default function PortfolioClient() {
  const [dark, setDark] = useState(true);
  const [copied, setCopied] = useState(false);
  const [activeNav, setActiveNav] = useState<"home" | "work" | "about" | "contact">("home");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [photoOpen, setPhotoOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    inquiryType: "Full-Time / Contract Role",
    message: "",
  });
  const [formNotice, setFormNotice] = useState<string | null>(null);
  const lenisRef = React.useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.35,
      smoothWheel: true,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    lenisRef.current = lenis;
    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const isModalOpen = Boolean(selectedProject || photoOpen);
    if (!isModalOpen) {
      document.body.style.overflow = "";
      lenisRef.current?.start();
      return;
    }

    document.body.style.overflow = "hidden";
    lenisRef.current?.stop();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
        setPhotoOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      lenisRef.current?.start();
    };
  }, [selectedProject, photoOpen]);

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    section: "home" | "work" | "about" | "contact"
  ) => {
    e.preventDefault();
    setActiveNav(section);
    const target = section === "home" ? 0 : `#${section}`;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        duration: 1.4,
        offset: section === "home" ? 0 : -80,
      });
    } else if (section === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[${formData.inquiryType}] Inquiry from ${formData.name || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name || "Not specified"}\nEmail: ${formData.email || "Not specified"}\nInquiry Type: ${formData.inquiryType}\n\nMessage:\n${formData.message || "Hi Manan, I'd like to connect."}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setFormNotice("Opening your email client with the message pre-filled!");
    setTimeout(() => setFormNotice(null), 4000);
  };

  const handleSendWhatsApp = () => {
    const text = encodeURIComponent(
      `Hi Manan! I'm ${formData.name || "reaching out from your portfolio"}.\n` +
        (formData.email ? `Email: ${formData.email}\n` : "") +
        `Inquiry: ${formData.inquiryType}\n\n` +
        `${formData.message || "I would like to discuss a role or project with you."}`
    );
    window.open(`https://wa.me/919016349587?text=${text}`, "_blank", "noopener,noreferrer");
    setFormNotice("Opened WhatsApp chat with your details!");
    setTimeout(() => setFormNotice(null), 4000);
  };

  const bgClass = dark ? "blueprint-grid-dark text-[#F4F4F0]" : "blueprint-grid-light text-[#121212]";
  const mutedText = dark ? "text-[#8E8E93]" : "text-neutral-600";
  const cardSurface = dark
    ? "bg-[#1A1A1A] border-[#2A2A2A] hover:border-[#444444]"
    : "bg-white/95 border-black/10 hover:border-black/30 shadow-sm";
  const subSurface = dark
    ? "bg-[#121212] border-[#2A2A2A]"
    : "bg-[#f6f4ef] border-black/10";
  const dividerCls = dark ? "border-white/10" : "border-black/10";

  return (
    <div className={`relative min-h-screen overflow-x-clip transition-colors duration-300 ${bgClass}`}>
      <ScrollProgressBar />
      <StarfieldCanvas active={dark} />
      <CursorAura dark={dark} />
      <LeftPixelRuler dark={dark} />

      {/* FIXED FULL-WEBSITE BACKGROUND WATERMARK */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden select-none"
      >
        <motion.p
          animate={{ opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className={`font-editorial text-center text-[clamp(2.2rem,8.5vw,7.5rem)] leading-none font-bold tracking-tight whitespace-nowrap ${
            dark ? "text-white/[0.032]" : "text-black/[0.038]"
          }`}
        >
          MANAN GHEVARIYA
        </motion.p>
      </div>

      {/* CENTERED FLOATING PILL NAVBAR (Abhay Chopra + Sakshi Monogram) */}
      <header className="sticky top-4 z-40 flex flex-col items-center px-2 sm:px-4">
        <nav
          aria-label="Primary"
          className={`flex max-w-full flex-nowrap items-center gap-0.5 rounded-full border px-1.5 py-1.5 backdrop-blur-xl sm:gap-2 sm:px-3 ${
            dark
              ? "border-white/15 bg-[#181818]/85 text-zinc-300 shadow-2xl shadow-black/60"
              : "border-black/10 bg-white/85 text-neutral-700 shadow-lg"
          }`}
        >
          <a
            href="#"
            onClick={(e) => scrollToSection(e, "home")}
            title="Manan Ghevariya"
            aria-label="Manan Ghevariya Home"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F2E05E] font-mono text-xs font-bold text-[#121212]"
          >
            M
          </a>
          {(["home", "work", "about", "contact"] as const).map((sec) => (
            <a
              key={sec}
              href={sec === "home" ? "#" : `#${sec}`}
              onClick={(e) => scrollToSection(e, sec)}
              className={`relative shrink-0 whitespace-nowrap rounded-full px-2 py-1 text-[11px] font-medium lowercase transition sm:px-3 sm:text-xs ${
                activeNav === sec
                  ? "text-[#121212]"
                  : "hover:text-[#F2E05E]"
              }`}
            >
              {activeNav === sec && (
                <motion.span
                  layoutId="activeNavPill"
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="absolute inset-0 -z-10 rounded-full bg-[#F2E05E]"
                />
              )}
              {sec}
            </a>
          ))}
          <a
            href={PROFILE.resumePdfPath}
            download="Manan_Ghevariya_Resume_3Yrs.pdf"
            className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold lowercase transition sm:px-3 sm:text-xs ${
              dark
                ? "bg-white text-[#121212] hover:bg-[#F2E05E]"
                : "bg-[#121212] text-white hover:bg-[#F2E05E] hover:text-[#121212]"
            }`}
          >
            <span>resume</span>
            <span aria-hidden="true">↗</span>
          </a>
        </nav>

        {/* Attached Open-to-Work Sub-Strip */}
        <a
          href="#contact"
          onClick={(e) => scrollToSection(e, "contact")}
          className={`mt-1.5 inline-flex items-center gap-2 rounded-full border px-3 py-0.5 text-[11px] font-medium backdrop-blur-md transition ${
            dark
              ? "border-white/10 bg-[#151515]/80 text-[#9A9A9A] hover:text-white"
              : "border-black/10 bg-white/80 text-neutral-600 hover:text-black"
          }`}
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          Open to work – Email Me 📨
        </a>
      </header>

      {/* MAIN CONTAINER WITH BLUEPRINT CORNER DOTS */}
      <main className="relative z-10 mx-auto max-w-5xl px-4 pt-14 pb-10 sm:px-8 sm:pt-20">
        {/* 1. HERO SECTION (Centered Avatar + Handwritten Callout + Editorial Serif + Butter Yellow Accent) */}
        <section className="relative flex flex-col items-center text-center">
          {/* Corner intersection dots */}
          <span className="pointer-events-none absolute top-0 left-0 h-1.5 w-1.5 rounded-full bg-white/40" />
          <span className="pointer-events-none absolute top-0 right-0 h-1.5 w-1.5 rounded-full bg-white/40" />

          {/* Circular Photo Slot + Handwritten "Hey! 👋 I'm Manan" Callout */}
          <div className="relative mb-6 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="absolute -top-6 -left-28 hidden items-center gap-1.5 sm:flex"
            >
              <span className="font-handwriting text-2xl font-bold text-[#F2E05E]">
                Hey! 👋 I&apos;m Manan
              </span>
              <svg
                width="36"
                height="24"
                viewBox="0 0 36 24"
                fill="none"
                className="translate-y-2 text-[#F2E05E]"
              >
                <path
                  d="M2 4C14 2 24 8 31 19M31 19L23 18M31 19L32 11"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>

            <motion.button
              type="button"
              onClick={() => setPhotoOpen(true)}
              aria-label="View profile photo"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className={`h-28 w-28 cursor-zoom-in overflow-hidden rounded-full border-2 shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2E05E] sm:h-32 sm:w-32 ${
                dark
                  ? "border-[#F2E05E]/70 bg-[#1A1A1A] shadow-[#F2E05E]/10"
                  : "border-black/15 bg-white shadow-black/10"
              }`}
            >
              <img
                src="/profile.jpg"
                alt="Manan Ghevariya — Frontend & Full-Stack Engineer"
                width={128}
                height={128}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover object-center"
              />
            </motion.button>
          </div>

          <p className="font-handwriting mb-2 text-2xl font-bold text-[#F2E05E] sm:hidden">
            Hey! 👋 I&apos;m Manan
          </p>

          {/* Editorial Serif Headline + Sakshi's Butter Yellow Words */}
          <motion.h1
            initial={{ opacity: 1, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="font-editorial max-w-4xl text-4xl font-medium tracking-tight sm:text-6xl lg:text-[62px] lg:leading-[1.08]"
          >
            Full-Stack Engineer building web &amp; AI products with{" "}
            <span className={dark ? "text-[#F2E05E]" : "underline decoration-[#F2E05E] decoration-4 underline-offset-4"}>
              craft, speed &amp; clarity ~
            </span>
          </motion.h1>

          {/* Muted Bio with Bright Highlighted Metrics */}
          <p className={`mt-6 max-w-2xl text-sm leading-relaxed sm:text-base ${mutedText}`}>
            Frontend &amp; Full-Stack Engineer with{" "}
            <span className={dark ? "font-semibold text-white" : "font-semibold text-black"}>
              2.5+ years of experience
            </span>{" "}
            shipping{" "}
            <span className={dark ? "font-semibold text-white" : "font-semibold text-black"}>
              4+ live production apps
            </span>{" "}
            in React.js, Next.js, TypeScript &amp; MERN, backed by{" "}
            <span className={dark ? "font-semibold text-white" : "font-semibold text-black"}>
              17 passing unit tests
            </span>{" "}
            and AI RAG automation. Currently building at Sharnam Infotech, Surat.
          </p>

          {/* Quick CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Magnetic>
              <a
                href="#work"
                onClick={(e) => scrollToSection(e, "work")}
                className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold transition sm:text-sm ${
                  dark
                    ? "bg-white text-[#121212] hover:bg-[#F2E05E]"
                    : "bg-[#121212] text-white hover:bg-[#F2E05E] hover:text-[#121212]"
                }`}
              >
                Explore Work
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-xs font-semibold transition sm:text-sm ${cardSurface}`}
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                WhatsApp Me
              </a>
            </Magnetic>
            <Magnetic>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 font-mono text-xs transition ${cardSurface}`}
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#F2E05E]" />
                    {PROFILE.email}
                  </>
                )}
              </button>
            </Magnetic>
          </div>

          {/* Sakshi-inspired uppercase discipline / stack strip */}
          <div className={`mt-12 w-full border-t pt-5 ${dividerCls}`}>
            <p className={`font-mono text-[11px] uppercase tracking-[0.22em] ${mutedText}`}>
              CORE STACK &amp; AI: REACT.JS · NEXT.JS · TYPESCRIPT · NODE.JS · MONGODB · GEMINI AI · CHATGPT · CLAUDE · ANTIGRAVITY
            </p>
          </div>
        </section>

        {/* 2. WORK SECTION (Abhay Chopra Full-Width 2-Column Stacked Cards) */}
        <section id="work" className="scroll-mt-24 pt-20">
          <RevealBlock>
            <div className="mb-10 flex items-end justify-between">
              <div>
                <h2 className="font-editorial text-4xl font-medium tracking-tight sm:text-5xl">
                  Work<span className="text-[#F2E05E]">.</span>
                </h2>
                <p className={`mt-2 text-sm ${mutedText}`}>
                  Production web apps, SaaS billing engines, and AI RAG platforms.
                </p>
              </div>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`hidden items-center gap-1.5 font-mono text-xs lowercase transition hover:text-[#F2E05E] sm:inline-flex ${mutedText}`}
              >
                github.com/mananghevariya ↗
              </a>
            </div>
          </RevealBlock>

          <div className="space-y-6">
            {PROJECTS.map((project, idx) => (
              <ScrollProjectGlide key={project.title}>
                <InteractiveBlueprintCard
                  dark={dark}
                  onClick={() => setSelectedProject(project)}
                  className="group cursor-pointer"
                >
                  <div className="grid grid-cols-1 items-center gap-6 p-6 lg:grid-cols-12 lg:p-8">
                  {/* Left: Icon Badge + Title + Summary + Impact Metric Pills */}
                  <div className="lg:col-span-6">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F2E05E] font-mono text-xs font-bold text-[#121212]">
                        0{idx + 1}
                      </span>
                      <span className={`font-mono text-xs uppercase tracking-wider ${mutedText}`}>
                        {project.badge}
                      </span>
                    </div>

                    <h3 className="font-editorial mt-4 text-2xl font-medium tracking-tight sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className={`mt-2 text-sm leading-relaxed ${mutedText}`}>
                      {project.description}
                    </p>

                    {/* Impact / Tech Metric Pills */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tech.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className={`rounded-full border px-3 py-1 text-[11px] font-medium ${subSurface}`}
                        >
                          ↑ {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#F2E05E] group-hover:underline">
                        View Case Study
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold transition ${subSurface} hover:border-[#F2E05E]`}
                        >
                          Live Demo
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right: Clean UI Product Mockup Panel */}
                  <div className="lg:col-span-6">
                    <div className={`rounded-2xl border p-5 ${subSurface}`}>
                      <div className="flex items-center justify-between border-b border-white/10 pb-3">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-[#F2E05E]" />
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                        </div>
                        <span className={`font-mono text-[10px] ${mutedText}`}>
                          {project.liveUrl
                            ? project.liveUrl.replace("https://", "")
                            : "github.com/mananghevariya"}
                        </span>
                      </div>
                      <div className="mt-4 space-y-2.5">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-[#F2E05E]">
                          {project.subtitle}
                        </p>
                        <ul className={`space-y-2 text-xs leading-relaxed ${mutedText}`}>
                          {project.highlights.map((h) => (
                            <li key={h} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F2E05E]" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                  </div>
                </InteractiveBlueprintCard>
              </ScrollProjectGlide>
            ))}
          </div>
        </section>

        {/* 3. ABOUT & EXPERIENCE STORY ("I turn Messy Ideas into Products.") */}
        <section id="about" className="scroll-mt-24 pt-24">
          <RevealBlock>
            <div className="text-center">
              <p className={`font-mono text-xs uppercase tracking-[0.2em] ${mutedText}`}>
                About &amp; Journey
              </p>
              <h2 className="font-editorial mt-3 text-3xl font-medium tracking-tight sm:text-5xl">
                I turn Messy Ideas into{" "}
                <span className={dark ? "text-[#F2E05E]" : "underline decoration-[#F2E05E] decoration-4"}>
                  Products.
                </span>
              </h2>
            </div>
          </RevealBlock>

          {/* Tilted Story / Experience Cards */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {EXPERIENCE.map((exp, idx) => (
              <RevealBlock key={`${exp.company}-${exp.period}`} delay={idx * 0.08}>
                <InteractiveBlueprintCard
                  dark={dark}
                  className="p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-editorial text-2xl font-medium">
                        {exp.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-semibold text-[#F2E05E]">
                        {exp.company} · {exp.location}
                      </p>
                    </div>
                    <span className={`rounded-full border px-3 py-1 font-mono text-xs ${subSurface}`}>
                      {exp.period}
                    </span>
                  </div>
                  <ul className={`mt-4 list-disc space-y-2 pl-4 text-xs leading-relaxed sm:text-sm ${mutedText}`}>
                    {exp.highlights.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </InteractiveBlueprintCard>
              </RevealBlock>
            ))}
          </div>

          {/* Education & Editorial Pull-Quote (Sakshi style) */}
          <RevealBlock delay={0.12}>
            <div className={`mt-6 flex flex-col justify-between gap-4 rounded-[20px] border p-6 sm:flex-row sm:items-center ${cardSurface}`}>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2E05E]/15 text-[#F2E05E]">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-editorial text-xl font-medium">
                    {PROFILE.education.degree}
                  </h3>
                  <p className={`text-xs sm:text-sm ${mutedText}`}>
                    {PROFILE.education.institution}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`rounded-full border px-3 py-1 font-mono text-xs ${subSurface}`}>
                  {PROFILE.education.period}
                </span>
              </div>
            </div>
          </RevealBlock>

          {/* Minimalist Pull-Quote */}
          <div className="my-14 text-center">
            <p className="font-editorial mx-auto max-w-2xl text-xl italic sm:text-2xl">
              &ldquo;Fast interfaces, reliable backend APIs, and practical AI automation — built to ship and convert.&rdquo;
            </p>
            <p className={`mt-2 font-mono text-xs lowercase ${mutedText}`}>
              ~ {PROFILE.name.toLowerCase()} · {PROFILE.location.toLowerCase()}
            </p>
          </div>
        </section>

        {/* 2-ROW CONTINUOUS MARQUEE (Abhay Chopra style) */}
        <section className="py-4">
          <TwoRowMarquee row1={MARQUEE_ROW_1} row2={MARQUEE_ROW_2} dark={dark} />
        </section>

        {/* SKILLS & SERVICES COMPACT GRID */}
        <section className="pt-16">
          <RevealBlock>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <InteractiveBlueprintCard dark={dark} className="h-full p-6">
                  <h3 className="font-editorial flex items-center gap-2 text-2xl font-medium">
                    <Bot className="h-5 w-5 text-[#F2E05E]" />
                    Skills &amp; AI Automation
                  </h3>
                  <div className="mt-5 space-y-4">
                    {SKILL_GROUPS.map((group) => (
                      <div key={group.category}>
                        <p className={`font-mono text-[11px] uppercase tracking-wider ${mutedText}`}>
                          {group.category}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {group.items.map((item) => (
                            <span
                              key={item}
                              className={`rounded-lg border px-2.5 py-1 text-xs font-medium ${subSurface}`}
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </InteractiveBlueprintCard>
              </div>

              <div className="lg:col-span-5">
                <InteractiveBlueprintCard dark={dark} className="h-full p-6">
                  <h3 className="font-editorial flex items-center gap-2 text-2xl font-medium">
                    <Sparkles className="h-5 w-5 text-[#F2E05E]" />
                    Services for Clients
                  </h3>
                  <div className="mt-5 space-y-4">
                    {SERVICES.map((srv, idx) => (
                      <div key={srv.title} className={`rounded-xl border p-4 ${subSurface}`}>
                        <div className="font-mono text-[10px] text-[#F2E05E]">0{idx + 1}</div>
                        <h4 className="mt-0.5 text-sm font-bold">{srv.title}</h4>
                        <p className={`mt-1 text-xs ${mutedText}`}>{srv.description}</p>
                      </div>
                    ))}
                  </div>
                </InteractiveBlueprintCard>
              </div>
            </div>
          </RevealBlock>
        </section>

        {/* 4. GET IN TOUCH (Email + WhatsApp Form + Social Pills) */}
        <section id="contact" className="scroll-mt-24 pt-24">
          <RevealBlock>
            <div className={`grid grid-cols-1 gap-10 rounded-[24px] border p-6 sm:p-10 lg:grid-cols-12 ${cardSurface}`}>
              <div className="lg:col-span-5">
                <h2 className="font-editorial text-4xl font-medium tracking-tight sm:text-5xl">
                  Get in touch<span className="text-[#F2E05E]">.</span>
                </h2>
                <p className={`mt-3 text-sm leading-relaxed ${mutedText}`}>
                  Available for Full-Time Frontend / Full-Stack roles and custom client website, dashboard &amp; AI projects.
                </p>

                <div className="mt-6 space-y-2.5 text-xs sm:text-sm">
                  <a href={`mailto:${PROFILE.email}`} className="flex items-center gap-2.5 hover:text-[#F2E05E]">
                    <Mail className="h-4 w-4 text-[#F2E05E]" />
                    {PROFILE.email}
                  </a>
                  <a
                    href={PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 hover:text-emerald-400"
                  >
                    <Phone className="h-4 w-4 text-emerald-400" />
                    {PROFILE.phone} (WhatsApp)
                  </a>
                  <p className={`flex items-center gap-2.5 ${mutedText}`}>
                    <MapPin className="h-4 w-4" />
                    {PROFILE.location}
                  </p>
                </div>

                {/* Social Pills */}
                <div className="mt-7 flex flex-wrap gap-2">
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition hover:border-[#F2E05E] ${subSurface}`}
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition hover:border-[#F2E05E] ${subSurface}`}
                  >
                    <LinkedInIcon className="h-3.5 w-3.5" />
                    LinkedIn
                  </a>
                  <a
                    href={PROFILE.links.freelancer}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition hover:border-[#F2E05E] ${subSurface}`}
                  >
                    <Globe className="h-3.5 w-3.5" />
                    Freelancer
                  </a>
                  <a
                    href={PROFILE.links.refrens}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition hover:border-[#F2E05E] ${subSurface}`}
                  >
                    <Briefcase className="h-3.5 w-3.5" />
                    Refrens
                  </a>
                </div>
              </div>

              <form onSubmit={handleSendEmail} className="space-y-4 lg:col-span-7">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Your Name"
                    className={`w-full rounded-xl border px-4 py-3 text-sm focus:border-[#F2E05E] focus:outline-none ${subSurface}`}
                  />
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                    placeholder="Your Email"
                    className={`w-full rounded-xl border px-4 py-3 text-sm focus:border-[#F2E05E] focus:outline-none ${subSurface}`}
                  />
                </div>

                <select
                  value={formData.inquiryType}
                  onChange={(e) => setFormData((p) => ({ ...p, inquiryType: e.target.value }))}
                  className={`w-full rounded-xl border px-4 py-3 text-sm focus:border-[#F2E05E] focus:outline-none ${subSurface}`}
                >
                  <option>Full-Time / Contract Role</option>
                  <option>Business Website Development</option>
                  <option>E-Commerce / Booking Platform</option>
                  <option>Custom Dashboard / SaaS</option>
                  <option>AI Chatbot &amp; Automation</option>
                </select>

                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                  placeholder="Share your role, project idea, timeline, or budget..."
                  className={`w-full rounded-xl border px-4 py-3 text-sm focus:border-[#F2E05E] focus:outline-none ${subSurface}`}
                />

                {formNotice && (
                  <p className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-medium text-emerald-400">
                    {formNotice}
                  </p>
                )}

                <div className="flex flex-wrap gap-3">
                  <Magnetic>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-[#F2E05E] px-6 py-3 text-xs font-bold text-[#121212] transition hover:brightness-105 sm:text-sm"
                    >
                      <Send className="h-4 w-4" />
                      Send via Email
                    </button>
                  </Magnetic>
                  <Magnetic>
                    <button
                      type="button"
                      onClick={handleSendWhatsApp}
                      className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-xs font-bold text-[#121212] transition hover:bg-emerald-400 sm:text-sm"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send on WhatsApp
                    </button>
                  </Magnetic>
                </div>
              </form>
            </div>
          </RevealBlock>
        </section>

        {/* GIANT FULL-WIDTH FADED SERIF WATERMARK (Abhay Chopra style) */}
        <footer className="mt-16 overflow-hidden pt-6 text-center select-none">
          <div className={`mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] lowercase ${mutedText}`}>
            <span>currently based in surat, india</span>
            <span>© 2026 manan ghevariya</span>
          </div>
          <p
            aria-hidden="true"
            className={`font-editorial text-[clamp(1.75rem,6.4vw,5.4rem)] leading-none font-bold tracking-tight whitespace-nowrap ${
              dark ? "text-white/[0.06]" : "text-black/[0.07]"
            }`}
          >
            MANAN GHEVARIYA
          </p>
        </footer>
      </main>

      {/* BOTTOM-LEFT "LIGHTS ON · OFF" SWITCH (Abhay Chopra signature) */}
      <button
        type="button"
        onClick={() => setDark((prev) => !prev)}
        aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
        className={`fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 rounded-full border px-3.5 py-2 font-mono text-xs font-medium backdrop-blur-md transition ${
          dark
            ? "border-white/15 bg-[#1A1A1A]/90 text-zinc-200 hover:border-[#F2E05E]"
            : "border-black/15 bg-white/90 text-neutral-800 hover:border-black"
        }`}
      >
        <Lightbulb className={`h-3.5 w-3.5 ${dark ? "text-[#F2E05E]" : "text-amber-500"}`} />
        <span>Lights {dark ? "off · on" : "on · off"}</span>
      </button>

      {/* BOTTOM-RIGHT FLOATING RESUME / WORK PILL */}
      <a
        href={PROFILE.resumePdfPath}
        download="Manan_Ghevariya_Resume_3Yrs.pdf"
        className={`fixed right-5 bottom-5 z-40 hidden items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold shadow-xl transition sm:inline-flex ${
          dark
            ? "bg-white text-[#121212] hover:bg-[#F2E05E]"
            : "bg-[#121212] text-white hover:bg-[#F2E05E] hover:text-[#121212]"
        }`}
      >
        <Download className="h-3.5 w-3.5" />
        Download Resume
      </a>

      {/* PROJECT CASE STUDY MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            data-lenis-prevent
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overscroll-contain bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              data-lenis-prevent
              onClick={(e) => e.stopPropagation()}
              className={`my-auto max-h-[88dvh] w-full max-w-xl overflow-y-auto overscroll-contain rounded-[24px] border p-5 shadow-2xl sm:p-8 ${
                dark ? "border-[#2A2A2A] bg-[#181818] text-white" : "border-black/10 bg-white text-black"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="rounded-full bg-[#F2E05E] px-3 py-0.5 font-mono text-[11px] font-bold text-[#121212]">
                    {selectedProject.badge}
                  </span>
                  <h3 className="font-editorial mt-3 text-2xl font-medium">
                    {selectedProject.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-[#F2E05E]">
                    {selectedProject.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details modal"
                  className={`rounded-full border p-2 ${subSurface}`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className={`mt-4 text-sm leading-relaxed ${mutedText}`}>
                {selectedProject.description}
              </p>

              <ul className={`mt-4 list-disc space-y-2 pl-5 text-sm ${mutedText}`}>
                {selectedProject.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {selectedProject.tech.map((t) => (
                  <span key={t} className={`rounded-full border px-2.5 py-1 font-mono text-xs ${subSurface}`}>
                    {t}
                  </span>
                ))}
              </div>

              <div className={`mt-6 flex flex-wrap gap-3 border-t pt-5 ${dividerCls}`}>
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#F2E05E] px-4 py-2 text-xs font-bold text-[#121212]"
                  >
                    Open Live App
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold ${subSurface}`}
                  >
                    <FolderGit2 className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PROFILE PHOTO LIGHTBOX MODAL */}
      <AnimatePresence>
        {photoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            data-lenis-prevent
            onClick={() => setPhotoOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overscroll-contain bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 10 }}
              data-lenis-prevent
              onClick={(e) => e.stopPropagation()}
              className={`relative my-auto w-full max-w-md overflow-hidden rounded-3xl border p-3 shadow-2xl ${
                dark ? "border-[#2A2A2A] bg-[#181818]" : "border-black/10 bg-white"
              }`}
            >
              <button
                type="button"
                onClick={() => setPhotoOpen(false)}
                aria-label="Close profile photo"
                className="absolute top-5 right-5 z-10 rounded-full border border-white/20 bg-black/60 p-2 text-white backdrop-blur-sm transition hover:bg-[#F2E05E] hover:text-[#121212]"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src="/profile.jpg"
                alt="Manan Ghevariya — Frontend & Full-Stack Engineer"
                className="max-h-[78dvh] w-full rounded-2xl object-cover"
              />
              <div className="px-2 pt-3 pb-1 text-center">
                <p className={`font-editorial text-lg font-medium ${dark ? "text-white" : "text-black"}`}>
                  {PROFILE.name}
                </p>
                <p className="font-mono text-xs text-[#F2E05E]">
                  {PROFILE.title} · {PROFILE.location}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
