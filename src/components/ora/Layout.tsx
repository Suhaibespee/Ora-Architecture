import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ScrollProgress } from "./ScrollProgress";

export function Layout({ children, hero = false }: { children: ReactNode; hero?: boolean }) {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <ScrollProgress />
      <Header />
      <div className={hero ? "" : "pt-28"}>{children}</div>
      <Footer />
    </main>
  );
}
