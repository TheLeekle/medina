import { useCallback, useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { Hero, Marquee } from "@/components/Hero";
import { Menu } from "@/components/Menu";
import { About, Contacts, Footer, Gallery, Reviews } from "@/components/Sections";

type Theme = "dark" | "light";

export default function App() {
  const [theme, setTheme] = useState<Theme>(
    () => (document.documentElement.getAttribute("data-theme") as Theme) || "dark"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("medina-theme", theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  const toggle = useCallback(() => setTheme((t) => (t === "dark" ? "light" : "dark")), []);

  return (
    <div className="min-h-screen bg-bg text-ink">
      <Header theme={theme} onToggle={toggle} />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Menu />
        <Gallery />
        <Reviews />
        <Contacts />
      </main>
      <Footer />
    </div>
  );
}
