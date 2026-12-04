import { Container, ButtonLink, SectionHeading } from "@/components/ui/primitives";
import { services } from "@/data/content";

export function Services() {
  return (
    <section id="services" className="bg-white py-14 sm:py-20">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading title="Our Services" intro="Lima layanan yang dapat dikombinasikan sesuai kebutuhan dan skala bisnis Anda." />
          <ButtonLink href="#contact" variant="dark" arrow className="self-start">Diskusikan Kebutuhan Anda</ButtonLink>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {services.map((s, i) => (
            <li key={s.title} className={`flex flex-col rounded-xl bg-soft p-6 ${i >= 3 ? "lg:col-span-3" : "lg:col-span-2"}`}>
              <span className="grid h-12 w-12 place-items-center rounded-full bg-navy text-white"><s.icon size={22} aria-hidden /></span>
              <h3 className="mt-5 text-lg font-bold leading-snug text-navy">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink">{s.text}</p>
              <div className="mt-auto border-t border-line pt-4">
                <p className="mt-4 text-xs font-bold text-brand">Manfaat</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{s.benefit}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
