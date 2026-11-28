import { useEffect, useState } from "react";
import { cn } from "@/utils/cn";
import { PHONE_HREF } from "@/data";
import { Icon } from "./ui";

const links = [
  { href: "#about", label: "О нас" },
  { href: "#menu", label: "Меню" },
  { href: "#gallery", label: "Галерея" },
  { href: "#reviews", label: "Отзывы" },
  { href: "#contacts", label: "Контакты" },
];

export function Logo({ className }: { className?: string }) {
  return (
    <a href="#top" className={cn("inline-flex flex-col leading-none group", className)} aria-label="Medina">
      <span className="font-display text-2xl md:text-[1.7rem] font-extrabold tracking-[0.18em] transition-colors group-hover:text-wood">
        MEDINA
      </span>
      <span className="mt-1 text-[0.58rem] tracking-[0.32em] uppercase text-muted">кондитерская-пекарня</span>
    </a>
  );
}

export function Header({ theme, onToggle }: { theme: "dark" | "light"; onToggle: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-40 transition-all duration-500",
        scrolled || open
          ? "bg-bg/85 backdrop-blur-xl border-b border-line py-3 shadow-[0_10px_30px_-20px_rgba(0,0,0,0.8)]"
          : "bg-transparent py-5"
      )}
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8 flex items-center justify-between gap-4">
        <Logo className={cn(!scrolled && !open && "text-white [&_span:last-child]:text-white/70")} />

        <nav className="hidden lg:flex items-center gap-9">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                "underline-grow text-[0.78rem] font-semibold uppercase tracking-[0.2em] transition-colors hover:text-wood",
                !scrolled ? "text-white/90" : "text-ink"
              )}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 md:gap-4">
          <a href={PHONE_HREF} className="plank plank-sm hidden md:inline-flex">
            Позвонить
          </a>
          <button
            onClick={onToggle}
            className="plank plank-dark plank-round"
            aria-label={theme === "dark" ? "Включить светлую тему" : "Включить тёмную тему"}
            title={theme === "dark" ? "Светлая тема" : "Тёмная тема"}
          >
            <span key={theme} className="spin-in inline-flex">
              {theme === "dark" ? Icon.sun : Icon.moon}
            </span>
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="plank plank-light plank-round lg:hidden"
            aria-label="Меню"
            aria-expanded={open}
          >
            <span className="relative block w-5 h-4">
              <span className={cn("absolute left-0 h-[2.5px] w-5 bg-current rounded transition-all", open ? "top-[7px] rotate-45" : "top-0")} />
              <span className={cn("absolute left-0 top-[7px] h-[2.5px] w-5 bg-current rounded transition-all", open && "opacity-0")} />
              <span className={cn("absolute left-0 h-[2.5px] w-5 bg-current rounded transition-all", open ? "top-[7px] -rotate-45" : "top-[14px]")} />
            </span>
          </button>
        </div>
      </div>

      <div
        className={cn(
          "lg:hidden overflow-hidden transition-all duration-500",
          open ? "max-h-[28rem] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav className="px-5 pt-6 pb-4 flex flex-col gap-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="plank plank-dark w-full"
            >
              {l.label}
            </a>
          ))}
          <a href={PHONE_HREF} className="plank w-full mt-1">
            Позвонить
          </a>
        </nav>
      </div>
    </header>
  );
}
