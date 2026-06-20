import { HorizonLine, Reveal } from "./Reveal";

export function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <section className="mx-auto max-w-[1600px] px-6 pb-20 pt-16 md:px-12 md:pb-32 md:pt-24">
      <Reveal>
        <div className="eyebrow text-muted-foreground">{eyebrow}</div>
      </Reveal>
      <Reveal delay={0.1} className="mt-6">
        <h1 className="display text-5xl text-balance md:text-8xl">{title}</h1>
      </Reveal>
      <div className="mt-10 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <HorizonLine />
        </div>
        {intro && (
          <Reveal delay={0.2} className="md:col-span-6 md:col-start-7">
            <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">{intro}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
