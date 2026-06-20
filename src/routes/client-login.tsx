import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Layout } from "@/components/ora/Layout";
import { WhatsAppFloat } from "@/components/ora/WhatsAppFloat";
import { toast } from "sonner";

export const Route = createFileRoute("/client-login")({
  head: () => ({
    meta: [
      { title: "Client Login | ORA Architecture" },
      { name: "description", content: "Secure portal for ORA clients to track project progress, drawings and schedule." },
      { property: "og:title", content: "Client Login — ORA Architecture" },
      { property: "og:description", content: "Secure portal for ORA clients to track project progress, drawings and schedules." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ClientLogin,
});

function ClientLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/dashboard", replace: true });
    });
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setLoading(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Welcome back.");
    navigate({ to: "/dashboard", replace: true });
  };

  return (
    <Layout>
      <section className="mx-auto flex max-w-md flex-col px-6 py-24 md:py-32">
        <span className="text-xs uppercase tracking-[0.32em] text-foreground/60">Client Portal</span>
        <h1 className="display mt-4 text-5xl md:text-6xl">Sign in</h1>
        <div className="mt-4 flex items-center gap-3">
          <span className="h-[3px] w-12 bg-foreground" />
          <span className="h-[3px] w-12 bg-[oklch(0.68_0.18_45)]" />
        </div>
        <p className="mt-6 text-sm text-foreground/70">
          Access your project dashboard, drawings, site updates and schedule.
        </p>

        <form onSubmit={handleSubmit} className="mt-10 space-y-5">
          <div>
            <label className="text-xs uppercase tracking-[0.2em] text-foreground/60">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full border-b border-foreground/30 bg-transparent py-3 text-base outline-none focus:border-foreground"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.2em] text-foreground/60">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 w-full border-b border-foreground/30 bg-transparent py-3 text-base outline-none focus:border-foreground"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-foreground px-6 py-3.5 text-xs uppercase tracking-[0.22em] text-background transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "Signing in…" : "Enter portal"}
          </button>
        </form>

        <p className="mt-10 text-xs text-foreground/60">
          Accounts are issued by ORA Studio. For access, please{" "}
          <Link to="/contact" className="underline underline-offset-4">contact us</Link>.
        </p>
      </section>
      <WhatsAppFloat />
    </Layout>
  );
}
