"use client";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-page px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function SectionHeading({ title, intro, className = "" }: { title: string; intro?: string; className?: string }) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <h2 className="text-3xl font-bold leading-tight tracking-tight text-navy sm:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{intro}</p>}
    </div>
  );
}

/** Fade-up ringan saat masuk viewport; dinonaktifkan bila pengguna memilih reduced motion. */
export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.45, delay, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}

const base = "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors duration-200";
const variants = {
  primary: "bg-brand text-white hover:bg-[#1560AD]",
  dark: "bg-navy text-white hover:bg-navy-2",
  outline: "border border-navy/25 bg-white text-navy hover:border-navy hover:bg-soft",
};
export function ButtonLink({ href, children, variant = "primary", arrow = false, external = false, className = "" }: {
  href: string; children: ReactNode; variant?: keyof typeof variants; arrow?: boolean; external?: boolean; className?: string;
}) {
  return (
    <a href={href} className={`${base} ${variants[variant]} ${className}`} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
      {arrow && <ArrowRight size={16} aria-hidden />}
    </a>
  );
}

export function DemoBadge({ children = "Illustrative Mockup · Synthetic Data" }: { children?: ReactNode }) {
  return <span className="inline-flex shrink-0 rounded-full bg-navy px-3 py-1 text-[11px] font-semibold text-white">{children}</span>;
}
