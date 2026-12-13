import { CATEGORIES, CATEGORY_NAMES, SEVERITIES, SEVERITY_NAMES, STATUSES, STATUS_NAMES, type Category, type Severity, type Status } from "@/data/defects";
import { fieldClass, labelClass } from "@/lib/ui";
import { Icon } from "./Icon";

export type SortKey = "newest" | "oldest" | "severity_desc" | "severity_asc";

export interface FilterState {
  query: string;
  category: Category | "";
  status: Status | "";
  severity: Severity | 0;
  sort: SortKey;
  onlyFavorites: boolean;
}

export const EMPTY_FILTERS: FilterState = { query: "", category: "", status: "", severity: 0, sort: "newest", onlyFavorites: false };

interface DefectFiltersProps {
  value: FilterState;
  onChange: (next: FilterState) => void;
  favoritesCount: number;
}

export function DefectFilters({ value, onChange, favoritesCount }: DefectFiltersProps) {
  const set = <K extends keyof FilterState>(key: K, v: FilterState[K]) => onChange({ ...value, [key]: v });

  return (
    <form
      role="search"
      aria-label="Поиск и фильтры дефектов"
      onSubmit={(e) => e.preventDefault()}
      className="grid gap-3 rounded-card border border-line bg-surface p-4 shadow-card md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr]"
    >
      <div className="md:col-span-2 lg:col-span-1">
        <label htmlFor="f-query" className={labelClass}>
          Поиск
        </label>
        <div className="relative">
          <Icon name="search" size={18} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted" />
          <input
            id="f-query"
            type="search"
            value={value.query}
            onChange={(e) => set("query", e.target.value)}
            placeholder="Адрес, номер или комментарий"
            className={`${fieldClass} pl-10`}
          />
        </div>
      </div>
      <div>
        <label htmlFor="f-category" className={labelClass}>
          Категория
        </label>
        <select id="f-category" value={value.category} onChange={(e) => set("category", e.target.value as Category | "")} className={fieldClass}>
          <option value="">Все категории</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {CATEGORY_NAMES[c]}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="f-status" className={labelClass}>
          Статус
        </label>
        <select id="f-status" value={value.status} onChange={(e) => set("status", e.target.value as Status | "")} className={fieldClass}>
          <option value="">Все статусы</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {STATUS_NAMES[s]}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="f-severity" className={labelClass}>
          Серьёзность
        </label>
        <select id="f-severity" value={value.severity} onChange={(e) => set("severity", Number(e.target.value) as Severity | 0)} className={fieldClass}>
          <option value={0}>Любая</option>
          {SEVERITIES.map((s) => (
            <option key={s} value={s}>
              {s} — {SEVERITY_NAMES[s]}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="f-sort" className={labelClass}>
          Сортировка
        </label>
        <select id="f-sort" value={value.sort} onChange={(e) => set("sort", e.target.value as SortKey)} className={fieldClass}>
          <option value="newest">Сначала новые</option>
          <option value="oldest">Сначала старые</option>
          <option value="severity_desc">Серьёзность: по убыванию</option>
          <option value="severity_asc">Серьёзность: по возрастанию</option>
        </select>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 md:col-span-2 lg:col-span-5">
        <label htmlFor="f-fav" className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium">
          <input
            id="f-fav"
            type="checkbox"
            checked={value.onlyFavorites}
            onChange={(e) => set("onlyFavorites", e.target.checked)}
            className="size-5 accent-primary"
          />
          Только в наблюдении ({favoritesCount})
        </label>
        <button
          type="button"
          onClick={() => onChange(EMPTY_FILTERS)}
          className="rounded-ctl px-2 py-1 text-sm font-semibold text-primary underline-offset-4 hover:underline"
        >
          Сбросить фильтры
        </button>
      </div>
    </form>
  );
}
