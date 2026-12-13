import { Icon, type IconName } from "./Icon";

interface StatCardProps {
  label: string;
  value: number;
  icon: IconName;
  /** any CSS colour, used for the accent strip and icon */
  color: string;
  alert?: boolean;
}

export function StatCard({ label, value, icon, color, alert = false }: StatCardProps) {
  return (
    <article
      className="relative flex items-center gap-3 overflow-hidden rounded-card border border-line bg-surface p-3 shadow-card transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-lift md:gap-3.5 md:p-4"
      style={{ ["--c" as string]: color }}
    >
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[3px] bg-[var(--c)]" />
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[color-mix(in_srgb,var(--c)_12%,var(--surface))] text-[var(--c)] md:size-11">
        <Icon name={icon} />
      </span>
      <div className="flex min-w-0 flex-col">
        <h3 className="order-2 text-[0.8125rem] font-medium text-muted">{label}</h3>
        <p className={`text-2xl leading-tight font-bold tabular-nums md:text-[1.75rem] ${alert && value ? "text-danger" : ""}`}>
          {value}
        </p>
      </div>
    </article>
  );
}
