import Image from "next/image";
import Link from "next/link";
import { Icon, type IconName } from "@/components/Icon";
import { RecentEvents, StatsOverview } from "@/components/HomeSections";
import { CITY, fmtDay, DEMO_TODAY } from "@/data/defects";
import road from "../../public/img/road.jpg";

const STEPS: { icon: IconName; title: string; text: string }[] = [
  { icon: "camera", title: "Фото дефекта", text: "Инспектор фотографирует повреждение дороги на месте." },
  { icon: "ai", title: "Анализ ИИ", text: "Нейросеть находит выбоины и трещины, определяет тип и серьёзность 1–5." },
  { icon: "tasks", title: "Назначение бригады", text: "Руководитель назначает бригаду и срок, система следит за просрочкой." },
  { icon: "map", title: "Всё на карте", text: "По цвету метки видно, что ремонтировать в первую очередь." },
];

const BOXES = [
  { left: 46, top: 43, width: 54, height: 56, label: "Выбоина · 35%" },
  { left: 29, top: 17, width: 30, height: 18, label: "Выбоина · 79%" },
  { left: 68, top: 36, width: 18, height: 9, label: "72%" },
];

export default function HomePage() {
  return (
    <>
      <section
        aria-labelledby="hero-title"
        className="hero-bg on-dark -mx-4 grid gap-6 px-4 pt-8 pb-24 text-white md:-mx-5 md:rounded-b-[1.25rem] md:px-8 md:pt-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-12 lg:pb-28"
      >
        <div style={{ animation: "fade-up .5s var(--ease) both" }}>
          <p className="mb-3 text-xs font-semibold tracking-[0.08em] text-sky uppercase">
            {CITY.name} · {CITY.region}
          </p>
          <h1 id="hero-title">
            Цифровой контроль <span className="text-sky">состояния дорог</span>
          </h1>
          <p className="mt-3 max-w-xl text-white/80 md:text-lg">
            Фотофиксация повреждений, распознавание ИИ и управление ремонтом в одной системе — от фотографии до
            закрытого ремонта.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/new"
              className="inline-flex min-h-12 items-center gap-2 rounded-ctl bg-white px-5 font-semibold text-navy no-underline transition hover:bg-[#eaf3ff] hover:shadow-lg"
            >
              <Icon name="camera" /> Зафиксировать дефект
            </Link>
            <Link
              href="/map"
              className="inline-flex min-h-12 items-center gap-2 rounded-ctl border border-white/40 px-5 font-semibold text-white no-underline transition hover:bg-white/10"
            >
              <Icon name="map" /> Открыть карту
            </Link>
          </div>
        </div>
        <figure className="relative overflow-hidden rounded-2xl border border-white/15 shadow-[0_20px_50px_rgb(0_0_0/0.35)]">
          <Image
            src={road}
            alt="Асфальтовая дорога с несколькими выбоинами, найденные ИИ повреждения обведены рамками"
            className="aspect-[3/2] h-auto w-full object-cover"
            sizes="(min-width: 80rem) 36rem, 100vw"
            preload
          />
          {BOXES.map((b, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="det-box absolute rounded border-2 border-gold shadow-[0_0_0_1px_rgb(0_0_0/0.4),0_0_16px_rgb(242_183_5/0.55)]"
              style={{ left: `${b.left}%`, top: `${b.top}%`, width: `${b.width}%`, height: `${b.height}%`, animationDelay: `${0.3 + i * 0.12}s` }}
            >
              <i className="absolute -top-5 -left-0.5 rounded-t rounded-br bg-gold px-1.5 py-px text-[0.6875rem] font-bold whitespace-nowrap text-[#1a1300] not-italic">
                {b.label}
              </i>
            </span>
          ))}
          <figcaption className="absolute right-2 bottom-2 rounded-md bg-navy/85 px-2 py-1 text-xs font-semibold">
            Пример разметки ИИ
          </figcaption>
        </figure>
      </section>

      <StatsOverview />
      <p className="mt-3 text-sm text-muted">
        Демо-данные на {fmtDay(DEMO_TODAY)}: дефекты придуманы для учебного проекта и не являются реальными записями
        городских служб.
      </p>

      <div className="mt-8 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        <section aria-labelledby="how-title">
          <h2 id="how-title" className="mb-4">
            Как это работает
          </h2>
          <ol className="stagger grid gap-3 md:grid-cols-2">
            {STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-3 rounded-card border border-line bg-surface p-4 shadow-card">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                  <Icon name={s.icon} />
                </span>
                <div>
                  <h3>
                    <span className="text-muted">{i + 1}.</span> {s.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <RecentEvents />
      </div>
    </>
  );
}
