import Image from "next/image";
import { Container } from "@/components/ui/primitives";
import { navItems, services } from "@/data/content";
import { emailHref, instagramHref, siteConfig, whatsappHref } from "@/config/site";

export function Footer() {
  const contacts = [
    { label: "WhatsApp", text: siteConfig.contact.whatsappNumber ? `+${siteConfig.contact.whatsappNumber.replace(/\D/g, "")}` : "", href: whatsappHref() },
    { label: "Email", text: siteConfig.contact.email, href: emailHref() },
    { label: "Instagram", text: siteConfig.contact.instagram ? `@${siteConfig.contact.instagram.replace(/^@/, "")}` : "", href: instagramHref() },
  ];
  const h = "text-sm font-bold text-navy";
  const a = "text-sm text-muted transition-colors hover:text-brand";
  return (
    <footer className="border-t border-line bg-white">
      <Container className="grid gap-10 py-10 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.3fr_1.1fr]">
        <div>
          <Image src={siteConfig.logo} alt="Datawise.id" width={854} height={522} className="h-16 w-auto" />
          <p className="mt-4 max-w-xs text-sm font-medium text-navy">{siteConfig.tagline}</p>
        </div>
        <nav aria-label="Navigasi footer">
          <p className={h}>Navigasi</p>
          <ul className="mt-4 space-y-2.5">{navItems.map((n) => <li key={n.href}><a href={n.href} className={a}>{n.label}</a></li>)}</ul>
        </nav>
        <div>
          <p className={h}>Layanan</p>
          <ul className="mt-4 space-y-2.5">{services.map((s) => <li key={s.title}><a href="#services" className={a}>{s.title}</a></li>)}</ul>
        </div>
        <div>
          <p className={h}>Kontak</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {contacts.map((c) => (
              <li key={c.label}>
                <span className="text-muted">{c.label}: </span>
                {c.href ? <a href={c.href} className="font-medium text-navy hover:text-brand">{c.text}</a> : <span className="text-muted">belum dikonfigurasi</span>}
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <div className="border-t border-line">
        <Container className="py-5 text-xs text-muted">&copy; {siteConfig.copyrightYear} Datawise.id. All rights reserved.</Container>
      </div>
    </footer>
  );
}
