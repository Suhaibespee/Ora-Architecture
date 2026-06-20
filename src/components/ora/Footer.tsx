import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-foreground text-background">
      <div className="mx-auto max-w-[1600px] px-6 py-20 md:px-12">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="display text-5xl md:text-7xl">
              Let's create<br />
              something <em className="not-italic text-ember" style={{ color: "var(--ember)" }}>timeless.</em>
            </p>
            <Link
              to="/contact"
              className="mt-10 inline-flex items-center gap-3 border-b border-background/60 pb-2 text-sm uppercase tracking-[0.22em] transition-colors hover:text-ember"
              style={{ color: "inherit" }}
            >
              Begin the conversation →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-10 md:col-span-7 md:grid-cols-4">
            <div>
              <div className="eyebrow text-background/50">Studio</div>
              <ul className="mt-4 space-y-2 text-sm">
                <li><Link to="/about" className="hover:text-ember">About</Link></li>
                <li><Link to="/careers" className="hover:text-ember">Careers</Link></li>
                <li><Link to="/contact" className="hover:text-ember">Contact</Link></li>
              </ul>
            </div>
            <div>
              <div className="eyebrow text-background/50">Work</div>
              <ul className="mt-4 space-y-2 text-sm">
                <li><Link to="/portfolio" className="hover:text-ember">Portfolio</Link></li>
                <li><Link to="/services" className="hover:text-ember">Services</Link></li>
                <li><Link to="/tools" className="hover:text-ember">Tools</Link></li>
              </ul>
            </div>
            <div>
              <div className="eyebrow text-background/50">Reach</div>
              <ul className="mt-4 space-y-2 text-sm text-background/80">
                <li>Pandikkad, Malappuram</li>
                <li>Kerala, India</li>
                <li>Global</li>
              </ul>
            </div>
            <div>
              <div className="eyebrow text-background/50">Connect</div>
              <ul className="mt-4 space-y-2 text-sm">
                <li><a href="https://www.instagram.com/ora_architecture/" target="_blank" rel="noreferrer" className="hover:text-ember">Instagram</a></li>
                <li><a href="https://www.facebook.com/profile.php?id=61568837039154" target="_blank" rel="noreferrer" className="hover:text-ember">Facebook</a></li>
                <li><a href="#" className="hover:text-ember">LinkedIn</a></li>
              </ul>
            </div>
          </div>
        </div>

      </div>
      <div className="bg-background text-foreground">
        <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-foreground/60 md:flex-row md:items-center md:px-12">
          <Logo />
          <p>© {new Date().getFullYear()} ORA Architecture. Ōra — edge of the sea.</p>
          <p className="tracking-[0.18em] uppercase">Designing beyond time</p>
        </div>
      </div>
    </footer>
  );
}
