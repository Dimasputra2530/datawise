import { Container, Reveal, SectionHeading } from "@/components/ui/primitives";
import { process } from "@/data/content";

export function Process() {
  return (
    <section id="process" className="bg-soft py-14 sm:py-20">
      <Container>
        <SectionHeading title="How We Work" intro="Tujuh tahap yang jelas, dari memahami bisnis hingga mengevaluasi hasil bersama Anda." />
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((s, i) => (
            <Reveal key={s.title} delay={(i % 4) * 0.06}>
              <li className="h-full rounded-xl border border-line bg-white p-6">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-navy text-sm font-bold text-white">{i + 1}</span>
                <h3 className="mt-4 text-base font-bold leading-snug text-navy">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
              </li>
            </Reveal>
          ))}
          <li className="flex flex-col justify-between rounded-xl bg-navy p-6 text-white sm:col-span-2 lg:col-span-1">
            <p className="text-sm font-semibold text-sky-300">Prinsip kami</p>
            <p className="mt-4 text-xl font-bold leading-snug">Mulai dari pertanyaan bisnis, bukan dari alat.</p>
            <p className="mt-6 text-sm text-white/70">Setiap tahap dibahas bersama Anda.</p>
          </li>
        </ol>
      </Container>
    </section>
  );
}
