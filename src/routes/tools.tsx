import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Layout } from "@/components/ora/Layout";
import { PageHero } from "@/components/ora/PageHero";
import { Reveal } from "@/components/ora/Reveal";
import {
  Calculator,
  Map as MapIcon,
  Sparkles,
  Wallet,
  Bot,
  ArrowUpRight,
  Sun,
  Wind,
  Ruler,
  Upload,
  CheckCircle2,
  Send,
  Camera,
  Cloud,
  ClipboardCheck,
  Globe2,
} from "lucide-react";

const TOOLS = [
  { id: "cost", icon: Calculator, t: "Construction Cost Calculator", d: "Quick ballpark for villa builds across Kerala and the Gulf." },
  { id: "plot", icon: MapIcon, t: "Plot Analysis Tool", d: "Sun path, wind direction, setbacks — a one-page site read." },
  { id: "style", icon: Sparkles, t: "Design Style Finder", d: "A 6-question quiz to surface your true aesthetic." },
  { id: "budget", icon: Wallet, t: "Budget Planning Tool", d: "Phase your spend from land to handover with clarity." },
  { id: "ai", icon: Bot, t: "AI Architecture Assistant", d: "Ask anything — materials, climate, permits, process." },
  { id: "remote", icon: Globe2, t: "Remote Build Portal", d: "Track your site's progress from anywhere in the world." },
];

export const Route = createFileRoute("/tools")({
  head: () => ({
    meta: [
      { title: "Tools — ORA Architecture" },
      { name: "description", content: "Interactive tools for prospective clients — cost, site, style, budget and an AI architecture assistant." },
      { property: "og:title", content: "Tools — ORA Architecture" },
      { property: "og:description", content: "Calculators, quizzes and an AI assistant for your project." },
    ],
  }),
  component: Tools,
});

function Tools() {
  return (
    <Layout>
      <PageHero eyebrow="Tools Hub" title="Begin before you begin." intro="A small set of interactive tools to clarify your project before our first conversation." />

      <section className="mx-auto max-w-[1600px] px-6 pb-24 md:px-12">
        <div className="grid gap-px bg-border md:grid-cols-3">
          {TOOLS.map((t, i) => (
            <Reveal key={t.id} delay={(i % 3) * 0.05}>
              <a href={`#${t.id}`} className="group flex h-full flex-col justify-between bg-background p-8 transition-colors hover:bg-secondary md:p-10">
                <div>
                  <t.icon size={22} />
                  <div className="display mt-6 text-2xl md:text-3xl">{t.t}</div>
                  <p className="mt-3 text-sm text-muted-foreground">{t.d}</p>
                </div>
                <div className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em]">
                  Open <ArrowUpRight size={14} className="transition-transform group-hover:rotate-45" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      <CostCalculator />
      <PlotAnalysis />
      <StyleFinder />
      <BudgetPlanner />
      <AIAssistant />
      <RemoteBuildPortal />
    </Layout>
  );
}

/* ---------- 1. Construction Cost Calculator ---------- */
function CostCalculator() {
  const [area, setArea] = useState(3200);
  const [grade, setGrade] = useState<"Standard" | "Premium" | "Luxury">("Premium");
  const rate = grade === "Standard" ? 2600 : grade === "Premium" ? 3800 : 5500;
  const total = (area * rate).toLocaleString("en-IN");

  return (
    <section id="cost" className="border-t border-border bg-foreground py-24 text-background md:py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <Reveal><div className="eyebrow text-background/60">Construction Cost Calculator</div></Reveal>
        <Reveal delay={0.1}><h2 className="display mt-6 text-5xl md:text-7xl">A first estimate.</h2></Reveal>

        <div className="mt-16 grid gap-12 md:grid-cols-2">
          <div className="space-y-10">
            <div>
              <label htmlFor="cost-area" className="eyebrow text-background/60">Built-up area · {area} sq.ft</label>
              <input id="cost-area" aria-label="Built-up area in square feet" type="range" min={1200} max={12000} step={100} value={area} onChange={(e) => setArea(+e.target.value)} className="mt-3 w-full accent-ember" />
            </div>
            <div>
              <div className="eyebrow text-background/60 mb-3">Finish grade</div>
              <div className="flex gap-2">
                {(["Standard", "Premium", "Luxury"] as const).map((g) => (
                  <button key={g} onClick={() => setGrade(g)} className={`rounded-full border px-5 py-2 text-xs uppercase tracking-[0.18em] ${grade === g ? "border-ember bg-ember text-foreground" : "border-background/50 text-background"}`} style={grade === g ? { backgroundColor: "var(--ember)", borderColor: "var(--ember)", color: "var(--ink)" } : {}}>
                    {g}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-end border-t border-background/20 pt-8">
            <div className="eyebrow text-background/60">Indicative range</div>
            <div className="display mt-3 text-6xl md:text-8xl text-ember" style={{ color: "var(--ember)" }}>
              ₹{total}
            </div>
            <p className="mt-6 max-w-md text-sm text-background/70">
              A directional figure for turnkey construction in Kerala. Site, structure and bespoke finishes will refine this number during our briefing.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 2. Plot Analysis Tool ---------- */
function PlotAnalysis() {
  const [orientation, setOrientation] = useState<"SW" | "NE" | "N" | "E">("SW");
  const [plotArea, setPlotArea] = useState(5000);
  const [zone, setZone] = useState<"Residential A1" | "Residential A2" | "Mixed Use">("Residential A1");
  const [fileName, setFileName] = useState<string | null>(null);
  const [mapPin, setMapPin] = useState("");

  const setback = zone === "Residential A1" ? { front: 3, sides: 1.2, rear: 1.5 }
    : zone === "Residential A2" ? { front: 2, sides: 1, rear: 1.2 }
    : { front: 4.5, sides: 1.5, rear: 2 };

  const buildableFactor = useMemo(() => {
    // crude: assume 30m x 30m-ish plot, just illustrative %
    const lossPct = (setback.front + setback.rear + setback.sides * 2) * 2.2;
    return Math.max(40, Math.min(78, 88 - lossPct));
  }, [setback]);

  const buildable = Math.round((plotArea * buildableFactor) / 100);

  const orientationNote: Record<typeof orientation, string> = {
    SW: "Living spaces facing North-East capture soft morning light and prevailing monsoon breezes — typically 15–20% lower cooling load.",
    NE: "Already favourable. Pull verandas and openings to the South-West for cross-ventilation; shade the West with deep eaves.",
    N: "Bedrooms and studies thrive here. Use the South for service blocks, with screened openings to manage heat gain.",
    E: "Excellent morning solar gain. Reserve the East for kitchens and breakfast areas; place utilities to the West.",
  };

  return (
    <section id="plot" className="border-t border-border bg-background py-24 md:py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <Reveal><div className="eyebrow text-muted-foreground">Plot Analysis Tool</div></Reveal>
        <Reveal delay={0.1}><h2 className="display mt-6 text-5xl md:text-7xl">Read the land first.</h2></Reveal>
        <Reveal delay={0.15}><p className="mt-6 max-w-2xl text-muted-foreground">Understand how your site's orientation, microclimate, and KMBR/KPBR setbacks shape the home you can build — before the first sketch.</p></Reveal>

        <div className="mt-16 grid gap-px bg-border md:grid-cols-2">
          {/* Upload / map */}
          <div className="bg-background p-8 md:p-10">
            <div className="eyebrow text-muted-foreground">Step 1 · Share your plot</div>
            <h3 className="display mt-4 text-2xl md:text-3xl">Survey map or map pin</h3>

            <label className="mt-6 flex cursor-pointer items-center justify-between gap-4 border border-border bg-secondary/40 p-5 transition-colors hover:bg-secondary">
              <div className="flex items-center gap-3">
                <Upload size={18} />
                <div>
                  <div className="text-sm">{fileName ?? "Upload survey map (PDF / JPG / PNG)"}</div>
                  <div className="text-xs text-muted-foreground">Max 10 MB · we keep it confidential</div>
                </div>
              </div>
              <input type="file" accept=".pdf,image/*" className="hidden" onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)} />
            </label>

            <div className="mt-4">
              <label htmlFor="plot-map-pin" className="eyebrow text-muted-foreground">Or drop a Google Maps link / pin</label>
              <input id="plot-map-pin" aria-label="Google Maps link or pin for your plot" type="text" value={mapPin} onChange={(e) => setMapPin(e.target.value)} placeholder="https://maps.google.com/?q=10.123,76.456" className="mt-2 w-full border border-border bg-transparent px-4 py-3 text-sm outline-none focus:border-foreground" />
            </div>
          </div>

          {/* Sun & wind */}
          <div className="bg-background p-8 md:p-10">
            <div className="eyebrow text-muted-foreground">Step 2 · Sun & wind</div>
            <h3 className="display mt-4 text-2xl md:text-3xl flex items-center gap-3"><Sun size={22} /> <Wind size={22} /> Orientation</h3>

            <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {(["SW", "NE", "N", "E"] as const).map((o) => (
                <button key={o} onClick={() => setOrientation(o)} className={`border px-4 py-3 text-xs uppercase tracking-[0.18em] transition-colors ${orientation === o ? "border-foreground bg-foreground text-background" : "border-border hover:bg-secondary"}`}>
                  {o} facing
                </button>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-center">
              <Compass orientation={orientation} />
            </div>

            <p className="mt-6 text-sm text-muted-foreground">{orientationNote[orientation]}</p>
          </div>

          {/* Setbacks */}
          <div className="bg-background p-8 md:p-10 md:col-span-2">
            <div className="eyebrow text-muted-foreground">Step 3 · Setback & regulation check</div>
            <h3 className="display mt-4 text-2xl md:text-3xl flex items-center gap-3"><Ruler size={22} /> KMBR / KPBR buildable area</h3>

            <div className="mt-8 grid gap-8 md:grid-cols-3">
              <div>
                <label htmlFor="plot-area" className="eyebrow text-muted-foreground">Plot area · {plotArea} sq.ft</label>
                <input id="plot-area" aria-label="Plot area in square feet" type="range" min={1500} max={20000} step={100} value={plotArea} onChange={(e) => setPlotArea(+e.target.value)} className="mt-3 w-full" />
              </div>
              <div>
                <div className="eyebrow text-muted-foreground mb-3">Zone</div>
                <div className="flex flex-wrap gap-2">
                  {(["Residential A1", "Residential A2", "Mixed Use"] as const).map((z) => (
                    <button key={z} onClick={() => setZone(z)} className={`border px-4 py-2 text-xs uppercase tracking-[0.16em] ${zone === z ? "border-foreground bg-foreground text-background" : "border-border hover:bg-secondary"}`}>{z}</button>
                  ))}
                </div>
              </div>
              <div>
                <div className="eyebrow text-muted-foreground">Required setbacks</div>
                <ul className="mt-3 space-y-1 text-sm">
                  <li>Front · <span className="text-muted-foreground">{setback.front} m</span></li>
                  <li>Sides · <span className="text-muted-foreground">{setback.sides} m</span></li>
                  <li>Rear · <span className="text-muted-foreground">{setback.rear} m</span></li>
                </ul>
              </div>
            </div>

            <div className="mt-10 grid items-end gap-8 border-t border-border pt-8 md:grid-cols-2">
              <div>
                <div className="eyebrow text-muted-foreground">Approx. buildable footprint</div>
                <div className="display mt-3 text-5xl md:text-7xl" style={{ color: "var(--ember)" }}>{buildable.toLocaleString("en-IN")} sq.ft</div>
                <p className="mt-3 text-xs text-muted-foreground">Indicative — actual coverage depends on FAR, road width, panchayat/municipal rules and abutting features.</p>
              </div>
              <a href="#cta-plot" className="group inline-flex items-center justify-between border border-foreground bg-foreground px-6 py-5 text-background transition-colors hover:bg-background hover:text-foreground">
                <span className="eyebrow">Request a free site review</span>
                <ArrowUpRight size={18} className="transition-transform group-hover:rotate-45" />
              </a>
            </div>

            <div id="cta-plot" className="mt-10 border-l-2 pl-6" style={{ borderColor: "var(--ember)" }}>
              <p className="text-sm text-muted-foreground">Want a professional site analysis? Upload your plot details, and our team will review your site's microclimate layout — for free.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Compass({ orientation }: { orientation: "SW" | "NE" | "N" | "E" }) {
  const angle = orientation === "SW" ? 225 : orientation === "NE" ? 45 : orientation === "N" ? 0 : 90;
  return (
    <div className="relative h-44 w-44">
      <div className="absolute inset-0 rounded-full border border-border" />
      <div className="absolute inset-4 rounded-full border border-border/60" />
      {["N", "E", "S", "W"].map((d, i) => (
        <div key={d} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px] tracking-[0.2em] text-muted-foreground"
          style={{ transform: `rotate(${i * 90}deg) translateY(-78px) rotate(-${i * 90}deg)` }}>
          {d}
        </div>
      ))}
      <div className="absolute left-1/2 top-1/2 h-20 w-[2px] origin-bottom -translate-x-1/2 -translate-y-full transition-transform duration-500"
        style={{ backgroundColor: "var(--ember)", transform: `translate(-50%, -100%) rotate(${angle}deg)`, transformOrigin: "bottom center" }} />
      <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground" />
    </div>
  );
}

/* ---------- 3. Design Style Finder ---------- */
type StyleKey = "warm-min" | "modern-tropical" | "editorial-mono" | "earthen-craft";

const QUIZ: { q: string; options: { label: string; img: string; style: StyleKey }[] }[] = [
  {
    q: "Which living room makes you feel most at home?",
    options: [
      { label: "Airy beige with oak floors", img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=70", style: "warm-min" },
      { label: "Open plan with timber screens & greenery", img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=70", style: "modern-tropical" },
      { label: "High-contrast black, stone and linen", img: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=70", style: "editorial-mono" },
      { label: "Lime-washed walls with handmade pottery", img: "https://images.unsplash.com/photo-1567016376408-0226e4d0c1ea?w=800&q=70", style: "earthen-craft" },
    ],
  },
  {
    q: "Pick a material palette you'd live with for 20 years.",
    options: [
      { label: "Light oak, travertine, off-white", img: "https://images.unsplash.com/photo-1615873968403-89e068629265?w=800&q=70", style: "warm-min" },
      { label: "Teak, terracotta, woven rattan", img: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=800&q=70", style: "modern-tropical" },
      { label: "Charcoal limestone, brushed brass, ink", img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=70", style: "editorial-mono" },
      { label: "Mud plaster, jaggery oak, hand block textiles", img: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&q=70", style: "earthen-craft" },
    ],
  },
  {
    q: "Which kitchen do you want to cook in?",
    options: [
      { label: "Soft beige cabinets, no handles, quiet", img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=70", style: "warm-min" },
      { label: "Tropical island opening to a courtyard", img: "https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=800&q=70", style: "modern-tropical" },
      { label: "Galley in stone with dramatic pendants", img: "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?w=800&q=70", style: "editorial-mono" },
      { label: "Open shelves, brass taps, terracotta tiles", img: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=800&q=70", style: "earthen-craft" },
    ],
  },
  {
    q: "Your ideal evening light feels like…",
    options: [
      { label: "Warm wash on a textured wall", img: "https://images.unsplash.com/photo-1567016432779-094069958ea5?w=800&q=70", style: "warm-min" },
      { label: "Soft lanterns under a sloping roof", img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=70", style: "modern-tropical" },
      { label: "Sharp pools of light, deep shadow", img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=70", style: "editorial-mono" },
      { label: "Diya glow on lime-washed nooks", img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=70", style: "earthen-craft" },
    ],
  },
  {
    q: "A bedroom should feel…",
    options: [
      { label: "Quiet, soft, almost monastic", img: "https://images.unsplash.com/photo-1505693314120-0d443867891c?w=800&q=70", style: "warm-min" },
      { label: "Open to a breeze and a garden", img: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=70", style: "modern-tropical" },
      { label: "Cocooned, low-lit, intentional", img: "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?w=800&q=70", style: "editorial-mono" },
      { label: "Hand-made, warm, tactile", img: "https://images.unsplash.com/photo-1505692794403-34cfd2209ddf?w=800&q=70", style: "earthen-craft" },
    ],
  },
  {
    q: "The view from your living room should be…",
    options: [
      { label: "A still courtyard with one tree", img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=70", style: "warm-min" },
      { label: "Coconut palms and a pool edge", img: "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?w=800&q=70", style: "modern-tropical" },
      { label: "A framed slice of skyline", img: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=70", style: "editorial-mono" },
      { label: "A verandah with rain on the tiles", img: "https://images.unsplash.com/photo-1568732487127-c7ef5274bda6?w=800&q=70", style: "earthen-craft" },
    ],
  },
];

const STYLE_META: Record<StyleKey, { name: string; tagline: string; projects: string[] }> = {
  "warm-min": { name: "Warm Minimalist", tagline: "Quiet rooms. Soft light. Honest materials.", projects: ["Villa for Shebil", "Residence for Fasil", "Residence for Fazal — Living"] },
  "modern-tropical": { name: "Modern Tropical", tagline: "Cross-ventilated, verandah-led, climate-aware living.", projects: ["Villa for Shebil", "Residence for Fasil", "Residence for Fazal — Living"] },
  "editorial-mono": { name: "Editorial Monochrome", tagline: "High contrast, sculptural, gallery-like calm.", projects: ["Residence for Fasil", "Residence for Fazal — Living", "Villa for Shebil"] },
  "earthen-craft": { name: "Earthen Craft", tagline: "Lime, terracotta and handcraft — rooted in Kerala.", projects: ["Residence for Fazal — Living", "Villa for Shebil", "Residence for Fasil"] },
};

function StyleFinder() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<StyleKey[]>([]);

  const result = useMemo<StyleKey | null>(() => {
    if (answers.length < QUIZ.length) return null;
    const counts = answers.reduce<Record<string, number>>((acc, k) => ({ ...acc, [k]: (acc[k] ?? 0) + 1 }), {});
    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0] as StyleKey;
  }, [answers]);

  const pick = (style: StyleKey) => {
    const next = [...answers, style];
    setAnswers(next);
    if (next.length < QUIZ.length) setStep(step + 1);
  };

  const reset = () => { setAnswers([]); setStep(0); };

  return (
    <section id="style" className="border-t border-border bg-secondary/30 py-24 md:py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <Reveal><div className="eyebrow text-muted-foreground">Design Style Finder</div></Reveal>
        <Reveal delay={0.1}><h2 className="display mt-6 text-5xl md:text-7xl">Find your aesthetic.</h2></Reveal>
        <Reveal delay={0.15}><p className="mt-6 max-w-2xl text-muted-foreground">Six images. No jargon. We'll name the style you naturally gravitate toward — and show you projects we've built in it.</p></Reveal>

        {!result ? (
          <div className="mt-14">
            <div className="flex items-center justify-between">
              <div className="eyebrow text-muted-foreground">Question {step + 1} / {QUIZ.length}</div>
              <div className="h-px flex-1 mx-6 bg-border">
                <div className="h-px transition-all" style={{ width: `${((step) / QUIZ.length) * 100}%`, backgroundColor: "var(--ember)" }} />
              </div>
              <button onClick={reset} className="eyebrow text-muted-foreground hover:text-foreground">Reset</button>
            </div>

            <h3 className="display mt-8 text-3xl md:text-5xl">{QUIZ[step].q}</h3>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {QUIZ[step].options.map((o) => (
                <button key={o.label} onClick={() => pick(o.style)} className="group relative overflow-hidden bg-background text-left">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img src={o.img} alt={o.label} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                  </div>
                  <div className="flex items-center justify-between p-4">
                    <span className="text-sm">{o.label}</span>
                    <ArrowUpRight size={16} className="transition-transform group-hover:rotate-45" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-14 grid gap-12 md:grid-cols-2">
            <div>
              <div className="eyebrow text-muted-foreground">Your style</div>
              <h3 className="display mt-4 text-5xl md:text-7xl" style={{ color: "var(--ember)" }}>{STYLE_META[result].name}</h3>
              <p className="mt-6 max-w-md text-muted-foreground">{STYLE_META[result].tagline}</p>
              <div className="mt-10 flex gap-3">
                <button onClick={reset} className="border border-border px-5 py-3 text-xs uppercase tracking-[0.2em] hover:bg-secondary">Retake</button>
                <a href="/contact" className="bg-foreground px-5 py-3 text-xs uppercase tracking-[0.2em] text-background">Book a consult</a>
              </div>
            </div>
            <div>
              <div className="eyebrow text-muted-foreground">From our portfolio, in your style</div>
              <ul className="mt-4 divide-y divide-border border-y border-border">
                {STYLE_META[result].projects.map((p) => (
                  <li key={p}>
                    <a href="/portfolio" className="flex items-center justify-between py-5 transition-colors hover:bg-background">
                      <span className="text-base">{p}</span>
                      <ArrowUpRight size={16} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------- 4. Budget Planning Tool ---------- */
function BudgetPlanner() {
  const [total, setTotal] = useState(12000000); // 1.2 Cr
  const phases = [
    { id: "p1", name: "Phase 1 · Design & Approvals", pct: 12, blurb: "Permits, architectural detail drawings, 3D visualizations, structural & MEP consulting." },
    { id: "p2", name: "Phase 2 · Structural & Civil", pct: 48, blurb: "Foundation, RCC frame, masonry, waterproofing, basic plumbing & electrical rough-in." },
    { id: "p3", name: "Phase 3 · Interior Fit-out & Services", pct: 40, blurb: "MEP finishes, joinery, lighting, flooring, paint, sanitaryware, custom cabinetry." },
  ];

  const hidden = [
    "Government permit & sanction fees (panchayat / municipality)",
    "Soil testing & detailed survey",
    "Utility connections — KSEB, KWA, drainage",
    "Boundary wall, gate & compound",
    "Landscape & hardscape design",
    "Furniture, drapery, art and accessories",
    "GST on materials & contractor margins",
    "Contingency fund — keep aside ~10%",
  ];

  return (
    <section id="budget" className="border-t border-border bg-background py-24 md:py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <Reveal><div className="eyebrow text-muted-foreground">Budget Planning Tool</div></Reveal>
        <Reveal delay={0.1}><h2 className="display mt-6 text-5xl md:text-7xl">Where the money moves.</h2></Reveal>
        <Reveal delay={0.15}><p className="mt-6 max-w-2xl text-muted-foreground">Building a home is a cash-flow exercise, not a single cheque. This is how a typical ORA project phases its spend.</p></Reveal>

        <div className="mt-12">
          <label htmlFor="budget-total" className="eyebrow text-muted-foreground">Project budget · ₹{(total / 100000).toFixed(1)} L</label>
          <input id="budget-total" aria-label="Project budget in rupees" type="range" min={3000000} max={80000000} step={500000} value={total} onChange={(e) => setTotal(+e.target.value)} className="mt-3 w-full" />
        </div>

        {/* Timeline */}
        <div className="mt-14 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3">
          {phases.map((p, i) => (
            <div key={p.id} className="relative bg-background p-8 md:p-10">
              <div className="absolute left-0 top-0 h-1" style={{ width: `${p.pct}%`, backgroundColor: "var(--ember)" }} />
              <div className="eyebrow text-muted-foreground">Step {i + 1}</div>
              <h3 className="display mt-4 text-xl md:text-2xl">{p.name}</h3>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="display text-3xl md:text-5xl" style={{ color: "var(--ember)" }}>{p.pct}%</span>
                <span className="text-sm text-muted-foreground">· ₹{((total * p.pct) / 100 / 100000).toFixed(1)} L</span>
              </div>
              <p className="mt-5 text-sm text-muted-foreground">{p.blurb}</p>
            </div>
          ))}
        </div>

        {/* Hidden costs */}
        <div className="mt-16 grid gap-12 md:grid-cols-2">
          <div>
            <div className="eyebrow text-muted-foreground">The hidden-cost checklist</div>
            <h3 className="display mt-4 text-3xl md:text-5xl">Things first-time builders forget.</h3>
            <p className="mt-5 max-w-md text-muted-foreground">Tick these off as you plan. We always reserve a 10% contingency on top of construction — it is the difference between a calm site and a stressful one.</p>
          </div>
          <ul className="space-y-3">
            {hidden.map((h) => (
              <li key={h} className="flex items-start gap-3 border-b border-border pb-3 text-sm">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0" style={{ color: "var(--ember)" }} />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- 5. AI Architecture Assistant ---------- */
type Msg = { role: "user" | "ora"; text: string };

const PRESETS = [
  "What permits do I need to build a villa in Kerala?",
  "How does a Gulf NRI manage a home build remotely?",
  "What is the best material for high-humidity coastal climates?",
  "How long does an ORA villa project typically take?",
];

const KNOWLEDGE: { match: RegExp; reply: string }[] = [
  { match: /permit|approval|sanction|kmbr|kpbr/i, reply: "For a villa in Kerala you typically need: panchayat/municipal building permit, ownership & tax receipts, location sketch, soil/plot survey, KSEB & KWA NOCs, and — depending on size — a structural stability certificate. ORA handles the full drawing set and liaison with the local body as part of Phase 1." },
  { match: /nri|gulf|remote|abroad|overseas/i, reply: "Roughly 60% of our clients build from the Gulf. Our remote build flow includes weekly drone & photo updates, a shared cloud drive for drawings, video walkthroughs at each milestone, and material sign-offs via our Remote Build Portal — no surprises when you land." },
  { match: /humid|coast|coastal|monsoon|rain|salt/i, reply: "For coastal Kerala we favour: marine-grade plywood or solid teak for joinery, anodised/PVDF-coated aluminium over mild steel, lime plaster or breathable mineral paints, terracotta or vitrified tiles over engineered wood, and deep overhangs (900–1200 mm) to shield walls from driving rain." },
  { match: /timeline|how long|duration|months|years/i, reply: "An ORA villa typically runs 14–20 months end-to-end: ~2–3 months of design & approvals, ~9–12 months of structural & civil, and ~3–5 months of interior fit-out. Phasing depends on plot, complexity and site conditions." },
  { match: /cost|budget|price|rate|psf|sq ?ft/i, reply: "Indicative turnkey rates in Kerala: ₹2,600/sq.ft (Standard), ₹3,800/sq.ft (Premium), ₹5,500/sq.ft (Luxury). Try the Construction Cost Calculator above for a quick range, then we'll refine it during the briefing." },
];

function AIAssistant() {
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "ora", text: "Hi — I'm the ORA assistant. Ask about permits, climate, materials, timelines or how we work with overseas clients." },
  ]);

  const send = (text: string) => {
    const q = text.trim();
    if (!q) return;
    const hit = KNOWLEDGE.find((k) => k.match.test(q));
    const reply = hit?.reply ?? "Great question — a member of the ORA team will follow up with a tailored answer. In the meantime, the Tools above (cost, plot, budget) cover most of what we'd say first.";
    setMsgs((m) => [...m, { role: "user", text: q }, { role: "ora", text: reply }]);
    setInput("");
  };

  return (
    <section id="ai" className="border-t border-border bg-foreground py-24 text-background md:py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <Reveal><div className="eyebrow text-background/60">AI Architecture Assistant</div></Reveal>
        <Reveal delay={0.1}><h2 className="display mt-6 text-5xl md:text-7xl">Ask anything.</h2></Reveal>
        <Reveal delay={0.15}><p className="mt-6 max-w-2xl text-background/70">Trained on ORA's own process, regional rules, and climate know-how. Available 24/7 — for the questions before the questions.</p></Reveal>

        <div className="mt-14 grid gap-px bg-background/15 md:grid-cols-[1fr_2fr]">
          <div className="bg-foreground p-8 md:p-10">
            <div className="eyebrow text-background/60">Try a prompt</div>
            <div className="mt-5 flex flex-col gap-2">
              {PRESETS.map((p) => (
                <button key={p} onClick={() => send(p)} className="border border-background/20 px-4 py-3 text-left text-sm transition-colors hover:border-background/60">
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-foreground p-8 md:p-10">
            <div className="flex h-[420px] flex-col">
              <div className="flex-1 space-y-4 overflow-y-auto pr-2">
                {msgs.map((m, i) => (
                  <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-[80%] px-4 py-3 text-sm ${m.role === "user" ? "bg-background text-foreground" : "border border-background/30 text-background"}`}>
                      {m.text}
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="mt-6 flex items-center gap-3 border-t border-background/20 pt-4">
                <label htmlFor="ai-assistant-input" className="sr-only">Ask the ORA AI assistant</label>
                <input id="ai-assistant-input" aria-label="Ask the ORA AI assistant a question" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type your question…" className="flex-1 bg-transparent text-sm outline-none placeholder:text-background/70" />
                <button type="submit" className="inline-flex items-center gap-2 border border-background/30 px-4 py-2 text-xs uppercase tracking-[0.2em] hover:bg-background hover:text-foreground">
                  Send <Send size={14} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 6. Remote Build Portal ---------- */
function RemoteBuildPortal() {
  const features = [
    { icon: Camera, t: "Weekly photo & drone updates", d: "Curated site photography every Friday, plus a monthly aerial pass for context." },
    { icon: Cloud, t: "Cloud drawing & model access", d: "Latest drawing set and Revit/SketchUp model in one shared, versioned workspace." },
    { icon: ClipboardCheck, t: "Transparent material sign-offs", d: "Approve tiles, fittings and finishes asynchronously — with images, samples and budget impact." },
    { icon: Bot, t: "Milestone video walkthroughs", d: "Narrated walkthroughs at each phase change so you experience the build, not just read about it." },
  ];

  return (
    <section id="remote" className="border-t border-border bg-background py-24 md:py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <Reveal><div className="eyebrow text-muted-foreground">Remote Build Portal</div></Reveal>
        <Reveal delay={0.1}><h2 className="display mt-6 text-5xl md:text-7xl">Build from anywhere.</h2></Reveal>
        <Reveal delay={0.15}><p className="mt-6 max-w-2xl text-muted-foreground">For Gulf NRIs and clients building from abroad — a single window into your project, updated continuously, so you never feel left out of the loop.</p></Reveal>

        <div className="mt-14 grid gap-px bg-border md:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.t} className="bg-background p-8">
              <f.icon size={22} />
              <div className="display mt-5 text-xl">{f.t}</div>
              <p className="mt-3 text-sm text-muted-foreground">{f.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid items-stretch gap-px bg-border md:grid-cols-3">
          <div className="bg-background p-8 md:p-10 md:col-span-2">
            <div className="eyebrow text-muted-foreground">A glimpse inside</div>
            <h3 className="display mt-4 text-3xl md:text-5xl">This week on site</h3>

            <div className="mt-8 space-y-5">
              {[
                { day: "Mon", title: "Slab shuttering — Level 2", status: "Completed" },
                { day: "Wed", title: "Site visit · structural consultant", status: "Reviewed" },
                { day: "Thu", title: "Italian marble samples shared", status: "Awaiting your sign-off" },
                { day: "Fri", title: "Weekly photo set + drone pass", status: "Uploaded" },
              ].map((u) => (
                <div key={u.title} className="grid grid-cols-[60px_1fr_auto] items-center gap-4 border-b border-border pb-4">
                  <div className="eyebrow text-muted-foreground">{u.day}</div>
                  <div className="text-sm">{u.title}</div>
                  <div className="text-xs uppercase tracking-[0.18em]" style={{ color: u.status.includes("Awaiting") ? "var(--ember)" : undefined }}>{u.status}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between bg-foreground p-8 text-background md:p-10">
            <div>
              <Globe2 size={28} />
              <div className="display mt-6 text-3xl">Request portal access</div>
              <p className="mt-4 text-sm text-background/70">Existing ORA clients get a private link. Prospective clients can preview the demo on a discovery call.</p>
            </div>
            <a href="/client-login" className="group mt-10 inline-flex items-center justify-between border border-background/30 px-5 py-4 text-xs uppercase tracking-[0.2em] transition-colors hover:bg-background hover:text-foreground">
              Open client portal <ArrowUpRight size={16} className="transition-transform group-hover:rotate-45" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
