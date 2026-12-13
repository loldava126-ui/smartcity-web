"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { BRIGADES, CATEGORY_NAMES, DEMO_TODAY, SEVERITY_NAMES, STATUS_NAMES, addDays, fmtDay, isOverdue, type Defect } from "@/data/defects";
import { btnPrimary, errorClass, fieldClass, labelClass } from "@/lib/ui";
import { OverdueBadge, SeverityBadge, StatusBadge } from "./Badges";
import { DefectImage } from "./DefectIllustration";
import { Icon } from "./Icon";

interface DefectModalProps {
  defect: Defect;
  isFavorite: boolean;
  onClose: () => void;
  onToggleFavorite: (id: number) => void;
  onAssign: (id: number, brigade: string, dueDate: string) => void;
}

/**
 * Native <dialog> opened with showModal(): the rest of the page becomes inert (focus stays inside),
 * Esc closes it, and focus goes back to the button that opened it.
 */
export function DefectModal({ defect: d, isFavorite, onClose, onToggleFavorite, onAssign }: DefectModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement as HTMLElement | null;
    dialog?.showModal();
    return () => {
      dialog?.close();
      opener?.focus();
    };
  }, []);

  const titleId = `defect-${d.id}-title`;
  return (
    <dialog
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      // ignore a stale close event (React dev re-runs effects: close + showModal again)
      onClose={() => !ref.current?.open && onClose()}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-3xl overflow-y-auto rounded-card border-0 bg-surface p-0 text-ink shadow-lift"
    >
      <article>
        <header className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-line bg-surface px-4 py-3 md:px-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.08em] text-primary uppercase">Дефект №{d.id}</p>
            <h2 id={titleId}>{CATEGORY_NAMES[d.category]}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
            className="grid size-10 shrink-0 place-items-center rounded-ctl border border-line-strong text-ink transition hover:bg-surface-2"
          >
            <Icon name="close" />
          </button>
        </header>

        <div className="grid gap-5 p-4 md:grid-cols-[1.2fr_1fr] md:p-6">
          <div className="grid content-start gap-4">
            <div className="aspect-[16/10] overflow-hidden rounded-card bg-bg">
              <DefectImage category={d.category} photoUrl={d.photoUrl} address={d.address} className="block size-full" />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge status={d.status} />
              {isOverdue(d) && <OverdueBadge />}
              <SeverityBadge severity={d.severity} withText />
            </div>
            <dl className="grid grid-cols-[max-content_1fr] gap-x-4 gap-y-2 text-[0.9375rem]">
              <dt className="text-muted">Адрес</dt>
              <dd className="font-medium">{d.address}</dd>
              <dt className="text-muted">Координаты</dt>
              <dd className="font-medium tabular-nums">
                {d.lat.toFixed(4)}, {d.lng.toFixed(4)}
              </dd>
              <dt className="text-muted">Зафиксирован</dt>
              <dd className="font-medium">
                {fmtDay(d.createdAt)}, {d.reportedBy}
              </dd>
              <dt className="text-muted">ИИ</dt>
              <dd className="font-medium">{d.aiDetected ? "Дефект распознан" : "Не распознан, тип выбран вручную"}</dd>
              {d.brigade && (
                <>
                  <dt className="text-muted">Бригада</dt>
                  <dd className="font-medium">
                    {d.brigade}, срок до {fmtDay(d.dueDate)}
                  </dd>
                </>
              )}
              {d.comment && (
                <>
                  <dt className="text-muted">Комментарий</dt>
                  <dd className="font-medium">{d.comment}</dd>
                </>
              )}
            </dl>
            <button
              type="button"
              onClick={() => onToggleFavorite(d.id)}
              aria-pressed={isFavorite}
              className={`inline-flex min-h-11 items-center justify-center gap-2 justify-self-start rounded-ctl border px-4 font-semibold transition hover:bg-gold/15 ${
                isFavorite ? "border-gold-strong bg-gold/15 text-[#7a5a00]" : "border-line-strong text-ink"
              }`}
            >
              <Icon name="star" filled={isFavorite} className="text-[#b08300]" />
              {isFavorite ? "В списке наблюдения" : "Добавить в наблюдение"}
            </button>
          </div>

          <div className="grid content-start gap-4">
            {d.status === "new" || d.status === "assigned" ? (
              <AssignForm defect={d} onAssign={onAssign} />
            ) : (
              <section className="rounded-card bg-surface-2 p-4 text-sm text-muted">
                <h3 className="mb-1 text-ink">Назначение бригады</h3>
                Бригада уже приступила к работе — переназначение недоступно в статусе «{STATUS_NAMES[d.status]}».
              </section>
            )}
            <p className="text-xs text-muted">
              Уровень {d.severity} из 5 — {SEVERITY_NAMES[d.severity].toLowerCase()}.
            </p>
          </div>
        </div>
      </article>
    </dialog>
  );
}

interface AssignFormProps {
  defect: Defect;
  onAssign: (id: number, brigade: string, dueDate: string) => void;
}

type AssignErrors = Partial<Record<"brigade" | "due", string>>;

function AssignForm({ defect: d, onAssign }: AssignFormProps) {
  const [brigade, setBrigade] = useState(d.brigade ?? "");
  const [due, setDue] = useState(d.dueDate && d.dueDate >= DEMO_TODAY ? d.dueDate : addDays(DEMO_TODAY, 3));
  const [errors, setErrors] = useState<AssignErrors>({});
  const [done, setDone] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: AssignErrors = {};
    if (!brigade) next.brigade = "Выберите бригаду";
    if (!due) next.due = "Укажите срок устранения";
    else if (due < DEMO_TODAY) next.due = `Срок не может быть раньше ${fmtDay(DEMO_TODAY)}`;
    setErrors(next);
    if (Object.keys(next).length) {
      setDone("");
      return;
    }
    onAssign(d.id, brigade, due);
    setDone(`${brigade} назначена, срок до ${fmtDay(due)}.`);
  };

  const fid = `assign-${d.id}`;
  return (
    <form onSubmit={submit} noValidate aria-labelledby={`${fid}-title`} className="grid gap-3 rounded-card border border-line p-4">
      <h3 id={`${fid}-title`}>{d.status === "new" ? "Назначить бригаду" : "Переназначить бригаду"}</h3>
      <div>
        <label htmlFor={`${fid}-brigade`} className={labelClass}>
          Бригада
        </label>
        <select
          id={`${fid}-brigade`}
          value={brigade}
          onChange={(e) => setBrigade(e.target.value)}
          aria-invalid={!!errors.brigade}
          aria-describedby={errors.brigade ? `${fid}-brigade-err` : undefined}
          className={fieldClass}
        >
          <option value="">— выберите —</option>
          {BRIGADES.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
        {errors.brigade && (
          <p id={`${fid}-brigade-err`} className={errorClass}>
            <Icon name="alert" size={16} /> {errors.brigade}
          </p>
        )}
      </div>
      <div>
        <label htmlFor={`${fid}-due`} className={labelClass}>
          Срок устранения
        </label>
        <input
          id={`${fid}-due`}
          type="date"
          min={DEMO_TODAY}
          value={due}
          onChange={(e) => setDue(e.target.value)}
          aria-invalid={!!errors.due}
          aria-describedby={errors.due ? `${fid}-due-err` : undefined}
          className={fieldClass}
        />
        {errors.due && (
          <p id={`${fid}-due-err`} className={errorClass}>
            <Icon name="alert" size={16} /> {errors.due}
          </p>
        )}
      </div>
      <button type="submit" className={btnPrimary}>
        <Icon name="tasks" /> Назначить
      </button>
      <p role="status" className="text-sm font-medium text-ok empty:hidden">
        {done}
      </p>
    </form>
  );
}
