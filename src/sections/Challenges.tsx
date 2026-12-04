import { Container, SectionHeading } from "@/components/ui/primitives";
import { challenges } from "@/data/content";

export function Challenges() {
  return (
    <section id="challenges" className="bg-soft py-14 sm:py-20">
      <Container>
        <SectionHeading title="Your Business Has Data. Are You Making the Most of It?" intro="Data sudah ada, tetapi belum selalu menjawab pertanyaan pemilik bisnis." />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {challenges.map((c) => (
            <li key={c.title} className="rounded-xl border border-line bg-white p-6">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-light text-brand"><c.icon size={20} aria-hidden /></span>
              <h3 className="mt-5 text-base font-bold text-navy">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{c.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
