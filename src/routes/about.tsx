import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/ora/Layout";
import { PageHero } from "@/components/ora/PageHero";
import { Reveal } from "@/components/ora/Reveal";
import studio from "@/assets/studio.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — ORA Architecture" },
      { name: "description", content: "ORA Architecture — our story, vision, values, team and design process." },
      { property: "og:title", content: "About — ORA Architecture" },
      { property: "og:description", content: "A studio designing at the edge of land, light and time." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <Layout>
      <PageHero
        eyebrow="About"
        title="A studio at the edge of time."
        intro="ORA — from the Latin Ōra, meaning edge of the sea. We design the threshold where dreams meet reality, transforming fleeting moments into permanent monuments."
      />

      <section className="mx-auto max-w-[1600px] px-6 pb-24 md:px-12">
        <Reveal>
          <img src={studio} alt="ORA studio" width={1600} height={1200} className="aspect-[16/9] w-full object-cover" />
        </Reveal>
      </section>

      <Section eyebrow="Our Vision" title="Architecture remembered." copy="We design for the future while honoring the present. Through cutting-edge visualization, restrained technology and a deep respect for craft, we create buildings that remain quietly relevant for generations." />

      <Section eyebrow="Core Values" dark>
        <div className="grid gap-10 md:grid-cols-2">
          {[
            { t: "Timeless Innovation", d: "We pursue tomorrow's tools with the patience of an old craft." },
            { t: "Grounded Integrity", d: "Transparent process. Honest budget. No surprises after the keys." },
            { t: "Empowerment Through Knowledge", d: "We teach as we build, so clients become co-authors." },
            { t: "Human-Centric Precision", d: "Every joint, every threshold, designed around the body." },
          ].map((v) => (
            <Reveal key={v.t}>
              <div className="border-t border-background/20 pt-6">
                <div className="display text-3xl">{v.t}</div>
                <p className="mt-4 text-muted-foreground">{v.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section eyebrow="Process" title="Six considered steps.">
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {["Listen", "Site", "Sketch", "Refine", "Build", "Inhabit"].map((s, i) => (
            <Reveal key={s} delay={i * 0.05}>
              <li className="border-t border-border pt-5">
                <div className="text-xs text-muted-foreground">0{i + 1}</div>
                <div className="display mt-2 text-3xl">{s}</div>
              </li>
            </Reveal>
          ))}
        </ol>
      </Section>
    </Layout>
  );
}

function Section({
  eyebrow,
  title,
  copy,
  children,
  dark,
}: {
  eyebrow: string;
  title?: string;
  copy?: string;
  children?: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <section className={`border-t border-border py-24 md:py-32 ${dark ? "bg-foreground text-background" : "bg-background"}`}>
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <Reveal>
          <div className={`eyebrow ${dark ? "text-background/60" : "text-muted-foreground"}`}>{eyebrow}</div>
        </Reveal>
        {title && (
          <Reveal delay={0.1} className="mt-6">
            <h2 className="display text-5xl md:text-7xl">{title}</h2>
          </Reveal>
        )}
        {copy && (
          <Reveal delay={0.2} className="mt-8 max-w-2xl">
            <p className={`text-lg leading-relaxed ${dark ? "text-background/80" : "text-muted-foreground"}`}>{copy}</p>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
