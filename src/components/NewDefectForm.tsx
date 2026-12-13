"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { useDefects } from "@/context/DefectsContext";
import { CATEGORIES, CATEGORY_NAMES, CITY, SEVERITIES, SEVERITY_COLORS, SEVERITY_NAMES, type Category, type Severity } from "@/data/defects";
import { btnGhost, btnPrimary, errorClass, fieldClass, labelClass } from "@/lib/ui";
import { Icon } from "./Icon";

interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
  conf: number;
}

interface Photo {
  url: string;
  alt: string;
  /** which simulated AI answer this photo gets */
  scenario: "found" | "not_found";
}

interface AiResult {
  found: boolean;
  boxes: Box[];
}

const SAMPLES: { id: string; label: string; photo: Photo }[] = [
  {
    id: "pothole",
    label: "Пример 1: выбоина",
    photo: { url: "/img/road.jpg", alt: "Асфальт с несколькими выбоинами", scenario: "found" },
  },
  {
    id: "water",
    label: "Пример 2: просадка в воде",
    photo: { url: "/samples/water.svg", alt: "Просадка у бордюра, полностью залитая водой (рисунок)", scenario: "not_found" },
  },
];

// Simulated detections for sample 1 (same boxes as the original demo on this photo).
const POTHOLE_BOXES: Box[] = [
  { left: 29, top: 17, width: 30, height: 18, conf: 0.79 },
  { left: 68, top: 36, width: 18, height: 9, conf: 0.72 },
  { left: 46, top: 43, width: 54, height: 56, conf: 0.35 },
];

type Field = "photo" | "address" | "category" | "severity" | "comment";
type Errors = Partial<Record<Field, string>>;

export function NewDefectForm() {
  const router = useRouter();
  const { addDefect, setPendingOpenId } = useDefects();
  const [photo, setPhoto] = useState<Photo | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [ai, setAi] = useState<AiResult | null>(null);
  const [address, setAddress] = useState("");
  const [category, setCategory] = useState<Category | "">("");
  const [severity, setSeverity] = useState<Severity | 0>(0);
  const [comment, setComment] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const clearErr = (f: Field) => setErrors((e) => ({ ...e, [f]: undefined }));

  const analyze = (p: Photo) => {
    clearTimeout(timer.current);
    setPhoto(p);
    setAi(null);
    setAnalyzing(true);
    setErrors({});
    // Demo: the answer is decided by the chosen photo, not by a real model.
    timer.current = setTimeout(() => {
      setAnalyzing(false);
      if (p.scenario === "found") {
        setAi({ found: true, boxes: POTHOLE_BOXES });
        setCategory("pothole");
        setSeverity(5); // pothole (4) + big area (+1) + 3 detections (+1), capped at 5 — rule of the original backend
      } else {
        setAi({ found: false, boxes: [] });
        setCategory("");
        setSeverity(0);
      }
    }, 1600);
  };

  const onFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setErrors((er) => ({ ...er, photo: "Нужен файл изображения (JPG, PNG, …)" }));
      return;
    }
    // shortcut: object URLs are never revoked; fine for a demo session
    analyze({ url: URL.createObjectURL(file), alt: `Загруженное фото: ${file.name}`, scenario: "not_found" });
  };

  const validate = (): Errors => {
    const e: Errors = {};
    if (!photo) e.photo = "Загрузите фото или выберите пример";
    else if (analyzing) e.photo = "Дождитесь окончания анализа";
    if (address.trim().length < 5) e.address = "Укажите адрес не короче 5 символов, например «ул. Абая, 10»";
    if (!category) e.category = "Выберите категорию дефекта";
    if (!severity) e.severity = "Укажите серьёзность от 1 до 5";
    if (ai && !ai.found && comment.trim().length < 10)
      e.comment = "ИИ не распознал дефект — опишите его (не короче 10 символов)";
    return e;
  };

  const submit = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    const first = (Object.keys(e) as Field[])[0];
    if (first) {
      ev.currentTarget.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
      return;
    }
    const n = address.length; // small deterministic offset so new points do not stack on one spot
    const id = addDefect({
      category: category as Category,
      severity: severity as Severity,
      address: address.trim(),
      lat: CITY.center[0] + ((n * 7) % 11 - 5) * 0.0016,
      lng: CITY.center[1] + ((n * 5) % 13 - 6) * 0.0022,
      reportedBy: "Руководитель (демо)",
      comment: comment.trim(),
      aiDetected: !!ai?.found,
      photoUrl: photo!.url,
    });
    setPendingOpenId(id);
    router.push("/defects");
  };

  const err = (f: Field) =>
    errors[f] ? (
      <p id={`${f}-err`} className={errorClass}>
        <Icon name="alert" size={16} /> {errors[f]}
      </p>
    ) : null;
  const a11y = (f: Field) => ({ "aria-invalid": !!errors[f], "aria-describedby": errors[f] ? `${f}-err` : undefined, "data-field": f });

  return (
    <form onSubmit={submit} noValidate className="relative -mt-14 grid gap-5 lg:grid-cols-2" aria-label="Новый дефект">
      <section aria-labelledby="photo-title" className="grid content-start gap-4 rounded-card border border-line bg-surface p-4 shadow-card md:p-5">
        <h2 id="photo-title">1. Фото и анализ ИИ</h2>
        <p className="flex gap-2 rounded-ctl border border-[#f3d9a8] bg-warn-soft p-3 text-sm text-warn">
          <Icon name="alert" size={18} className="mt-0.5" />
          <span>
            <b>Демо-режим:</b> анализ имитируется; в полной версии работает YOLOv8 на сервере.
          </span>
        </p>

        <div>
          <input id="photo" type="file" accept="image/*" onChange={onFile} className="peer sr-only" {...a11y("photo")} />
          <label
            htmlFor="photo"
            className="flex cursor-pointer flex-col items-center gap-2 rounded-card border-2 border-dashed border-line-strong p-6 text-center transition peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary hover:border-primary hover:bg-primary-soft"
          >
            <span className="grid size-14 place-items-center rounded-full bg-primary text-white shadow-[0_10px_24px_rgb(11_92_173/0.35)]">
              <Icon name="camera" size={28} />
            </span>
            <b>{photo ? "Выбрать другое фото" : "Загрузить фото дефекта"}</b>
            <span className="text-sm text-muted">JPG или PNG с телефона или компьютера</span>
          </label>
          {err("photo")}
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Демо-примеры">
          {SAMPLES.map((s) => (
            <button key={s.id} type="button" className={btnGhost} onClick={() => analyze(s.photo)}>
              <Icon name="ai" size={18} /> {s.label}
            </button>
          ))}
        </div>

        {photo && (
          <figure className={`relative overflow-hidden rounded-card bg-navy-3 ${analyzing ? "scanning" : ""}`}>
            {/* eslint-disable-next-line @next/next/no-img-element -- preview of a blob: URL from the file input */}
            <img src={photo.url} alt={photo.alt} className="block aspect-[3/2] w-full object-cover" />
            {ai?.boxes.map((b, i) => (
              <span
                key={i}
                className="det-box absolute rounded border-2 border-gold shadow-[0_0_0_1px_rgb(0_0_0/0.45),0_0_18px_rgb(242_183_5/0.45)]"
                style={{ left: `${b.left}%`, top: `${b.top}%`, width: `${b.width}%`, height: `${b.height}%`, animationDelay: `${0.15 + i * 0.12}s` }}
              >
                <i className="absolute -top-5 -left-0.5 rounded-t rounded-br bg-gold px-1.5 py-px text-[0.6875rem] font-bold whitespace-nowrap text-[#1a1300] not-italic">
                  Выбоина {Math.round(b.conf * 100)}%
                </i>
              </span>
            ))}
            <figcaption className="sr-only">
              {ai?.found ? `Найдено повреждений: ${ai.boxes.length}, выделены рамками` : "Предпросмотр фото"}
            </figcaption>
          </figure>
        )}

        <div role="status" aria-live="polite">
          {analyzing && (
            <p className="flex items-start gap-3 rounded-card border border-[#c6dbf2] bg-primary-soft p-3.5">
              <span className="mt-0.5 size-5 shrink-0 animate-spin rounded-full border-2 border-primary border-r-transparent" aria-hidden="true" />
              <span>
                <b className="block">ИИ сканирует фото…</b>Поиск выбоин, трещин и других повреждений
              </span>
            </p>
          )}
          {ai?.found && (
            <p className="flex items-start gap-3 rounded-card border border-[#c6dbf2] bg-primary-soft p-3.5">
              <Icon name="ai" className="mt-0.5 text-primary" />
              <span>
                <b className="block">ИИ обнаружил повреждений: {ai.boxes.length}</b>
                {ai.boxes.map((b) => `Выбоина — ${Math.round(b.conf * 100)}%`).join(", ")}. Тип и серьёзность заполнены — проверьте и сохраните.
              </span>
            </p>
          )}
          {ai && !ai.found && (
            <p className="flex items-start gap-3 rounded-card border border-[#f3d9a8] bg-warn-soft p-3.5 text-warn">
              <Icon name="alert" className="mt-0.5" />
              <span>
                <b className="block">ИИ: дефекты не распознаны</b>
                Выберите категорию и серьёзность вручную и опишите дефект в комментарии.
              </span>
            </p>
          )}
        </div>
      </section>

      <section aria-labelledby="card-title" className="grid content-start gap-4 rounded-card border border-line bg-surface p-4 shadow-card md:p-5">
        <h2 id="card-title">2. Карточка дефекта</h2>

        <div>
          <label htmlFor="address" className={labelClass}>
            Адрес
          </label>
          <input
            id="address"
            type="text"
            autoComplete="off"
            value={address}
            onChange={(e) => {
              setAddress(e.target.value);
              clearErr("address");
            }}
            placeholder="Например: ул. Конституции Казахстана, 28"
            className={fieldClass}
            {...a11y("address")}
          />
          {err("address")}
        </div>

        <div>
          <label htmlFor="category" className={labelClass}>
            Категория
          </label>
          <select id="category" value={category} onChange={(e) => {
              setCategory(e.target.value as Category | "");
              clearErr("category");
            }} className={fieldClass} {...a11y("category")}>
            <option value="">— выберите —</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {CATEGORY_NAMES[c]}
              </option>
            ))}
          </select>
          {err("category")}
        </div>

        <fieldset aria-describedby={errors.severity ? "severity-err" : undefined}>
          <legend className={labelClass}>
            Серьёзность {severity ? <span className="font-normal text-muted">— {SEVERITY_NAMES[severity]}</span> : null}
          </legend>
          <div className="grid grid-cols-5 gap-1.5">
            {SEVERITIES.map((n, i) => (
              <div key={n}>
                <input
                  id={`sev-${n}`}
                  type="radio"
                  name="severity"
                  value={n}
                  checked={severity === n}
                  onChange={() => {
                    setSeverity(n);
                    clearErr("severity");
                  }}
                  className="peer sr-only"
                  aria-describedby={errors.severity ? "severity-err" : undefined}
                  {...(i === 0 ? { "data-field": "severity" } : {})}
                />
                <label
                  htmlFor={`sev-${n}`}
                  className="block cursor-pointer rounded-ctl border border-line-strong bg-white py-2.5 text-center font-bold transition peer-checked:border-transparent peer-checked:bg-[var(--c)] peer-checked:shadow-md peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary hover:-translate-y-0.5 hover:border-primary"
                  style={{ ["--c" as string]: SEVERITY_COLORS[n], color: severity === n && n === 5 ? "#fff" : undefined }}
                >
                  {n}
                  <span className="sr-only"> — {SEVERITY_NAMES[n]}</span>
                </label>
              </div>
            ))}
          </div>
          {err("severity")}
        </fieldset>

        <div>
          <label htmlFor="comment" className={labelClass}>
            Комментарий {ai && !ai.found ? "(обязателен)" : "(необязательно)"}
          </label>
          <textarea
            id="comment"
            rows={3}
            maxLength={2000}
            value={comment}
            onChange={(e) => {
              setComment(e.target.value);
              clearErr("comment");
            }}
            placeholder="Например: глубина около 10 см, правая полоса"
            className={`${fieldClass} resize-y`}
            {...a11y("comment")}
          />
          {err("comment")}
        </div>

        <button type="submit" className={`${btnPrimary} min-h-14 text-[1.0625rem]`}>
          <Icon name="check" /> Сохранить дефект
        </button>
        {Object.values(errors).some(Boolean) && (
          <p role="alert" className="text-sm font-medium text-danger">
            Исправьте отмеченные поля.
          </p>
        )}
      </section>
    </form>
  );
}
