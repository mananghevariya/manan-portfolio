"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

/**
 * Top Butter-Yellow (#F2E05E) scroll progress bar.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-50 h-[2.5px] origin-left bg-[#F2E05E]"
    />
  );
}

/**
 * Global ambient mouse-following glow across the blueprint canvas.
 */
export function CursorAura({ dark = true }: { dark?: boolean }) {
  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mouseX, mouseY]);

  const background = useMotionTemplate`radial-gradient(520px circle at ${smoothX}px ${smoothY}px, ${
    dark ? "rgba(242, 224, 94, 0.075)" : "rgba(217, 119, 6, 0.07)"
  }, transparent 60%)`;

  return (
    <motion.div
      aria-hidden="true"
      style={{ background }}
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}

/**
 * Sakshi-inspired subtle twinkling particle / starfield canvas behind dark mode.
 */
export function StarfieldCanvas({ active = true }: { active?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const stars = Array.from({ length: 58 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.4 + 0.4,
      alpha: Math.random() * 0.6 + 0.15,
      speed: Math.random() * 0.015 + 0.005,
      phase: Math.random() * Math.PI * 2,
      warm: Math.random() > 0.65,
    }));

    let tick = 0;
    const draw = () => {
      tick += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of stars) {
        const a = s.alpha * (0.55 + 0.45 * Math.sin(tick * s.speed + s.phase));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.warm
          ? `rgba(242, 224, 94, ${a})`
          : `rgba(255, 255, 255, ${a * 0.7})`;
        ctx.fill();
      }
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-80"
    />
  );
}

/**
 * Abhay Chopra-inspired left-edge pixel ruler tick marks (50..900).
 */
export function LeftPixelRuler({ dark = true }: { dark?: boolean }) {
  const ticks = [
    50, 100, 150, 200, 250, 300, 350, 400, 450, 500, 550, 600, 650, 700, 750,
    800, 850, 900,
  ];
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed top-20 left-2 z-20 hidden flex-col justify-between gap-7 font-mono text-[10px] select-none xl:flex ${
        dark ? "text-white/25" : "text-black/25"
      }`}
    >
      {ticks.map((t) => (
        <div key={t} className="flex items-center gap-1.5">
          <span className={`h-px w-2 ${dark ? "bg-white/20" : "bg-black/20"}`} />
          <span>{t}</span>
        </div>
      ))}
    </div>
  );
}

/**
 * Interactive Blueprint Card with cursor-following radial spotlight, glowing border, and subtle 3D spring tilt.
 */
export function InteractiveBlueprintCard({
  children,
  dark = true,
  className = "",
  onClick,
  tilt = true,
}: {
  children: React.ReactNode;
  dark?: boolean;
  className?: string;
  onClick?: () => void;
  tilt?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const [hovered, setHovered] = useState(false);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [3.5, -3.5]), {
    stiffness: 240,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-3.5, 3.5]), {
    stiffness: 240,
    damping: 22,
  });

  const spotlightBg = useMotionTemplate`radial-gradient(460px circle at ${px}px ${py}px, ${
    dark ? "rgba(242, 224, 94, 0.14)" : "rgba(217, 119, 6, 0.10)"
  }, transparent 55%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    px.set(x);
    py.set(y);
    mx.set(x / rect.width - 0.5);
    my.set(y / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mx.set(0);
    my.set(0);
  };

  return (
    <div style={{ perspective: 1100 }}>
      <motion.div
        ref={ref}
        onClick={onClick}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          tilt
            ? { rotateX, rotateY, transformStyle: "preserve-3d" }
            : undefined
        }
        whileHover={{ y: -4, scale: 1.008 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className={`relative overflow-hidden rounded-[20px] border transition-colors duration-300 ${
          dark
            ? "border-[#2A2A2A] bg-[#1A1A1A] hover:border-[#F2E05E]/50"
            : "border-black/10 bg-white/95 shadow-sm hover:border-[#d97706]/50"
        } ${className}`}
      >
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBg }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.25 }}
          className="pointer-events-none absolute -inset-px z-0"
        />
        <div className="relative z-10 h-full">{children}</div>
      </motion.div>
    </div>
  );
}

/**
 * Scroll-linked Work card glide (scales and settles smoothly as it enters viewport).
 */
export function ScrollProjectGlide({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [38, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);

  return (
    <motion.div ref={ref} style={{ y, scale }} className={className}>
      {children}
    </motion.div>
  );
}

/**
 * Magnetic button/link wrapper.
 */
export function Magnetic({
  children,
  className = "",
  strength = 0.22,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setPos({ x, y });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 260, damping: 18, mass: 0.4 }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Smooth entrance reveal on scroll (keeps opacity 1 so content is never hidden).
 */
export function RevealBlock({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 1, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Abhay Chopra-inspired 2-row continuous horizontal marquee.
 */
export function TwoRowMarquee({
  row1,
  row2,
  dark = true,
}: {
  row1: { label: string; highlight: string }[];
  row2: { label: string; highlight: string }[];
  dark?: boolean;
}) {
  const pillCls = dark
    ? "border-[#2A2A2A] bg-[#1A1A1A] text-[#9A9A9A]"
    : "border-black/10 bg-white text-neutral-600";
  const hlCls = dark
    ? "text-white font-semibold"
    : "text-neutral-900 font-semibold";

  return (
    <div className="space-y-3 overflow-hidden py-2 select-none">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 28 }}
        className="flex w-max gap-3"
      >
        {[...row1, ...row1].map((item, i) => (
          <div
            key={`r1-${i}`}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs whitespace-nowrap ${pillCls}`}
          >
            <span className="h-2 w-2 rounded-full bg-[#F2E05E]" />
            <span>{item.label}</span>
            <span className={hlCls}>{item.highlight}</span>
          </div>
        ))}
      </motion.div>

      <motion.div
        animate={{ x: ["-50%", "0%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 32 }}
        className="flex w-max gap-3"
      >
        {[...row2, ...row2].map((item, i) => (
          <div
            key={`r2-${i}`}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs whitespace-nowrap ${pillCls}`}
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>{item.label}</span>
            <span className={hlCls}>{item.highlight}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
