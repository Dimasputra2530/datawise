import { Instagram, Mail, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/primitives";
import { emailHref, instagramHref, siteConfig, whatsappHref } from "@/config/site";

const PENDING = "Belum dikonfigurasi";

export function Contact() {
  const wa = whatsappHref();
  const mail = emailHref();
  const ig = instagramHref();
  const rows = [
    { icon: MessageCircle, label: "WhatsApp", value: siteConfig.contact.whatsappNumber ? `+${siteConfig.contact.whatsappNumber.replace(/\D/g, "")}` : "", href: wa },
    { icon: Mail, label: "Email", value: siteConfig.contact.email, href: mail },
    { icon: Instagram, label: "Instagram", value: siteConfig.contact.instagram ? `@${siteConfig.contact.instagram.replace(/^@/, "")}` : "", href: ig },
  ];
  return (
    <section id="contact" className="bg-white py-14 sm:py-20">
      <Container className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div className="rounded-2xl bg-navy p-8 text-white sm:p-12">
          <h2 className="text-3xl font-bold leading-tight sm:text-4xl">Every Business Has Data. Let&rsquo;s Turn Yours Into Meaningful Decisions.</h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-white/75">
            Tell us about your business challenges. Let&rsquo;s discuss how your data can help you make better decisions.
          </p>
          {wa ? (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#2A80DB]">
              <MessageCircle size={18} aria-hidden /> Chat via WhatsApp
            </a>
          ) : (
            <div className="mt-8">
              <button type="button" disabled className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg bg-white/15 px-6 py-3.5 text-sm font-semibold text-white/70">
                <MessageCircle size={18} aria-hidden /> Chat via WhatsApp
              </button>
              <p className="mt-2 text-xs text-white/60">Tombol aktif setelah nomor WhatsApp diisi di <code>src/config/site.ts</code>.</p>
            </div>
          )}
        </div>
        <ul className="flex flex-col gap-4">
          {rows.map((r) => {
            const inner = (
              <>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-navy text-white"><r.icon size={20} aria-hidden /></span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold text-muted">{r.label}</span>
                  <span className={`block truncate text-base font-bold ${r.value ? "text-navy" : "text-muted"}`}>{r.value || PENDING}</span>
                </span>
              </>
            );
            return (
              <li key={r.label} className="flex flex-1">
                {r.href ? (
                  <a href={r.href} target={r.label === "Email" ? undefined : "_blank"} rel="noopener noreferrer" className="flex w-full items-center gap-4 rounded-xl bg-soft p-6 transition-colors hover:bg-brand-light">{inner}</a>
                ) : (
                  <div className="flex w-full items-center gap-4 rounded-xl bg-soft p-6">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
