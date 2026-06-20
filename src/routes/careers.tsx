import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/ora/Layout";
import { PageHero } from "@/components/ora/PageHero";
import { Reveal } from "@/components/ora/Reveal";
import { ArrowUpRight } from "lucide-react";

const JOBS = [
  { t: "Senior Architect", loc: "Malappuram", type: "Full-time" },
  { t: "Interior Designer", loc: "Malappuram", type: "Full-time" },
  { t: "3D Visualization Lead", loc: "Remote · India", type: "Full-time" },
  { t: "Architecture Intern", loc: "Malappuram", type: "6 months" },
  { t: "Site Engineer", loc: "Kerala (multiple)", type: "Full-time" },
];

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — ORA Architecture" },
      { name: "description", content: "Open roles, internships and collaborations at ORA Architecture — a Kerala studio hiring slowly for craft, curiosity and care." },
      { property: "og:title", content: "Careers — ORA Architecture" },
      { property: "og:description", content: "Join a studio designing beyond time." },
    ],
  }),
  component: Careers,
});

function Careers() {
  return (
    <Layout>
      <PageHero eyebrow="Careers" title="Build a quieter kind of practice." intro="We hire slowly, for craft and curiosity. If you draw before you speak, we'd like to know you." />

      <section className="mx-auto max-w-[1600px] px-6 pb-32 md:px-12">
        <ul className="border-t border-border">
          {JOBS.map((j, i) => (
            <Reveal key={j.t} delay={i * 0.04}>
              <li>
                <a href="#apply" className="group grid grid-cols-12 items-baseline gap-6 border-b border-border py-8 transition-colors hover:bg-secondary">
                  <span className="display col-span-12 text-3xl md:col-span-6 md:text-5xl">
                    <span className="mr-5 align-top text-sm text-muted-foreground">0{i + 1}</span>
                    {j.t}
                  </span>
                  <span className="col-span-6 text-sm uppercase tracking-[0.18em] text-muted-foreground md:col-span-3">{j.loc}</span>
                  <span className="col-span-5 text-sm uppercase tracking-[0.18em] text-muted-foreground md:col-span-2">{j.type}</span>
                  <ArrowUpRight className="col-span-1 justify-self-end transition-transform group-hover:rotate-45" />
                </a>
              </li>
            </Reveal>
          ))}
        </ul>

        <div id="apply" className="mt-24 grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <h2 className="display text-5xl md:text-6xl">Don't see your role?</h2>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-6 md:col-start-7">
            <p className="text-lg text-muted-foreground">Write to us at <a className="text-foreground underline-offset-4 hover:underline" href="mailto:orarc24@gmail.com">orarc24@gmail.com</a> with a portfolio and a short note on what kind of building you'd like to spend the next decade making.</p>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
}
