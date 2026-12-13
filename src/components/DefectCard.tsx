import { CATEGORY_NAMES, SEVERITY_COLORS, fmtDay, isOverdue, type Defect } from "@/data/defects";
import { OverdueBadge, SeverityBadge, StatusBadge } from "./Badges";
import { DefectImage } from "./DefectIllustration";
import { Icon } from "./Icon";

interface DefectCardProps {
  defect: Defect;
  isFavorite: boolean;
  onOpen: (id: number) => void;
  onToggleFavorite: (id: number) => void;
}

export function DefectCard({ defect: d, isFavorite, onOpen, onToggleFavorite }: DefectCardProps) {
  const title = CATEGORY_NAMES[d.category];
  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded-card border border-line bg-surface shadow-card transition duration-300 hover:-translate-y-0.5 hover:shadow-lift"
      style={{ borderTop: `4px solid ${SEVERITY_COLORS[d.severity]}` }}
    >
      <div className="aspect-[16/10] overflow-hidden bg-bg">
        <DefectImage
          category={d.category}
          photoUrl={d.photoUrl}
          address={d.address}
          className="block size-full transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="flex items-center gap-2">
            <SeverityBadge severity={d.severity} />
            <span>
              {title} <span className="text-sm font-normal text-muted">№{d.id}</span>
            </span>
          </h3>
          <button
            type="button"
            onClick={() => onToggleFavorite(d.id)}
            aria-pressed={isFavorite}
            aria-label={`${isFavorite ? "Убрать из наблюдения" : "В наблюдение"}: дефект №${d.id}`}
            title={isFavorite ? "Убрать из наблюдения" : "Добавить в наблюдение"}
            className={`grid size-10 shrink-0 place-items-center rounded-ctl border transition hover:bg-gold/15 ${
              isFavorite ? "border-gold-strong bg-gold/15 text-[#7a5a00]" : "border-line-strong text-muted"
            }`}
          >
            <Icon name="star" filled={isFavorite} />
          </button>
        </div>
        <p className="flex items-center gap-1.5 text-sm text-muted">
          <Icon name="pin" size={15} /> {d.address}
        </p>
        <div className="flex flex-wrap items-center gap-1.5">
          <StatusBadge status={d.status} />
          {isOverdue(d) && <OverdueBadge />}
          {!d.aiDetected && (
            <span className="rounded-full bg-surface-2 px-2.5 py-0.5 text-[0.8125rem] font-medium text-muted">
              Тип выбран вручную
            </span>
          )}
        </div>
        <p className="text-sm text-muted">
          <time dateTime={d.createdAt}>{fmtDay(d.createdAt)}</time>
          {d.brigade && ` · ${d.brigade}${d.dueDate ? `, до ${fmtDay(d.dueDate)}` : ""}`}
        </p>
        <button
          type="button"
          onClick={() => onOpen(d.id)}
          className="mt-auto inline-flex min-h-11 items-center justify-center gap-2 rounded-ctl border border-line-strong bg-white px-4 font-semibold text-primary transition hover:border-primary hover:bg-primary-soft"
        >
          Подробнее <span className="sr-only">о дефекте №{d.id}</span>
        </button>
      </div>
    </article>
  );
}
