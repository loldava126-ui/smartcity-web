import { SEVERITY_NAMES, STATUS_NAMES, type Severity, type Status } from "@/data/defects";

const SEV_CLASS: Record<Severity, string> = {
  1: "bg-sev-1 text-ink",
  2: "bg-sev-2 text-ink",
  3: "bg-sev-3 text-ink",
  4: "bg-sev-4 text-ink",
  5: "bg-sev-5 text-white",
};

interface SeverityBadgeProps {
  severity: Severity;
  withText?: boolean;
}

/** Square with the 1–5 level; the colour is never the only carrier: the number and a label are always there. */
export function SeverityBadge({ severity, withText = false }: SeverityBadgeProps) {
  return (
    <span className="inline-flex items-center gap-2">
      <span
        className={`inline-grid size-7 shrink-0 place-items-center rounded-lg text-sm font-bold ${SEV_CLASS[severity]}`}
        title={`Серьёзность: ${SEVERITY_NAMES[severity]}`}
      >
        {severity}
        <span className="sr-only"> из 5 — {SEVERITY_NAMES[severity]}</span>
      </span>
      {withText && <span className="text-sm text-muted">{SEVERITY_NAMES[severity]}</span>}
    </span>
  );
}

const STATUS_CLASS: Record<Status, string> = {
  new: "bg-primary-soft text-primary",
  assigned: "bg-violet-soft text-violet",
  in_progress: "bg-warn-soft text-warn",
  review: "bg-teal-soft text-teal",
  closed: "bg-ok-soft text-ok",
};

interface StatusBadgeProps {
  status: Status;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.8125rem] font-semibold whitespace-nowrap before:size-[7px] before:rounded-full before:bg-current ${STATUS_CLASS[status]}`}
    >
      {STATUS_NAMES[status]}
    </span>
  );
}

export function OverdueBadge() {
  return (
    <span className="inline-flex items-center rounded-full bg-danger-soft px-2.5 py-0.5 text-[0.8125rem] font-semibold whitespace-nowrap text-danger">
      Просрочен
    </span>
  );
}
