import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Layout } from "@/components/ora/Layout";
import { WhatsAppFloat } from "@/components/ora/WhatsAppFloat";
import { Camera, FileText, CalendarDays, LogOut, ExternalLink, MapPin, Image as ImageIcon, Ruler, Download, X } from "lucide-react";
import sample3d from "@/assets/sample-project/sample-3d.jpg.asset.json";
import planPdf from "@/assets/sample-project/plan.pdf.asset.json";
import boqPdf from "@/assets/sample-project/boq.pdf.asset.json";
import { toast } from "sonner";

function absUrl(u: string) {
  if (typeof window === "undefined") return u;
  try { return new URL(u, window.location.origin).toString(); } catch { return u; }
}

function PdfViewerModal({ url, title, onClose }: { url: string; title: string; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-background/95 backdrop-blur">
      <div className="flex items-center justify-between border-b border-foreground/15 px-4 py-3">
        <div className="text-xs uppercase tracking-[0.2em] text-foreground/70">{title}</div>
        <div className="flex items-center gap-2">
          <a href={url} download className="inline-flex items-center gap-2 rounded-full border border-foreground/30 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] hover:bg-foreground hover:text-background">
            <Download size={12} /> Download
          </a>
          <button onClick={onClose} className="inline-flex items-center gap-2 rounded-full bg-foreground px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-background">
            <X size={12} /> Close
          </button>
        </div>
      </div>
      <iframe src={`${url}#view=FitH&toolbar=1`} title={title} className="flex-1 w-full" />
    </div>
  );
}

type Project = {
  id: string;
  name: string;
  location: string | null;
  current_stage: string | null;
  progress_percent: number | null;
  cctv_url: string | null;
  cover_image_url: string | null;
  description: string | null;
};
type Drawing = {
  id: string;
  title: string;
  category: string | null;
  url: string;
  issued_at: string;
  notes: string | null;
};
type ScheduleItem = {
  id: string;
  task: string;
  stage: string | null;
  start_date: string | null;
  end_date: string | null;
  status: string;
  comments: string | null;
};

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({ meta: [{ title: "Project Dashboard | ORA Architecture" }, { name: "robots", content: "noindex, nofollow" }] }),
  component: Dashboard,
});

function Dashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState<string | null>(null);
  const [fullName, setFullName] = useState<string | null>(null);
  const [project, setProject] = useState<Project | null>(null);
  const [drawings, setDrawings] = useState<Drawing[]>([]);
  const [schedule, setSchedule] = useState<ScheduleItem[]>([]);
  const [viewPdf, setViewPdf] = useState<{ url: string; title: string } | null>(null);

  useEffect(() => {
    (async () => {
      const { data: userData } = await supabase.auth.getUser();
      setEmail(userData.user?.email ?? null);
      if (userData.user?.id) {
        const { data: prof } = await supabase.from("profiles").select("full_name").eq("id", userData.user.id).maybeSingle();
        setFullName(prof?.full_name ?? null);
      }

      const { data: projects } = await supabase
        .from("projects")
        .select("*")
        .eq("client_id", userData.user?.id ?? "")
        .order("created_at", { ascending: false })
        .limit(1);
      const p = projects?.[0] ?? null;
      setProject(p);

      if (p) {
        const [{ data: dr }, { data: sc }] = await Promise.all([
          supabase.from("drawings").select("*").eq("project_id", p.id).order("issued_at", { ascending: false }),
          supabase.from("schedule_items").select("*").eq("project_id", p.id).order("sort_order").order("start_date"),
        ]);
        setDrawings(dr ?? []);
        setSchedule(sc ?? []);
      }
      setLoading(false);
    })();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success("Signed out");
    navigate({ to: "/client-login", replace: true });
  };

  return (
    <Layout>
      <section className="mx-auto max-w-[1400px] px-6 py-16 md:px-12 md:py-24">
        {/* header */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.32em] text-foreground/60">Client Portal</span>
            <h1 className="display mt-3 text-5xl md:text-6xl">
              Hello {fullName || email?.split("@")[0] || "there"}
            </h1>
            <div className="mt-4 flex items-center gap-3">
              <span className="h-[3px] w-12 bg-foreground" />
              <span className="h-[3px] w-24 bg-[oklch(0.68_0.18_45)]" />
            </div>
            {email && <p className="mt-4 text-sm text-foreground/60">{email}</p>}
          </div>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-full border border-foreground/30 px-5 py-2.5 text-xs uppercase tracking-[0.2em] hover:bg-foreground hover:text-background transition-colors"
          >
            <LogOut size={14} /> Sign out
          </button>
        </div>

        {loading ? (
          <p className="mt-20 text-sm text-foreground/60">Loading your dashboard…</p>
        ) : !project ? (
          <div className="mt-20 rounded-2xl border border-foreground/15 p-10 text-center">
            <p className="text-foreground/70">
              No project linked to your account yet. Please contact ORA Studio.
            </p>
          </div>
        ) : (
          <>
            {/* Project hero */}
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              <div className="md:col-span-2 rounded-2xl border border-foreground/15 p-8">
                <h2 className="display text-3xl md:text-4xl">{project.name}</h2>
                {project.location && (
                  <p className="mt-2 flex items-center gap-2 text-sm text-foreground/70">
                    <MapPin size={14} /> {project.location}
                  </p>
                )}
                {project.description && (
                  <p className="mt-4 text-sm text-foreground/70">{project.description}</p>
                )}
                <div className="mt-8">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs uppercase tracking-[0.2em] text-foreground/60">Current Stage</span>
                    <span className="text-xs uppercase tracking-[0.2em] text-foreground/60">
                      {project.progress_percent ?? 0}%
                    </span>
                  </div>
                  <p className="display mt-2 text-2xl">{project.current_stage ?? "—"}</p>
                  <div className="mt-3 h-[3px] w-full bg-foreground/10">
                    <div
                      className="h-full bg-[oklch(0.68_0.18_45)]"
                      style={{ width: `${Math.min(100, Math.max(0, project.progress_percent ?? 0))}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* CCTV */}
              <div className="rounded-2xl border border-foreground/15 p-8">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-foreground/60">
                  <Camera size={14} /> CCTV Surveillance
                </div>
                {project.cctv_url ? (
                  <a
                    href={project.cctv_url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 text-sm underline underline-offset-4"
                  >
                    Open live feed <ExternalLink size={14} />
                  </a>
                ) : (
                  <div className="mt-6 flex aspect-video items-center justify-center rounded-xl bg-foreground/[0.04] text-xs text-foreground/50">
                    Live feed coming soon
                  </div>
                )}
              </div>
            </div>

            {/* Drawings */}
            <div className="mt-12 rounded-2xl border border-foreground/15 p-8">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-foreground/60">
                <FileText size={14} /> Drawings Issued
              </div>
              {drawings.length === 0 ? (
                <p className="mt-6 text-sm text-foreground/60">No drawings issued yet.</p>
              ) : (
                <ul className="mt-6 divide-y divide-foreground/10">
                  {drawings.map((d) => (
                    <li key={d.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                      <div>
                        <p className="text-base">{d.title}</p>
                        <p className="text-xs text-foreground/60">
                          {d.category ? `${d.category} · ` : ""}Issued {new Date(d.issued_at).toLocaleDateString()}
                        </p>
                      </div>
                      <a
                        href={d.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-foreground/30 px-4 py-2 text-xs uppercase tracking-[0.18em] hover:bg-foreground hover:text-background transition-colors"
                      >
                        View <ExternalLink size={12} />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Schedule */}
            <div className="mt-12 rounded-2xl border border-foreground/15 p-8">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-foreground/60">
                <CalendarDays size={14} /> Schedule of Works
              </div>
              {schedule.length === 0 ? (
                <p className="mt-6 text-sm text-foreground/60">No schedule yet.</p>
              ) : (
                <div className="mt-6 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="text-xs uppercase tracking-[0.18em] text-foreground/60">
                      <tr className="border-b border-foreground/10">
                        <th className="py-3 pr-4">Task</th>
                        <th className="py-3 pr-4">Stage</th>
                        <th className="py-3 pr-4">Start</th>
                        <th className="py-3 pr-4">End</th>
                        <th className="py-3 pr-4">Status</th>
                        <th className="py-3">Comments</th>
                      </tr>
                    </thead>
                    <tbody>
                      {schedule.map((s) => (
                        <tr key={s.id} className="border-b border-foreground/10">
                          <td className="py-3 pr-4">{s.task}</td>
                          <td className="py-3 pr-4 text-foreground/70">{s.stage ?? "—"}</td>
                          <td className="py-3 pr-4 text-foreground/70">
                            {s.start_date ? new Date(s.start_date).toLocaleDateString() : "—"}
                          </td>
                          <td className="py-3 pr-4 text-foreground/70">
                            {s.end_date ? new Date(s.end_date).toLocaleDateString() : "—"}
                          </td>
                          <td className="py-3 pr-4">
                            <StatusBadge status={s.status} />
                          </td>
                          <td className="py-3 text-foreground/70 max-w-[280px] whitespace-pre-wrap">{s.comments ?? "—"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Cover Sheet — project renders */}
            {drawings.filter((d) => d.category === "Cover Sheet").length > 0 && (
              <div className="mt-12 rounded-2xl border border-foreground/15 p-8">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-foreground/60">
                  <ImageIcon size={14} /> Cover Sheet — 3D Renders
                </div>
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  {drawings.filter((d) => d.category === "Cover Sheet").map((d) => (
                    <figure key={d.id} className="overflow-hidden rounded-xl border border-foreground/10 bg-foreground/[0.04]">
                      <img src={d.url} alt={d.title} className="h-auto w-full object-cover" loading="lazy" />
                      {d.notes && <figcaption className="px-4 py-3 text-xs text-foreground/60">{d.notes}</figcaption>}
                    </figure>
                  ))}
                </div>
              </div>
            )}

            {/* 3D Visualisation (sample) */}
            {drawings.filter((d) => d.category === "Cover Sheet").length === 0 && (
              <div className="mt-12 rounded-2xl border border-foreground/15 p-8">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-foreground/60">
                  <ImageIcon size={14} /> 3D Visualisation
                </div>
                <div className="mt-6 overflow-hidden rounded-xl border border-foreground/10 bg-foreground/[0.04]">
                  <img src={sample3d.url} alt="Project 3D exterior render" className="h-auto w-full object-cover" loading="lazy" />
                </div>
                <p className="mt-3 text-xs text-foreground/60">Exterior render — concrete, brick and timber composition.</p>
              </div>
            )}

            {/* PDF Drawings preview (from drawings table) */}
            {drawings.filter((d) => d.url.toLowerCase().endsWith(".pdf")).map((d) => (
              <div key={d.id} className="mt-12 rounded-2xl border border-foreground/15 p-8">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-foreground/60">
                  <Ruler size={14} /> Architectural Drawings — {d.title}
                </div>
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  <div>
                    <p className="text-sm text-foreground/70">
                      {d.notes || `${d.category ?? "Drawing"} · Issued ${new Date(d.issued_at).toLocaleDateString()}`}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <button onClick={() => setViewPdf({ url: absUrl(d.url), title: d.title })} className="inline-flex items-center gap-2 rounded-full border border-foreground/30 px-4 py-2 text-xs uppercase tracking-[0.18em] hover:bg-foreground hover:text-background transition-colors">
                        <FileText size={12} /> View PDF
                      </button>
                      <a href={absUrl(d.url)} download className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-xs uppercase tracking-[0.18em] text-background hover:opacity-90">
                        <Download size={12} /> Download
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setViewPdf({ url: absUrl(d.url), title: d.title })}
                    className="block overflow-hidden rounded-xl border border-foreground/10 text-left"
                    aria-label={`Open ${d.title} preview`}
                  >
                    <object data={`${absUrl(d.url)}#view=FitH&toolbar=0`} type="application/pdf" className="h-[420px] w-full pointer-events-none">
                      <div className="flex h-[420px] w-full items-center justify-center bg-foreground/[0.04] text-xs uppercase tracking-[0.2em] text-foreground/60">
                        <span className="inline-flex items-center gap-2"><FileText size={14} /> Click to open PDF preview</span>
                      </div>
                    </object>
                  </button>
                </div>
              </div>
            ))}

            {/* Sample Plan A & B and BOQ — only for orarc24@gmail.com */}
            {email === "orarc24@gmail.com" && (
              <>
                <div className="mt-12 rounded-2xl border border-foreground/15 p-8">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-foreground/60">
                    <Ruler size={14} /> Architectural Drawings — Plan A & B
                  </div>
                  <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <div>
                      <p className="text-sm text-foreground/70">
                        Two-scheme comparison (Plan A and Plan B) — ground and first floor layouts with dimensions, openings and circulation.
                      </p>
                      <div className="mt-5 flex flex-wrap gap-3">
                        <button onClick={() => setViewPdf({ url: absUrl(planPdf.url), title: "Plan A & B" })} className="inline-flex items-center gap-2 rounded-full border border-foreground/30 px-4 py-2 text-xs uppercase tracking-[0.18em] hover:bg-foreground hover:text-background transition-colors">
                          <FileText size={12} /> View PDF
                        </button>
                        <a href={absUrl(planPdf.url)} download className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-xs uppercase tracking-[0.18em] text-background hover:opacity-90">
                          <Download size={12} /> Download
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setViewPdf({ url: absUrl(planPdf.url), title: "Plan A & B" })}
                      className="block overflow-hidden rounded-xl border border-foreground/10 text-left"
                      aria-label="Open Plan A & B preview"
                    >
                      <object data={`${absUrl(planPdf.url)}#view=FitH&toolbar=0`} type="application/pdf" className="h-[420px] w-full pointer-events-none">
                        <div className="flex h-[420px] w-full items-center justify-center bg-foreground/[0.04] text-xs uppercase tracking-[0.2em] text-foreground/60">
                          <span className="inline-flex items-center gap-2"><FileText size={14} /> Click to open PDF preview</span>
                        </div>
                      </object>
                    </button>
                  </div>
                </div>

                <div className="mt-12 rounded-2xl border border-foreground/15 p-8">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-foreground/60">
                    <FileText size={14} /> Quotation — Bill of Quantities
                  </div>
                  <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <div>
                      <p className="text-sm text-foreground/70">
                        Detailed item-wise quantities, rates and totals. Every line traceable to drawing references.
                      </p>
                      <div className="mt-5 flex flex-wrap gap-3">
                        <button onClick={() => setViewPdf({ url: absUrl(boqPdf.url), title: "Bill of Quantities" })} className="inline-flex items-center gap-2 rounded-full border border-foreground/30 px-4 py-2 text-xs uppercase tracking-[0.18em] hover:bg-foreground hover:text-background transition-colors">
                          <FileText size={12} /> View PDF
                        </button>
                        <a href={absUrl(boqPdf.url)} download className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-xs uppercase tracking-[0.18em] text-background hover:opacity-90">
                          <Download size={12} /> Download
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setViewPdf({ url: absUrl(boqPdf.url), title: "Bill of Quantities" })}
                      className="block overflow-hidden rounded-xl border border-foreground/10 text-left"
                      aria-label="Open BOQ preview"
                    >
                      <object data={`${absUrl(boqPdf.url)}#view=FitH&toolbar=0`} type="application/pdf" className="h-[420px] w-full pointer-events-none">
                        <div className="flex h-[420px] w-full items-center justify-center bg-foreground/[0.04] text-xs uppercase tracking-[0.2em] text-foreground/60">
                          <span className="inline-flex items-center gap-2"><FileText size={14} /> Click to open PDF preview</span>
                        </div>
                      </object>
                    </button>
                  </div>
                </div>
              </>
            )}
          </>
        )}
      </section>
      {viewPdf && <PdfViewerModal url={viewPdf.url} title={viewPdf.title} onClose={() => setViewPdf(null)} />}
      <WhatsAppFloat />
    </Layout>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    completed: "bg-[oklch(0.68_0.18_45)] text-background",
    in_progress: "bg-foreground text-background",
    pending: "border border-foreground/30 text-foreground",
    emergency: "bg-red-600 text-white",
  };
  const cls = map[status] ?? map.pending;
  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.18em] ${cls}`}>
      {status.replace("_", " ")}
    </span>
  );
}
