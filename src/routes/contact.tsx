import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Layout } from "@/components/ora/Layout";
import { PageHero } from "@/components/ora/PageHero";
import { Reveal } from "@/components/ora/Reveal";
import { ArrowUpRight, MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — ORA Architecture" },
      { name: "description", content: "Begin a conversation with ORA Architecture — consultations across Kerala, India and globally." },
      { property: "og:title", content: "Contact — ORA Architecture" },
      { property: "og:description", content: "Let's create something timeless." },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "ORA Architecture and Interiors",
          "url": "https://oraarchitecture.in",
          "telephone": "+91 9946633988",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Pandikkad",
            "addressLocality": "Malappuram",
            "addressRegion": "Kerala",
            "postalCode": "676521",
            "addressCountry": "IN",
          },
        }),
      },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get("name") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      phone: String(fd.get("phone") || "").trim() || null,
      location: String(fd.get("location") || "").trim(),
      brief: String(fd.get("brief") || "").trim(),
      source: "contact_page",
    };
    if (!payload.name || !payload.email || !payload.brief) {
      toast.error("Please fill in name, email, and a brief.");
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from("enquiries").insert(payload);
    setSubmitting(false);
    if (error) {
      toast.error("Couldn't send. Please try again or email orarc24@gmail.com.");
      return;
    }
    setSent(true);
  }

  return (
    <Layout>
      <PageHero eyebrow="Contact" title="Begin the conversation." intro="Tell us about the land, the dream, the deadline. We respond within two working days." />

      <section className="mx-auto max-w-[1600px] px-6 pb-32 md:px-12">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-7">
            {sent ? (
              <Reveal>
                <div className="border-t border-ember pt-10" style={{ borderColor: "var(--ember)" }}>
                  <div className="display text-5xl">Thank you.</div>
                  <p className="mt-4 max-w-lg text-muted-foreground">Your note is with the studio. We'll be in touch shortly.</p>
                </div>
              </Reveal>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-10">
                {[
                  { id: "name", label: "Your name", type: "text" },
                  { id: "email", label: "Email", type: "email" },
                  { id: "phone", label: "Phone (optional)", type: "tel" },
                  { id: "location", label: "Project location", type: "text" },
                ].map((f) => (
                  <Field key={f.id} {...f} />
                ))}
                <div>
                  <label htmlFor="brief" className="eyebrow text-muted-foreground">Tell us about your project</label>
                  <textarea id="brief" name="brief" rows={5} required className="mt-3 w-full border-b border-border bg-transparent py-3 text-lg outline-none focus:border-foreground" />
                </div>
                <button type="submit" disabled={submitting} className="group inline-flex items-center gap-3 rounded-full bg-foreground px-8 py-4 text-sm uppercase tracking-[0.22em] text-background transition-transform hover:-translate-y-0.5 disabled:opacity-60">
                  {submitting ? "Sending…" : "Send enquiry"}
                  <ArrowUpRight size={16} className="transition-transform group-hover:rotate-45" />
                </button>
              </form>
            )}
          </div>

          <aside className="md:col-span-4 md:col-start-9">
            <div className="space-y-10 border-t border-border pt-10">
              <Detail icon={MapPin} t="Studio" l={["Pandikkad, Malappuram", "Kerala, India"]} />
              <Detail icon={Mail} t="Email" l={[<a key="e" href="mailto:orarc24@gmail.com" className="hover:text-ember">orarc24@gmail.com</a>]} />
              <Detail icon={Phone} t="Phone" l={["+91 9946633988"]} />
              <Detail icon={MessageCircle} t="WhatsApp" l={[<a key="w" href="https://wa.me/919946633988" className="hover:text-ember">Open chat →</a>]} />
            </div>
          </aside>
        </div>

        <div className="mt-24 aspect-[16/7] w-full overflow-hidden border border-border">
          <iframe
            title="ORA Architecture and Interiors — Pandikkad"
            src="https://www.google.com/maps?q=ORA+Architecture+and+Interiors,+Pandikkad,+Malappuram,+Kerala&output=embed"
            className="h-full w-full grayscale"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <a
            href="https://maps.app.goo.gl/MbrbF1bkyHrc7yBJ6"
            target="_blank"
            rel="noreferrer"
            className="sr-only"
          >
            Open in Google Maps
          </a>
        </div>
      </section>
    </Layout>
  );
}

function Field({ id, label, type }: { id: string; label: string; type: string }) {
  return (
    <div>
      <label htmlFor={id} className="eyebrow text-muted-foreground">{label}</label>
      <input id={id} name={id} type={type} required={type !== "tel"} className="mt-3 w-full border-b border-border bg-transparent py-3 text-lg outline-none focus:border-foreground" />
    </div>
  );
}

function Detail({ icon: Icon, t, l }: { icon: React.ComponentType<{ size?: number }>; t: string; l: React.ReactNode[] }) {
  return (
    <div>
      <div className="flex items-center gap-3 text-foreground">
        <Icon size={16} />
        <span className="eyebrow">{t}</span>
      </div>
      <div className="mt-3 space-y-1 text-foreground/85">
        {l.map((line, i) => <div key={i}>{line}</div>)}
      </div>
    </div>
  );
}
