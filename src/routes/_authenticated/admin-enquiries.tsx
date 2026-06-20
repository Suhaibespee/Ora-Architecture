import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Layout } from "@/components/ora/Layout";
import { Download, FileDown, LogOut, ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

type Enquiry = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  location: string | null;
  brief: string;
  source: string | null;
  created_at: string;
};

export const Route = createFileRoute("/_authenticated/admin-enquiries")({
  head: () => ({
    meta: [
      { title: "Admin · Enquiries | ORA Architecture" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminEnquiries,
});

function AdminEnquiries() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    (async () => {
      const { data: userData } = await supabase.auth.getUser();
      const uid = userData.user?.id;
      if (!uid) {
        setLoading(false);
        return;
      }
      const { data: roles } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", uid);
      const admin = (roles ?? []).some((r) => r.role === "admin");
      setIsAdmin(admin);

      if (admin) {
        const { data, error } = await supabase
          .from("enquiries")
          .select("*")
          .order("created_at", { ascending: false });
        if (error) toast.error(error.message);
        else setEnquiries((data as Enquiry[]) ?? []);
      }
      setLoading(false);
    })();
  }, []);

  const filtered = enquiries.filter((e) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      e.name.toLowerCase().includes(q) ||
      e.email.toLowerCase().includes(q) ||
      (e.phone ?? "").toLowerCase().includes(q) ||
      (e.location ?? "").toLowerCase().includes(q) ||
      e.brief.toLowerCase().includes(q)
    );
  });

  const exportCSV = () => {
    const rows = [
      ["Date", "Name", "Email", "Phone", "Location", "Source", "Brief"],
      ...filtered.map((e) => [
        new Date(e.created_at).toLocaleString(),
        e.name,
        e.email,
        e.phone ?? "",
        e.location ?? "",
        e.source ?? "",
        e.brief.replace(/\n/g, " "),
      ]),
    ];
    const csv = rows
      .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ora-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportPDF = () => {
    const doc = new jsPDF({ orientation: "landscape", unit: "pt", format: "a4" });
    doc.setFontSize(16);
    doc.text("ORA Architecture — Enquiries", 40, 40);
    doc.setFontSize(10);
    doc.text(
      `Generated ${new Date().toLocaleString()} · ${filtered.length} record(s)`,
      40,
      58,
    );

    autoTable(doc, {
      startY: 80,
      head: [["Date", "Name", "Email", "Phone", "Location", "Source", "Brief"]],
      body: filtered.map((e) => [
        new Date(e.created_at).toLocaleDateString(),
        e.name,
        e.email,
        e.phone ?? "—",
        e.location ?? "—",
        e.source ?? "—",
        e.brief,
      ]),
      styles: { fontSize: 9, cellPadding: 6, valign: "top" },
      headStyles: { fillColor: [20, 20, 20] },
      columnStyles: {
        0: { cellWidth: 70 },
        1: { cellWidth: 90 },
        2: { cellWidth: 130 },
        3: { cellWidth: 80 },
        4: { cellWidth: 90 },
        5: { cellWidth: 70 },
        6: { cellWidth: "auto" },
      },
    });

    doc.save(`ora-enquiries-${new Date().toISOString().slice(0, 10)}.pdf`);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success("Signed out");
    navigate({ to: "/client-login", replace: true });
  };

  return (
    <Layout>
      <section className="mx-auto max-w-[1400px] px-6 py-16 md:px-12 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.32em] text-foreground/60">
              Admin
            </span>
            <h1 className="display mt-3 text-5xl md:text-6xl">Enquiries</h1>
            <div className="mt-4 flex items-center gap-3">
              <span className="h-[3px] w-12 bg-foreground" />
              <span className="h-[3px] w-24 bg-[oklch(0.68_0.18_45)]" />
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-full border border-foreground/30 px-5 py-2.5 text-xs uppercase tracking-[0.2em] hover:bg-foreground hover:text-background transition-colors"
          >
            <LogOut size={14} /> Sign out
          </button>
        </div>

        {loading ? (
          <p className="mt-20 text-sm text-foreground/60">Loading enquiries…</p>
        ) : !isAdmin ? (
          <div className="mt-20 rounded-2xl border border-foreground/15 p-10 text-center">
            <ShieldAlert className="mx-auto mb-4 text-foreground/60" />
            <p className="text-foreground/70">
              This page is restricted to administrators.
            </p>
          </div>
        ) : (
          <>
            <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name, email, location, brief…"
                className="w-full max-w-md rounded-full border border-foreground/20 bg-transparent px-5 py-2.5 text-sm outline-none focus:border-foreground/60"
              />
              <div className="flex gap-3">
                <button
                  onClick={exportCSV}
                  disabled={filtered.length === 0}
                  className="inline-flex items-center gap-2 rounded-full border border-foreground/30 px-5 py-2.5 text-xs uppercase tracking-[0.2em] hover:bg-foreground hover:text-background transition-colors disabled:opacity-40"
                >
                  <Download size={14} /> CSV
                </button>
                <button
                  onClick={exportPDF}
                  disabled={filtered.length === 0}
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-background hover:opacity-90 transition-opacity disabled:opacity-40"
                >
                  <FileDown size={14} /> Download PDF
                </button>
              </div>
            </div>

            <p className="mt-4 text-xs text-foreground/60">
              {filtered.length} of {enquiries.length} enquiries
            </p>

            <div className="mt-6 overflow-x-auto rounded-2xl border border-foreground/15">
              <table className="w-full text-left text-sm">
                <thead className="text-xs uppercase tracking-[0.18em] text-foreground/60">
                  <tr className="border-b border-foreground/10">
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Phone</th>
                    <th className="px-4 py-3">Location</th>
                    <th className="px-4 py-3">Source</th>
                    <th className="px-4 py-3">Brief</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-4 py-10 text-center text-foreground/60">
                        No enquiries match.
                      </td>
                    </tr>
                  ) : (
                    filtered.map((e) => (
                      <tr key={e.id} className="border-b border-foreground/10 align-top">
                        <td className="px-4 py-3 text-foreground/70 whitespace-nowrap">
                          {new Date(e.created_at).toLocaleDateString()}
                        </td>
                        <td className="px-4 py-3">{e.name}</td>
                        <td className="px-4 py-3">
                          <a className="underline underline-offset-2" href={`mailto:${e.email}`}>
                            {e.email}
                          </a>
                        </td>
                        <td className="px-4 py-3 text-foreground/70 whitespace-nowrap">
                          {e.phone ? (
                            <a className="underline underline-offset-2" href={`tel:${e.phone}`}>
                              {e.phone}
                            </a>
                          ) : (
                            "—"
                          )}
                        </td>
                        <td className="px-4 py-3 text-foreground/70">{e.location ?? "—"}</td>
                        <td className="px-4 py-3 text-foreground/70">{e.source ?? "—"}</td>
                        <td className="px-4 py-3 text-foreground/80 max-w-xl whitespace-pre-wrap">
                          {e.brief}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>
    </Layout>
  );
}
