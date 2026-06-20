import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/ora/Layout";
import { PageHero } from "@/components/ora/PageHero";
import { Reveal } from "@/components/ora/Reveal";
import { ArrowUpRight } from "lucide-react";

const SERVICES = [
  { t: "Architecture", d: "Ground-up residential design with a focus on light, airflow and lifespan.", points: ["Concept & schematic design", "Detailed development", "Construction documentation", "Site supervision"] },
  { t: "Interiors", d: "Bespoke interior design integrated with the building, never bolted on.", points: ["Spatial planning", "Material & finish curation", "Custom joinery & furniture", "Lighting design"] },
  { t: "Construction", d: "Design & build delivery with one accountable team from sketch to keys.", points: ["Pre-construction planning", "Procurement", "Quality assurance", "Handover & aftercare"] },
  { t: "Consultancy", d: "Strategic advisory for landowners, developers and discerning self-builders.", points: ["Feasibility studies", "Plot analysis", "Design audits", "Visualization & 3D"] },
];

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — ORA Architecture" },
      { name: "description", content: "Architecture, interiors, construction and consultancy — one studio, sketch to keys." },
      { property: "og:title", content: "Services — ORA Architecture" },
      { property: "og:description", content: "Architecture, interiors, construction, consultancy." },
      { property: "og:url", content: "https://oraarchitecture.in/services" },
    ],
    links: [{ rel: "canonical", href: "https://oraarchitecture.in/services" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": SERVICES.map((s) => ({
            "@type": "Service",
            name: s.t,
            description: s.d,
            serviceType: s.t,
            areaServed: { "@type": "Place", name: "Kerala, India" },
            provider: {
              "@type": "Organization",
              name: "ORA Architecture and Interiors",
              url: "https://oraarchitecture.in",
            },
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: `${s.t} offerings`,
              itemListElement: s.points.map((p) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: p },
              })),
            },
          })),
        }),
      },
    ],
  }),
  component: Services,
});

function Services() {
  return (
    <Layout>
      <PageHero eyebrow="Services" title="One studio. Sketch to keys." intro="Four disciplines, one team. We close the gap between vision and inhabited space." />

      <div className="mx-auto max-w-[1600px] px-6 pb-24 md:px-12">
        <div className="grid gap-px bg-border md:grid-cols-2">
          {SERVICES.map((s, i) => (
            <Reveal key={s.t} delay={(i % 2) * 0.08}>
              <article className="group flex h-full flex-col justify-between bg-background p-10 transition-colors hover:bg-secondary md:p-16">
                <div>
                  <div className="eyebrow text-muted-foreground">0{i + 1}</div>
                  <h2 className="display mt-6 text-4xl md:text-6xl">{s.t}</h2>
                  <p className="mt-6 max-w-md text-muted-foreground">{s.d}</p>
                </div>
                <ul className="mt-10 space-y-2 text-sm">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 border-t border-border pt-3">
                      <span className="h-px w-6 bg-ember" style={{ backgroundColor: "var(--ember)" }} />
                      {p}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="mt-10 inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em]">
                  Enquire <ArrowUpRight size={14} className="transition-transform group-hover:rotate-45" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Layout>
  );
}
