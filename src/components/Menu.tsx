import { useEffect, useState } from "react";
import { cn } from "@/utils/cn";
import { menu, img, PHONE_HREF, type Dish } from "@/data";
import { Icon, Reveal, SectionTitle } from "./ui";

const fmt = (n: number) => n.toLocaleString("ru-RU") + " ₽";

function DishModal({ dish, onClose }: { dish: Dish; onClose: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fade-in fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="modal-in relative grid md:grid-cols-2 w-full max-w-4xl max-h-[92vh] overflow-auto rounded-lg bg-surface border border-line shadow-2xl"
      >
        <div className="relative min-h-64 md:min-h-[26rem]">
          <img src={img(dish.photo)} alt={dish.name} className="absolute inset-0 h-full w-full object-cover" />
        </div>
        <div className="p-7 md:p-10 flex flex-col">
          <p className="text-xs font-bold tracking-[0.3em] uppercase text-wood">{dish.weight}</p>
          <h3 className="font-display text-3xl md:text-4xl font-bold mt-3">{dish.name}</h3>
          <p className="mt-5 text-muted leading-relaxed">{dish.desc}</p>
          <div className="mt-auto pt-8 flex flex-wrap items-center gap-5">
            <span className="price-tag text-xl">{fmt(dish.price)}</span>
            <a href={PHONE_HREF} className="plank plank-sm">
              Заказать по телефону
            </a>
          </div>
        </div>
        <button onClick={onClose} className="plank plank-dark plank-round absolute top-3 right-3 !w-10 !h-10" aria-label="Закрыть">
          {Icon.close}
        </button>
      </div>
    </div>
  );
}

export function Menu() {
  const [active, setActive] = useState(menu[0].id);
  const [dish, setDish] = useState<Dish | null>(null);
  const cat = menu.find((c) => c.id === active)!;

  return (
    <section id="menu" className="relative py-24 md:py-32 bg-bg2">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionTitle
          eyebrow="Наше меню"
          title={
            <>
              Сладости, <span className="italic font-medium text-wood">которые хочется повторить</span>
            </>
          }
        />

        {/* Вкладки-доски */}
        <Reveal className="flex flex-wrap gap-x-5 gap-y-7 mb-14 pb-2">
          {menu.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={cn("plank plank-sm", c.id === active ? "is-active" : "plank-dark")}
              aria-pressed={c.id === active}
            >
              {c.title}
              <span className="opacity-60 font-medium">{c.items.length}</span>
            </button>
          ))}
        </Reveal>

        <div key={active} className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {cat.items.map((d, i) => (
            <article
              key={d.name}
              className="card pop group flex flex-col overflow-hidden rounded-lg bg-surface border border-line shadow-[var(--shadow)] transition-all duration-300 hover:-translate-y-2 hover:border-wood/60 cursor-pointer"
              style={{ "--d": `${i * 70}ms` } as React.CSSProperties}
              onClick={() => setDish(d)}
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && setDish(d)}
            >
              <div className="card-photo relative aspect-[4/3] overflow-hidden">
                <img src={img(d.photo)} alt={d.name} loading="lazy" className="h-full w-full object-cover" />
                <span className="absolute left-3 top-3 rounded bg-black/65 backdrop-blur px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-widest text-white">
                  {d.weight}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-xl font-bold leading-snug">{d.name}</h3>
                <p className="clamp-3 mt-2.5 text-sm text-muted leading-relaxed">{d.desc}</p>
                <div className="mt-auto pt-5 flex items-center justify-between">
                  <span className="price-tag">{fmt(d.price)}</span>
                  <span className="text-xs font-bold uppercase tracking-widest text-wood inline-flex items-center gap-1.5 transition-all group-hover:gap-3">
                    Подробнее {Icon.arrow}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <Reveal className="mt-14 text-center text-sm text-muted">
          Цены указаны за единицу или за килограмм, как в описании. Торты на заказ — звоните, подберём начинку и оформление.
        </Reveal>
      </div>

      {dish && <DishModal dish={dish} onClose={() => setDish(null)} />}
    </section>
  );
}
