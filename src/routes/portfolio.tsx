import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Layout } from "@/components/ora/Layout";
import { PageHero } from "@/components/ora/PageHero";
import { Reveal } from "@/components/ora/Reveal";
import { projects } from "@/lib/projects";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";

const CATS = ["All", "Residential", "Villas", "Budget Home", "Interiors", "Social Structures", "Commercial", "Resorts", "Educational", "Upcoming"] as const;

function WatermarkOverlay({ dense = false }: { dense?: boolean }) {
  const text = "www.oraarchitecture.in";
  const tileW = dense ? 560 : 440;
  const tileH = dense ? 240 : 280;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${tileW}' height='${tileH}' viewBox='0 0 ${tileW} ${tileH}'><text x='50%' y='50%' fill='white' fill-opacity='0.18' font-family='Helvetica, Arial, sans-serif' font-size='14' letter-spacing='2' text-anchor='middle' dominant-baseline='middle' transform='rotate(-30 ${tileW / 2} ${tileH / 2})'>${text}</text></svg>`;
  const url = `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`;
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0"
      style={{ backgroundImage: url, backgroundRepeat: "repeat", mixBlendMode: "overlay" }}
    />
  );
}

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — ORA Architecture" },
      { name: "description", content: "Selected residential, villa, interior and upcoming work by ORA Architecture." },
      { property: "og:title", content: "Portfolio — ORA Architecture" },
      { property: "og:description", content: "A growing archive of timeless homes." },
      { property: "og:url", content: "https://oraarchitecture.in/portfolio" },
    ],
    links: [{ rel: "canonical", href: "https://oraarchitecture.in/portfolio" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "ORA Architecture Portfolio",
          description: "Selected residential, villa, interior and upcoming work by ORA Architecture.",
          url: "https://oraarchitecture.in/portfolio",
          isPartOf: { "@type": "WebSite", name: "ORA Architecture", url: "https://oraarchitecture.in" },
          about: ["Residential architecture", "Luxury villas", "Interior design", "Kerala architecture"],
          mainEntity: {
            "@type": "ItemList",
            itemListElement: projects.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: {
                "@type": "CreativeWork",
                name: p.title,
                ...(p.category ? { genre: p.category } : {}),
              },
            })),
          },
        }),
      },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);
  const list = cat === "All" ? projects : projects.filter((p) => p.category === cat);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [lightbox]);

  return (
    <Layout>
      <PageHero
        eyebrow="Portfolio"
        title="Selected work, 2023 — 2026."
        intro="A growing archive of villas, residences and interiors across Kerala, India and beyond."
      />

      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="flex flex-wrap items-center gap-2 border-y border-border py-6">
          {CATS.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full border px-5 py-2 text-xs uppercase tracking-[0.18em] transition-colors ${
                cat === c ? "border-foreground bg-foreground text-background" : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <h2 className="sr-only">Project gallery</h2>
        <div className="grid grid-cols-1 gap-x-8 gap-y-20 py-20 md:grid-cols-2">
          {list.map((p, i) => (
            <motion.button
              key={p.slug + p.title}
              type="button"
              onClick={() => setLightbox({ src: p.image, alt: p.title })}
              layout
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: (i % 4) * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className={`group block w-full text-left ${i % 3 === 1 ? "md:mt-24" : ""}`}
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-muted cursor-zoom-in">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  width={1280}
                  height={1600}
                  onContextMenu={(e) => e.preventDefault()}
                  draggable={false}
                  className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-[1.04] select-none"
                />
                <WatermarkOverlay />
              </div>
              <div className="mt-5 flex items-end justify-between">
                <div>
                  <div className="display text-3xl">{p.title}</div>
                  <div className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    {p.location} · {p.year}
                  </div>
                </div>
                <span className="text-xs uppercase tracking-[0.18em] text-ember" style={{ color: "var(--ember)" }}>{p.category}</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 cursor-zoom-out"
            onClick={() => setLightbox(null)}
          >
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); setLightbox(null); }}
              aria-label="Close"
              className="absolute right-5 top-5 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative" onClick={(e) => e.stopPropagation()}>
              <motion.img
                key={lightbox.src}
                initial={{ scale: 0.96, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.96, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                src={lightbox.src}
                alt={lightbox.alt}
                onContextMenu={(e) => e.preventDefault()}
                draggable={false}
                className="max-h-[95vh] max-w-[95vw] object-contain select-none"
              />
              <WatermarkOverlay dense />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
