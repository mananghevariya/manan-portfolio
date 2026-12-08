import type { Metadata } from "next";
import { Caveat, Inter, JetBrains_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const caveat = Caveat({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://manan-portfolio-umber-beta.vercel.app"),
  alternates: {
    canonical: "/",
  },
  title: "Manan Ghevariya — Frontend & Full-Stack Engineer | React, Next.js, AI",
  description:
    "Hire Manan Ghevariya — Frontend & Full-Stack Engineer (2.5+ yrs) building SEO-optimized Next.js websites, MERN SaaS dashboards, Razorpay/Stripe platforms, and AI RAG chatbots.",
  keywords: [
    "Manan Ghevariya",
    "Frontend Developer India",
    "Full-Stack Engineer",
    "React.js Developer",
    "Next.js Developer",
    "MERN Stack Developer",
    "TypeScript Developer",
    "Freelance Web Developer Surat",
    "AI Chatbot Developer",
    "SaaS Dashboard Developer",
  ],
  authors: [{ name: "Manan Ghevariya" }],
  openGraph: {
    title: "Manan Ghevariya — Frontend & Full-Stack Engineer",
    description:
      "2.5+ years building fast, SEO-friendly Next.js websites, SaaS billing dashboards, e-commerce platforms, and AI RAG chatbots.",
    type: "website",
    url: "https://manan-portfolio-umber-beta.vercel.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "Manan Ghevariya — Frontend & Full-Stack Engineer",
    description:
      "React.js, Next.js, TypeScript, MERN Stack & AI Automation Engineer.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Manan Ghevariya",
    jobTitle: "Frontend & Full-Stack Engineer",
    url: "https://manan-portfolio-umber-beta.vercel.app",
    image: "https://manan-portfolio-umber-beta.vercel.app/profile.jpg",
    email: "mailto:mananghevariya29@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Surat",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "RK University, Rajkot",
    },
    knowsAbout: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "AI RAG Chatbots",
      "Google Gemini API",
      "Razorpay",
      "Stripe",
      "Technical SEO",
      "Core Web Vitals",
    ],
    sameAs: [
      "https://github.com/mananghevariya",
      "https://www.linkedin.com/in/manan-ghevariya",
      "https://www.freelancer.com/u/manang64",
      "https://www.refrens.com/app/manan-ghevariya/profile",
    ],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${caveat.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full selection:bg-[#F2E05E]/30 selection:text-[#F2E05E]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
