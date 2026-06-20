import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import heroVilla from "@/assets/hero-villa.jpg";
import studio from "@/assets/studio.jpg";
import { Layout } from "@/components/ora/Layout";
import { HorizonLine, Reveal } from "@/components/ora/Reveal";
import { projects } from "@/lib/projects";
import { ArrowUpRight, Wind, Sun, Trees, Layers } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ORA Architecture — Designing Beyond Time" },
      { name: "description", content: "Luxury architecture and interior studio crafting breathable residential spaces across Kerala, India and beyond." },
      { property: "og:title", content: "ORA Architecture — Designing Beyond Time" },
      { property: "og:description", content: "Where dreams meet reality. Award-worthy villas and interiors crafted around human experience." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <Layout hero>
      <Hero />
      <Philosophy />
      <FeaturedWork />
      <Breathable />
      <Services />
      <Testimonials />
      <Reach />
      <FinalCTA />
    </Layout>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section ref={ref} className="relative h-[100svh] w-full overflow-hidden bg-foreground">
      <motion.div style={{ scale, y }} className="absolute inset-0">
        <img src={heroVilla} alt="Luxury villa at golden hour" className="h-full w-full object-cover" width={1920} height={1080} fetchPriority="high" decoding="async" />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/30 via-foreground/10 to-foreground/80" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 flex h-full flex-col justify-between px-6 pb-12 pt-32 md:px-12 md:pt-40 text-background">
        <div className="flex items-center gap-4">
          <span className="eyebrow opacity-80">Ōra — edge of the sea</span>
          <span className="hidden h-px w-24 bg-ember md:block" style={{ backgroundColor: "var(--ember)" }} />
        </div>

        <div className="max-w-6xl">
          <h1 className="display text-[14vw] leading-[0.88] md:text-[10vw]">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                className="block"
              >
                Designing
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
                className="block"
              >
                Beyond <em className="not-italic text-ember" style={{ color: "var(--ember)" }}>Time.</em>
              </motion.span>
            </span>
          </h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.9 }}
            style={{ transformOrigin: "left", backgroundColor: "var(--ember)" }}
            className="mt-8 h-px w-full max-w-3xl"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.1 }}
            className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
          >
            <p className="max-w-md text-lg text-background/85 md:text-xl">
              Where dreams meet reality. A studio crafting breathable, human-centric architecture along the edges of land, light and time.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-ember px-7 py-4 text-sm uppercase tracking-[0.2em] text-foreground transition-transform hover:-translate-y-0.5"
                style={{ backgroundColor: "var(--ember)", color: "var(--ink)" }}
              >
                Start your project
                <ArrowUpRight size={16} className="transition-transform group-hover:rotate-45" />
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-3 rounded-full border border-background/40 px-7 py-4 text-sm uppercase tracking-[0.2em] text-background hover:border-background"
              >
                Explore portfolio
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 flex items-end justify-between text-xs uppercase tracking-[0.22em] text-background/70">
          <span>Kerala · India · Global</span>
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            Scroll ↓
          </motion.span>
        </div>
      </motion.div>
    </section>
  );
}

function Philosophy() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <section ref={ref} className="relative overflow-hidden border-t border-border bg-background py-32 md:py-48">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <Reveal>
          <div className="eyebrow text-muted-foreground">01 — Philosophy</div>
        </Reveal>
        <motion.div style={{ x }} className="mt-10">
          <h2 className="display text-[12vw] leading-[0.9] md:text-[9vw]">
            Spaces that exist<br />
            <em className="not-italic text-ember" style={{ color: "var(--ember)" }}>outside</em> of time.
          </h2>
        </motion.div>
        <div className="mt-20 grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <p className="text-xl leading-relaxed text-foreground/85">
              ORA — from the Latin Ōra, the edge of the sea. We design at the threshold where horizon meets shore, where dream becomes form, and where every line drawn becomes a quiet promise to the people who will live within it.
            </p>
          </Reveal>
          <div className="grid gap-10 md:col-span-6 md:col-start-7 md:grid-cols-2">
            {[
              { t: "Timeless Innovation", d: "Tomorrow's tools applied with restraint, so buildings remain relevant for generations." },
              { t: "Grounded Integrity", d: "Transparency from sketch to keys. The shoreline never abandons the sea." },
              { t: "Empowerment", d: "We translate architecture so every client can decide with confidence." },
              { t: "Human Precision", d: "Every material, every joint, calibrated to the body and the daily ritual." },
            ].map((v, i) => (
              <Reveal key={v.t} delay={i * 0.05}>
                <div className="border-t border-border pt-5">
                  <div className="display text-2xl">{v.t}</div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{v.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturedWork() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["8%", "-32%"]);

  return (
    <section ref={ref} className="relative overflow-hidden border-t border-border bg-foreground py-32 text-background">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="flex items-end justify-between gap-8">
          <div>
            <div className="eyebrow text-background/60">02 — Selected Work</div>
            <h2 className="display mt-6 text-5xl md:text-7xl">Featured projects.</h2>
          </div>
          <Link
            to="/portfolio"
            className="hidden items-center gap-2 border-b border-background/40 pb-1 text-xs uppercase tracking-[0.2em] hover:border-ember hover:text-ember md:inline-flex"
          >
            View all ↗
          </Link>
        </div>
      </div>

      <motion.div style={{ x }} className="mt-20 flex gap-8 px-12 will-change-transform">
        {projects.map((p) => (
          <Link
            key={p.slug}
            to="/portfolio"
            className="group relative block w-[78vw] shrink-0 md:w-[42vw] lg:w-[34vw]"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-background/10">
              <img
                src={p.image}
                alt={p.title}
                loading="lazy"
                width={1280}
                height={1600}
                className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-60" />
            </div>
            <div className="mt-5 flex items-end justify-between">
              <div>
                <div className="display text-2xl">{p.title}</div>
                <div className="mt-1 text-xs uppercase tracking-[0.18em] text-background/60">
                  {p.location} · {p.year}
                </div>
              </div>
              <div className="text-xs uppercase tracking-[0.18em] text-ember" style={{ color: "var(--ember)" }}>
                {p.category}
              </div>
            </div>
          </Link>
        ))}
      </motion.div>
    </section>
  );
}

function Breathable() {
  const items = [
    { icon: Wind, t: "Natural ventilation", d: "Cross-airflow strategies that move air without a switch." },
    { icon: Sun, t: "Daylight design", d: "Apertures calibrated to the arc of the sun, not the calendar." },
    { icon: Layers, t: "Open planning", d: "Rooms that exhale into one another, never confined by walls." },
    { icon: Trees, t: "Sustainable living", d: "Local material, low embodied carbon, generational lifespan." },
  ];
  return (
    <section className="relative border-t border-border bg-background py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <Reveal>
          <div className="eyebrow text-muted-foreground">03 — Breathable Architecture</div>
        </Reveal>
        <div className="mt-8 grid gap-12 md:grid-cols-12">
          <Reveal delay={0.1} className="md:col-span-7">
            <h2 className="display text-5xl md:text-7xl">
              Architecture that <em className="not-italic text-ember" style={{ color: "var(--ember)" }}>breathes</em>.
            </h2>
          </Reveal>
          <Reveal delay={0.2} className="md:col-span-5">
            <p className="text-lg leading-relaxed text-muted-foreground">
              Expansive openings invite natural light and continuous airflow. Our homes do not resist climate — they converse with it.
            </p>
          </Reveal>
        </div>
        <div className="mt-20 grid gap-10 md:grid-cols-4">
          {items.map((it, i) => (
            <Reveal key={it.t} delay={i * 0.08}>
              <div className="group relative border-t border-border pt-6 transition-colors hover:border-ember">
                <it.icon size={22} className="text-foreground" />
                <div className="display mt-6 text-2xl">{it.t}</div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{it.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    "Architectural Consultancy",
    "Interior Design",
    "Design & Build",
    "Luxury Villa Design",
    "Residential Architecture",
    "Construction Management",
    "3D Visualization",
  ];
  return (
    <section className="relative border-t border-border bg-background py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <Reveal>
          <div className="eyebrow text-muted-foreground">04 — Services</div>
        </Reveal>
        <div className="mt-10 grid gap-12 md:grid-cols-12">
          <Reveal delay={0.1} className="md:col-span-6">
            <h2 className="display text-5xl md:text-7xl">A complete studio,<br />from sketch to keys.</h2>
          </Reveal>
          <Reveal delay={0.2} className="md:col-span-5 md:col-start-8">
            <img src={studio} alt="Architect studio" loading="lazy" width={1600} height={1200} className="aspect-[4/3] w-full object-cover" />
          </Reveal>
        </div>
        <ul className="mt-20 border-t border-border">
          {services.map((s, i) => (
            <Reveal key={s} delay={i * 0.04}>
              <li>
                <Link to="/services" className="group flex items-baseline justify-between border-b border-border py-7 transition-colors hover:bg-secondary">
                  <span className="display text-3xl md:text-5xl">
                    <span className="mr-6 text-sm align-top text-muted-foreground">0{i + 1}</span>
                    {s}
                  </span>
                  <ArrowUpRight className="opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Link>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Testimonials() {
  const items = [
    { q: "ORA didn't design us a home. They gave shape to a feeling we couldn't name.", a: "Priya & Arjun Menon", r: "Horizon House, Malappuram" },
    { q: "Every detail was deliberate. The light, the breeze — even the silence between rooms.", a: "Anand Krishnan", r: "Brass & Bone, Bengaluru" },
    { q: "They treat the site like a collaborator. The result feels inevitable.", a: "Aishwarya Nair", r: "Courtyard Aria" },
  ];
  return (
    <section className="relative border-t border-border bg-foreground py-32 text-background">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <Reveal>
          <div className="eyebrow text-background/60">05 — Clients</div>
        </Reveal>
        <div className="mt-12 grid gap-12 md:grid-cols-3">
          {items.map((t, i) => (
            <Reveal key={t.a} delay={i * 0.1}>
              <figure className="flex h-full flex-col justify-between border-t border-background/20 pt-6">
                <blockquote className="display text-2xl leading-snug md:text-3xl">
                  "{t.q}"
                </blockquote>
                <figcaption className="mt-10 text-xs uppercase tracking-[0.18em] text-background/60">
                  <div className="text-background">{t.a}</div>
                  <div className="mt-1">{t.r}</div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reach() {
  const places = [
    { p: "Kerala", n: "Studio · 40+ Projects" },
    { p: "Bengaluru", n: "Residential commissions" },
    { p: "India", n: "Pan-national projects" },
    { p: "Global", n: "Upcoming · 2026" },
  ];
  return (
    <section className="relative overflow-hidden border-t border-border bg-background py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <Reveal>
          <div className="eyebrow text-muted-foreground">06 — Global Reach</div>
        </Reveal>
        <Reveal delay={0.1} className="mt-6">
          <h2 className="display text-5xl md:text-7xl">From the Malabar coast<br />to the Arabian shore.</h2>
        </Reveal>
        <HorizonLine className="mt-16" />
        <div className="mt-12 grid gap-10 md:grid-cols-4">
          {places.map((pl, i) => (
            <Reveal key={pl.p} delay={i * 0.08}>
              <div>
                <div className="display text-5xl">{pl.p}</div>
                <div className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">{pl.n}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="relative bg-background pb-20 pt-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <Reveal>
          <p className="display text-balance text-6xl leading-[0.95] md:text-[10vw]">
            Let's create something <em className="not-italic text-ember" style={{ color: "var(--ember)" }}>timeless.</em>
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <Link
            to="/contact"
            className="mt-12 inline-flex items-center gap-3 rounded-full bg-foreground px-8 py-4 text-sm uppercase tracking-[0.22em] text-background transition-transform hover:-translate-y-0.5"
          >
            Begin the conversation
            <ArrowUpRight size={16} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
