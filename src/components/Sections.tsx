import { useEffect, useState } from "react";
import { cn } from "@/utils/cn";
import {
  ADDRESS,
  CLOSE_H,
  OPEN_H,
  ORG_URL,
  PHONE,
  PHONE_HREF,
  ROUTE_URL,
  SITE,
  avatar,
  days,
  gallery,
  img,
  reviews,
} from "@/data";
import { Icon, Reveal, SectionTitle, useOpenStatus } from "./ui";
import { Logo } from "./Header";

/* ---------- О нас ---------- */
export function About() {
  const features = [
    ["Свежая выпечка", "Каждый день пекарня выпускает симиты, слоёные пирожки и булочки."],
    ["Торты на заказ", "Подберём начинку и оформление для любого праздника."],
    ["Лёгкие десерты", "Низкокалорийные пирожные и кексы с минимумом сахара."],
  ];
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8 grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        <div className="relative h-[420px] md:h-[560px]">
          <Reveal variant="left" className="absolute left-0 top-0 w-[68%] h-[78%]">
            <div className="h-full overflow-hidden rounded-md shadow-[var(--shadow)] border border-line">
              <img src={img(9)} alt="Вывеска Medina" className="h-full w-full object-cover" loading="lazy" />
            </div>
          </Reveal>
          <Reveal variant="zoom" delay={250} className="absolute right-0 bottom-0 w-[58%] h-[58%]">
            <div className="h-full overflow-hidden rounded-md border-[8px] border-bg shadow-[var(--shadow)]">
              <img src={img(24)} alt="Капучино в Medina" className="h-full w-full object-cover" loading="lazy" />
            </div>
          </Reveal>
          <div className="absolute -left-3 bottom-8 hidden md:block w-24 h-24 rounded-full border-2 border-dashed border-wood/70 animate-[spin_30s_linear_infinite]" />
        </div>

        <div>
          <SectionTitle
            eyebrow="О нас"
            title={
              <>
                Место, где пахнет <span className="italic font-medium text-wood">кофе и корицей</span>
              </>
            }
          />
          <Reveal delay={100}>
            <p className="text-lg text-muted leading-relaxed">
              Кондитерская Medina — это место, где вы можете насладиться ароматным кофе и попробовать вкусные десерты:
              ореховый пирог, эклеры, пахлава, меренговый рулет и многое другое. Мы делаем всё сами и с любовью — от
              хрустящего симита до праздничного торта.
            </p>
          </Reveal>
          <ul className="mt-10 space-y-6">
            {features.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={150 + i * 120} className="flex gap-5">
                <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded bg-surface2 border border-line font-display text-lg font-bold text-wood">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold">{t}</h3>
                  <p className="text-muted mt-1">{d}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- Галерея ---------- */
export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((v) => (v === null ? v : (v + 1) % gallery.length));
      if (e.key === "ArrowLeft") setOpen((v) => (v === null ? v : (v - 1 + gallery.length) % gallery.length));
    };
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <section id="gallery" className="py-24 md:py-32 bg-bg2">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionTitle
          eyebrow="Галерея"
          title={
            <>
              Атмосфера <span className="italic font-medium text-wood">Medina</span>
            </>
          }
        />
        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[170px] md:auto-rows-[200px] gap-3 md:gap-4 grid-flow-dense">
          {gallery.map((g, i) => (
            <Reveal
              key={g.n}
              variant="zoom"
              delay={(i % 4) * 90}
              className={cn("group relative overflow-hidden rounded-md cursor-zoom-in", g.span)}
            >
              <button onClick={() => setOpen(i)} className="block h-full w-full" aria-label="Открыть фото">
                <img
                  src={img(g.n)}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-110"
                />
                <span className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {open !== null && (
        <div
          className="fade-in fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setOpen(null)}
        >
          <img
            key={open}
            src={img(gallery[open].n)}
            alt=""
            className="modal-in max-h-[88vh] max-w-full rounded border-[8px] border-[#f3ede3] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="plank plank-dark plank-round absolute top-5 right-5"
            onClick={() => setOpen(null)}
            aria-label="Закрыть"
          >
            {Icon.close}
          </button>
          <button
            className="plank plank-light plank-round absolute left-3 md:left-8 top-1/2 -translate-y-1/2 rotate-180"
            onClick={(e) => {
              e.stopPropagation();
              setOpen((open - 1 + gallery.length) % gallery.length);
            }}
            aria-label="Назад"
          >
            {Icon.arrow}
          </button>
          <button
            className="plank plank-light plank-round absolute right-3 md:right-8 top-1/2 -translate-y-1/2"
            onClick={(e) => {
              e.stopPropagation();
              setOpen((open + 1) % gallery.length);
            }}
            aria-label="Вперёд"
          >
            {Icon.arrow}
          </button>
        </div>
      )}
    </section>
  );
}

/* ---------- Отзывы ---------- */
export function Reviews() {
  return (
    <section id="reviews" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionTitle
          eyebrow="Отзывы"
          title={
            <>
              Гости <span className="italic font-medium text-wood">возвращаются</span>
            </>
          }
        />
        <div className="grid gap-6 md:grid-cols-2">
          {reviews.map((r, i) => (
            <Reveal
              key={r.name}
              delay={i * 100}
              className={cn(i === 0 && "md:row-span-2")}
            >
              <figure className="relative h-full rounded-lg border border-line bg-surface p-7 md:p-9 shadow-[var(--shadow)] transition-transform duration-300 hover:-translate-y-1.5">
                <span className="absolute right-6 top-2 font-display text-8xl leading-none text-wood/25 select-none">”</span>
                <div className="flex gap-1 text-wood">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <span key={k}>{Icon.star}</span>
                  ))}
                </div>
                <blockquote className={cn("mt-5 text-muted leading-relaxed", i === 0 ? "text-lg" : "")}>
                  {r.text}
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-4">
                  <img src={avatar(r.avatar)} alt="" className="h-12 w-12 rounded-full object-cover border-2 border-wood/60" />
                  <div>
                    <p className="font-bold">{r.name}</p>
                    <p className="text-xs text-muted uppercase tracking-widest">Яндекс Карты</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Контакты ---------- */
export function Contacts() {
  const { open, day } = useOpenStatus();
  const order = [1, 2, 3, 4, 5, 6, 0];

  const info = [
    { icon: Icon.pin, label: "Адрес", value: ADDRESS },
    { icon: Icon.phone, label: "Телефон", value: PHONE, href: PHONE_HREF },
    { icon: Icon.globe, label: "Сайт", value: SITE, href: `https://${SITE}` },
  ];

  return (
    <section id="contacts" className="py-24 md:py-32 bg-bg2">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionTitle
          eyebrow="Контакты"
          title={
            <>
              Ждём вас <span className="italic font-medium text-wood">в гости</span>
            </>
          }
        />

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="space-y-5">
            {info.map((it, i) => (
              <Reveal key={it.label} delay={i * 100}>
                <div className="flex gap-5 rounded-lg border border-line bg-surface p-6 shadow-[var(--shadow)]">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded bg-surface2 border border-line text-wood">
                    {it.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-muted">{it.label}</p>
                    {it.href ? (
                      <a href={it.href} className="mt-1 block text-lg font-semibold break-words hover:text-wood transition-colors">
                        {it.value}
                      </a>
                    ) : (
                      <p className="mt-1 text-lg font-semibold">{it.value}</p>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal delay={300} className="flex flex-wrap gap-5 pt-3">
              <a href={ROUTE_URL} target="_blank" rel="noreferrer" className="plank">
                Маршрут
              </a>
              <a href={ORG_URL} target="_blank" rel="noreferrer" className="plank plank-dark">
                Показать входы
              </a>
              <a href={PHONE_HREF} className="plank plank-light">
                Позвонить
              </a>
            </Reveal>
          </div>

          <Reveal variant="right">
            <div className="rounded-lg border border-line bg-surface p-7 md:p-9 shadow-[var(--shadow)]">
              <div className="flex items-start justify-between gap-4 mb-7">
                <div className="flex items-center gap-4">
                  <span className="text-wood">{Icon.clock}</span>
                  <h3 className="font-display text-2xl font-bold">Время работы</h3>
                </div>
                <span
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest",
                    open ? "bg-green-500/15 text-green-500" : "bg-red-500/15 text-red-500"
                  )}
                >
                  <span className={cn("live-dot h-2 w-2 rounded-full", open ? "bg-green-500" : "bg-red-500")} />
                  {open ? `Открыто до ${CLOSE_H}:00` : "Закрыто"}
                </span>
              </div>
              <ul>
                {order.map((d) => (
                  <li
                    key={d}
                    className={cn(
                      "flex items-center justify-between border-b border-line py-3.5 px-3 -mx-3 rounded transition-colors",
                      d === day ? "bg-wood/15 font-bold" : "text-muted"
                    )}
                  >
                    <span className="flex items-center gap-3">
                      {d === day && <span className="h-1.5 w-1.5 rounded-full bg-wood" />}
                      {days[d]}
                    </span>
                    <span className={d === day ? "text-ink" : ""}>
                      {String(OPEN_H).padStart(2, "0")}:00–{CLOSE_H}:00
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Футер ---------- */
export function Footer() {
  return (
    <footer className="relative bg-bg">
      <div className="wood-rail" />
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-14 flex flex-col md:flex-row items-center justify-between gap-8">
        <Logo />
        <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
          {[
            ["#about", "О нас"],
            ["#menu", "Меню"],
            ["#gallery", "Галерея"],
            ["#reviews", "Отзывы"],
            ["#contacts", "Контакты"],
          ].map(([h, l]) => (
            <a key={h} href={h} className="hover:text-wood transition-colors">
              {l}
            </a>
          ))}
        </nav>
        <a href={PHONE_HREF} className="font-display text-xl font-bold hover:text-wood transition-colors">
          {PHONE}
        </a>
      </div>
      <p className="pb-8 text-center text-xs text-muted">
        © {new Date().getFullYear()} Medina — кондитерская-пекарня · пгт Яблоновский, ул. Гагарина
      </p>
    </footer>
  );
}
