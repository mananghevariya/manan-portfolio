"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Top Terracotta-to-Copper scroll progress bar.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#f07446] via-[#d9582b] to-[#b23e16]"
    />
  );
}

/**
 * Spring settle reveal (keeps opacity: 1 so nothing ever hides).
 */
export function ScrollReveal({
  children,
  delay = 0,
  y = 22,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 1, y, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.165, 0.84, 0.44, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Continuous auto-rolling kinetic glass ribbon.
 */
export function ScrollKineticBand({
  text = "REACT.JS • NEXT.JS • TYPESCRIPT • NODE.JS • MONGODB • GEMINI AI • RAG CHATBOTS • RAZORPAY •",
}: {
  text?: string;
}) {
  return (
    <div className="overflow-hidden border-y border-white/20 bg-[#1a130e]/82 py-3.5 text-[#ff9f78] select-none backdrop-blur-xl">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 24,
        }}
        className="flex w-max whitespace-nowrap text-xs font-semibold uppercase tracking-[0.22em] sm:text-sm"
      >
        <span className="pr-8">{text}</span>
        <span className="pr-8">{text}</span>
      </motion.div>
    </div>
  );
}
