"use client";
import { motion, useReducedMotion } from "framer-motion";
import { ButtonLink, Container } from "@/components/ui/primitives";
import { HeroDashboard } from "@/components/charts/Dashboards";

const sectors = ["Restoran & Cafe", "Hotel & Penginapan", "UMKM F&B"];

export function Hero() {
  const reduce = useReducedMotion();
  const item = (i: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5, delay: 0.08 * i, ease: "easeOut" as const } };
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-brand-light/60 to-white">
      <Container className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_1.1fr] lg:gap-10 lg:py-24">
        <div>
          <motion.h1 {...item(0)} className="text-4xl font-extrabold leading-[1.08] tracking-tight text-navy sm:text-5xl xl:text-[3.5rem]">
            Turning Business Data Into Better Decisions.
          </motion.h1>
          <motion.p {...item(1)} className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Transform your business data into meaningful insights. We help F&amp;B and hospitality businesses understand performance, discover opportunities, and make better decisions through data analytics.
          </motion.p>
          <motion.div {...item(2)} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#services" variant="primary" arrow>Explore Our Services</ButtonLink>
            <ButtonLink href="#contact" variant="outline">Discuss Your Business</ButtonLink>
          </motion.div>
          <motion.ul {...item(3)} className="mt-8 flex flex-wrap gap-2" aria-label="Sektor bisnis">
            {sectors.map((s) => (
              <li key={s} className="rounded-full border border-navy/20 bg-white px-3.5 py-1.5 text-xs font-medium text-navy">{s}</li>
            ))}
          </motion.ul>
        </div>
        <motion.div {...item(2)} className="min-w-0"><HeroDashboard /></motion.div>
      </Container>
    </section>
  );
}
