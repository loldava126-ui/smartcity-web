"use client";

import dynamic from "next/dynamic";
import { useDefects } from "@/context/DefectsContext";
import { CATEGORY_NAMES, SEVERITIES, SEVERITY_COLORS, SEVERITY_NAMES, STATUS_NAMES } from "@/data/defects";
import { SeverityBadge } from "./Badges";

const DefectsMap = dynamic(() => import("./DefectsMap"), {
  ssr: false,
  loading: () => <p className="grid size-full place-items-center text-muted">Загрузка карты…</p>,
});

export function MapSection() {
  const { defects } = useDefects();
  const sorted = [...defects].sort((a, b) => b.severity - a.severity || b.id - a.id);

  return (
    <div className="relative -mt-14 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <section aria-labelledby="map-title" className="grid min-w-0 grid-cols-1 gap-3 rounded-card border border-line bg-surface p-3 shadow-card">
        <h2 id="map-title" className="sr-only">
          Карта
        </h2>
        <div
          className="isolate h-[60vh] min-h-80 overflow-hidden rounded-ctl md:h-[34rem]"
          role="region"
          aria-label="Интерактивная карта дефектов (тот же список — рядом)"
        >
          <DefectsMap defects={defects} />
        </div>
        <div aria-label="Легенда: цвет метки — серьёзность" role="group" className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
          <b className="w-full text-xs tracking-[0.06em] text-muted uppercase md:w-auto">Серьёзность</b>
          {SEVERITIES.map((s) => (
            <span key={s} className="inline-flex items-center gap-1.5">
              <i className="inline-block size-3 rounded-full ring-2 ring-white" style={{ background: SEVERITY_COLORS[s] }} aria-hidden="true" />
              {s} — {SEVERITY_NAMES[s]}
            </span>
          ))}
          <span className="text-muted">Бледная метка — дефект закрыт</span>
        </div>
      </section>

      <section aria-labelledby="list-title" className="min-w-0 rounded-card border border-line bg-surface p-4 shadow-card">
        <h2 id="list-title" className="mb-3">
          Объекты на карте ({defects.length})
        </h2>
        <ul className="grid max-h-[34rem] grid-cols-1 gap-1 overflow-y-auto">
          {sorted.map((d) => (
            <li key={d.id} className="flex items-center gap-3 rounded-ctl p-2 text-sm transition-colors hover:bg-surface-2">
              <SeverityBadge severity={d.severity} />
              <div className="min-w-0 flex-1">
                <b className="block font-semibold">
                  №{d.id} · {CATEGORY_NAMES[d.category]}
                </b>
                <span className="block truncate text-muted">{d.address}</span>
              </div>
              <span className="text-xs whitespace-nowrap text-muted">{STATUS_NAMES[d.status]}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
