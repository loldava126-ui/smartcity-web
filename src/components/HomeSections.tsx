"use client";

import Link from "next/link";
import { useDefects } from "@/context/DefectsContext";
import { CATEGORY_NAMES, STATUSES, STATUS_NAMES, fmtDay, isOverdue, type Status } from "@/data/defects";
import { StatCard } from "./StatCard";
import { Icon, type IconName } from "./Icon";

const STATUS_LOOK: Record<Status, { color: string; icon: IconName }> = {
  new: { color: "var(--primary)", icon: "alert" },
  assigned: { color: "var(--violet)", icon: "tasks" },
  in_progress: { color: "var(--warn)", icon: "tool" },
  review: { color: "var(--teal)", icon: "eye" },
  closed: { color: "var(--ok)", icon: "check" },
};

export function StatsOverview() {
  const { defects } = useDefects();
  const overdue = defects.filter(isOverdue).length;
  return (
    <section aria-labelledby="stats-title" className="relative -mt-14">
      <h2 id="stats-title" className="sr-only">
        Дефекты по статусам
      </h2>
      <div className="stagger grid grid-cols-2 gap-2.5 md:grid-cols-3 md:gap-3.5 lg:grid-cols-6">
        {STATUSES.map((s) => (
          <StatCard
            key={s}
            label={STATUS_NAMES[s]}
            value={defects.filter((d) => d.status === s).length}
            color={STATUS_LOOK[s].color}
            icon={STATUS_LOOK[s].icon}
          />
        ))}
        <StatCard label="Просрочено" value={overdue} color="var(--danger)" icon="clock" alert />
      </div>
    </section>
  );
}

interface FeedEvent {
  key: string;
  at: string;
  id: number;
  icon: IconName;
  color: string;
  text: string;
}

export function RecentEvents() {
  const { defects } = useDefects();
  const events: FeedEvent[] = [];
  for (const d of defects) {
    const cat = CATEGORY_NAMES[d.category];
    events.push({ key: `c${d.id}`, at: d.createdAt, id: d.id, icon: "camera", color: "var(--primary)", text: `${d.reportedBy} зафиксировал(а): ${cat}` });
    if (d.assignedAt && d.brigade)
      events.push({ key: `a${d.id}`, at: d.assignedAt, id: d.id, icon: "tasks", color: "var(--violet)", text: `Назначено: ${d.brigade}` });
    if (d.closedAt) events.push({ key: `z${d.id}`, at: d.closedAt, id: d.id, icon: "check", color: "var(--ok)", text: "Работа принята" });
  }
  events.sort((a, b) => (a.at < b.at ? 1 : a.at > b.at ? -1 : b.id - a.id));

  return (
    <section aria-labelledby="events-title" className="rounded-card border border-line bg-surface p-4 shadow-card md:p-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 id="events-title">Последние события</h2>
        <Link href="/defects" className="rounded-ctl text-sm font-semibold underline-offset-4 hover:underline">
          Все дефекты
        </Link>
      </div>
      <ol className="grid gap-0.5">
        {events.slice(0, 7).map((e) => (
          <li key={e.key} className="flex items-start gap-3 rounded-ctl p-2 text-sm transition-colors hover:bg-surface-2">
            <span
              className="grid size-8 shrink-0 place-items-center rounded-[0.55rem] bg-[color-mix(in_srgb,var(--c)_12%,var(--surface))] text-[var(--c)]"
              style={{ ["--c" as string]: e.color }}
            >
              <Icon name={e.icon} size={16} />
            </span>
            <span>
              <b className="font-medium">{e.text}</b> <span className="text-muted">· №{e.id}</span>
              <time dateTime={e.at} className="block text-xs text-muted">
                {fmtDay(e.at)}
              </time>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
