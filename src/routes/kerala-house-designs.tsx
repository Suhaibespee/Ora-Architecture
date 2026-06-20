import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/ora/Layout";
import { PageHero } from "@/components/ora/PageHero";
import { Reveal } from "@/components/ora/Reveal";
import heroVilla from "@/assets/hero-villa.jpg";

const HERO_IMAGE = "https://oraarchitecture.in" + heroVilla;
const PUBLISHED = "2026-01-15";

export const Route = createFileRoute("/kerala-house-designs")({
  head: () => ({
    meta: [
      { title: "Modern & Luxury House Designs in Kerala — ORA Architecture" },
      {
        name: "description",
        content:
          "A guide to modern and luxury house designs in Kerala — Breathable Architecture for heat, monsoon and light across Malappuram, Kozhikode and Kochi.",
      },
      { property: "og:title", content: "Modern & Luxury House Designs in Kerala — ORA Architecture" },
      {
        property: "og:description",
        content:
          "Climate-first villas in Kerala — courtyards, deep verandahs, cross-ventilation and locally-sourced stone, timber and oxide finishes.",
      },
      { property: "og:url", content: "https://oraarchitecture.in/kerala-house-designs" },
      { property: "og:type", content: "article" },
      { property: "og:image", content: HERO_IMAGE },
    ],
    links: [{ rel: "canonical", href: "https://oraarchitecture.in/kerala-house-designs" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Modern & Luxury House Designs in Kerala",
          image: [HERO_IMAGE],
          datePublished: PUBLISHED,
          dateModified: PUBLISHED,
          about: "Kerala house design, climate-responsive architecture, luxury villas",
          author: { "@type": "Organization", name: "ORA Architecture and Interiors" },
          publisher: {
            "@type": "Organization",
            name: "ORA Architecture and Interiors",
            logo: { "@type": "ImageObject", url: HERO_IMAGE },
          },
          mainEntityOfPage: "https://oraarchitecture.in/kerala-house-designs",
        }),
      },
    ],
  }),
  component: KeralaHouseDesigns,
});

function KeralaHouseDesigns() {
  return (
    <Layout>
      <PageHero
        eyebrow="Guide"
        title="Modern & luxury house designs in Kerala."
        intro="Why a villa in Pandikkad is not a villa in Pune — and how Breathable Architecture answers the climate, the light and the way Malayali families actually live."
      />

      <article className="mx-auto max-w-3xl px-6 py-20 md:py-28 prose-base">
        <Reveal>
          <h2 className="display text-3xl md:text-4xl">The Kerala brief is different.</h2>
          <p className="mt-6 text-foreground/80">
            Three things shape every house we design here: a year of 80%+ humidity, a six-month monsoon
            and a sun that sits almost overhead. Pretending those don't exist is how houses end up
            running three air conditioners through July. We start from the opposite end — we design the
            house to breathe, and then add machines only where the brief truly needs them.
          </p>
        </Reveal>

        <Reveal>
          <h2 className="display mt-16 text-3xl md:text-4xl">Breathable Architecture, in five moves.</h2>
          <ol className="mt-6 space-y-6 text-foreground/80">
            <li>
              <strong>Courtyards as lungs.</strong> A central court (nadumuttam, rethought) pulls hot air
              up and out, and pulls cool, shaded air in from the verandahs. It also gives every interior
              room a second source of daylight.
            </li>
            <li>
              <strong>Deep verandahs and sloping roofs.</strong> Overhangs of 1.2–1.8 m keep monsoon
              rain off the walls and direct sun off the glass. Sloped Mangalore-tile or standing-seam
              roofs handle the 3,000 mm of rain Malappuram sees in a year.
            </li>
            <li>
              <strong>Cross-ventilation by default.</strong> Every habitable room gets openings on at
              least two sides. Jaalis, louvred shutters and operable clerestories let the house exhale
              even when it is locked.
            </li>
            <li>
              <strong>Local material, long life.</strong> Laterite, kota stone, athangudi, IPS oxide
              floors, seasoned anjili and teak — finishes that age beautifully in this humidity rather
              than fighting it.
            </li>
            <li>
              <strong>Light as a material.</strong> North light for studies, filtered east light for
              kitchens, controlled west light for living rooms. Light is treated as carefully as stone.
            </li>
          </ol>
        </Reveal>

        <Reveal>
          <h2 className="display mt-16 text-3xl md:text-4xl">Luxury, redefined for Kerala.</h2>
          <p className="mt-6 text-foreground/80">
            Luxury here is not a chandelier. It is a verandah that catches the breeze before the rain
            arrives, a stone floor that stays cool barefoot in April, a courtyard that turns into a
            theatre of monsoon. Our luxury villas in Malappuram, Kozhikode, Thrissur and Kochi work in
            that register — quiet, tactile, climate-first.
          </p>
        </Reveal>

        <Reveal>
          <h2 className="display mt-16 text-3xl md:text-4xl">Indicative costs.</h2>
          <p className="mt-6 text-foreground/80">
            Turnkey budgets in Kerala in 2026 sit around ₹2,600/sq.ft for Standard finishes,
            ₹3,800/sq.ft for Premium and ₹5,500/sq.ft for Luxury. Use our{" "}
            <Link to="/tools" className="underline underline-offset-4">
              Construction Cost Calculator
            </Link>{" "}
            to triangulate a number before we meet.
          </p>
        </Reveal>

        <Reveal>
          <h2 className="display mt-16 text-3xl md:text-4xl">See it built.</h2>
          <p className="mt-6 text-foreground/80">
            Every principle above is in our{" "}
            <Link to="/portfolio" className="underline underline-offset-4">
              portfolio
            </Link>{" "}
            of villas and residences. When you're ready,{" "}
            <Link to="/contact" className="underline underline-offset-4">
              start a conversation
            </Link>
            .
          </p>
        </Reveal>
      </article>
    </Layout>
  );
}
