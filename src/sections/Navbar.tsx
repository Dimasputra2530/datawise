"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navItems } from "@/data/content";
import { siteConfig } from "@/config/site";
import { ButtonLink, Container } from "@/components/ui/primitives";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur transition-colors ${scrolled ? "border-line" : "border-transparent"}`}>
      <Container className="flex h-[72px] items-center justify-between">
        <a href="#home" aria-label="Datawise.id — ke atas" onClick={() => setOpen(false)}>
          <Image src={siteConfig.logo} alt="Datawise.id" width={854} height={522} priority className="h-12 w-auto" />
        </a>
        <nav aria-label="Navigasi utama" className="hidden items-center gap-8 lg:flex">
          {navItems.map((n) => (
            <a key={n.href} href={n.href} className="text-sm font-medium text-ink transition-colors hover:text-brand">{n.label}</a>
          ))}
          <ButtonLink href="#contact" variant="dark">Let&rsquo;s Discuss</ButtonLink>
        </nav>
        <button type="button" className="rounded-md p-2 text-navy lg:hidden" aria-expanded={open} aria-controls="mobile-nav"
          aria-label={open ? "Tutup menu" : "Buka menu"} onClick={() => setOpen((v) => !v)}>
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </Container>
      {open && (
        <nav id="mobile-nav" aria-label="Navigasi seluler" className="border-t border-line bg-white lg:hidden">
          <Container className="flex flex-col py-3">
            {navItems.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-b border-line/70 py-3.5 text-base font-medium text-ink">{n.label}</a>
            ))}
            <ButtonLink href="#contact" variant="dark" className="mt-4" >Let&rsquo;s Discuss</ButtonLink>
          </Container>
        </nav>
      )}
    </header>
  );
}
