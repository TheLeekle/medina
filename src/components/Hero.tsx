import { img, ROUTE_URL } from "@/data";
import { Icon, useOpenStatus } from "./ui";

const marqueeItems = [
  "Торты на заказ",
  "Макаронс",
  "Пахлава",
  "Меренговый рулет",
  "Свежий кофе",
  "Симит",
  "Эклеры",
  "Низкокалорийные десерты",
  "Кофе с собой",
];

export function Hero() {
  const { open } = useOpenStatus();

  return (
    <section id="top" className="relative min-h-[100svh] flex items-center overflow-hidden grain">
      <div className="absolute inset-0">
        <img src={img(10)} alt="Интерьер кондитерской Medina" className="kenburns h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/30" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-bg to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl w-full px-5 md:px-8 pt-32 pb-28 grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
        <div className="text-white">
          <div
            className="fade-up inline-flex items-center gap-3 rounded-full border border-white/20 bg-black/40 backdrop-blur px-4 py-2 text-xs font-semibold tracking-widest uppercase"
            style={{ "--d": "100ms" } as React.CSSProperties}
          >
            <span className={`live-dot h-2.5 w-2.5 rounded-full ${open ? "bg-green-400" : "bg-red-400"}`} />
            {open ? "Открыто до 22:00" : "Откроемся в 08:00"}
          </div>

          <h1
            className="fade-up font-display mt-7 text-5xl sm:text-6xl lg:text-[5.4rem] font-extrabold leading-[1.02]"
            style={{ "--d": "250ms" } as React.CSSProperties}
          >
            Кофе, десерты
            <br />и <em className="font-medium text-[#d9a76b]">тёплая</em> выпечка
          </h1>

          <p
            className="fade-up mt-7 max-w-xl text-base md:text-lg text-white/75 leading-relaxed"
            style={{ "--d": "450ms" } as React.CSSProperties}
          >
            Кондитерская-пекарня Medina в Яблоновском. Ароматный кофе, ореховый пирог, эклеры, пахлава, меренговый
            рулет и торты на любой повод — каждый день с 8 до 22.
          </p>

          <div
            className="fade-up mt-10 flex flex-wrap gap-5"
            style={{ "--d": "650ms" } as React.CSSProperties}
          >
            <a href="#menu" className="plank">
              Смотреть меню
            </a>
            <a href={ROUTE_URL} target="_blank" rel="noreferrer" className="plank plank-dark">
              Построить маршрут
            </a>
          </div>
        </div>

        {/* Фото-композиция */}
        <div className="relative hidden lg:block h-[520px]">
          <div
            className="float absolute right-6 top-0 w-64 rotate-[4deg] rounded-md border-[10px] border-[#f3ede3] shadow-2xl"
            style={{ "--r": "4deg" } as React.CSSProperties}
          >
            <img src={img(5)} alt="Меренговый рулет" className="h-72 w-full object-cover" />
          </div>
          <div
            className="float absolute left-0 bottom-0 w-60 rounded-md border-[10px] border-[#f3ede3] shadow-2xl"
            style={{ "--r": "-5deg", animationDelay: "-2.5s" } as React.CSSProperties}
          >
            <img src={img(24)} alt="Капучино" className="h-64 w-full object-cover" />
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Прокрутить вниз"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 hover:text-white transition-colors"
      >
        <span className="block rotate-90 animate-bounce">{Icon.arrow}</span>
      </a>
    </section>
  );
}

export function Marquee() {
  const row = [...marqueeItems, ...marqueeItems];
  return (
    <div className="marquee relative overflow-hidden bg-surface border-y border-line py-5">
      <div className="marquee-track flex items-center gap-10 whitespace-nowrap">
        {[...row, ...row].map((t, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-xl md:text-2xl text-muted">
            {t}
            <span className="text-wood text-base">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
