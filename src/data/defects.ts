// Demo data model for SmartCity.AI (frontend-only version).
// All records below are invented demo data, not real city records.

export type Category = "pothole" | "alligator" | "long_crack" | "trans_crack" | "crack" | "other";
export type Status = "new" | "assigned" | "in_progress" | "review" | "closed";
export type Severity = 1 | 2 | 3 | 4 | 5;

export interface Defect {
  id: number;
  category: Category;
  severity: Severity;
  status: Status;
  address: string;
  lat: number;
  lng: number;
  createdAt: string; // YYYY-MM-DD
  reportedBy: string;
  comment: string;
  aiDetected: boolean; // false = AI did not recognise it, a person chose the type
  brigade?: string;
  dueDate?: string; // YYYY-MM-DD
  assignedAt?: string;
  closedAt?: string;
  photoUrl?: string; // set for defects added on /new; seed data uses the category photos
}

export const CITY = { name: "Петропавловск", region: "Северо-Казахстанская область", center: [54.8753, 69.1628] as [number, number] };

// Fixed "today" of the demo dataset, so overdue counts are stable and SSR = client render.
export const DEMO_TODAY = "2026-12-10";

export const CATEGORY_NAMES: Record<Category, string> = {
  pothole: "Выбоина",
  alligator: "Сетка трещин",
  long_crack: "Продольная трещина",
  trans_crack: "Поперечная трещина",
  crack: "Трещина",
  other: "Прочее (люк, заплатка)",
};

export const STATUS_NAMES: Record<Status, string> = {
  new: "Новый",
  assigned: "Назначен",
  in_progress: "В работе",
  review: "На проверке",
  closed: "Закрыт",
};

export const SEVERITY_NAMES: Record<Severity, string> = {
  1: "Незначительный",
  2: "Низкий",
  3: "Средний",
  4: "Высокий",
  5: "Критический",
};

export const SEVERITY_COLORS: Record<Severity, string> = {
  1: "#2e9e5b",
  2: "#8db83a",
  3: "#e3a21a",
  4: "#e2661d",
  5: "#c8312b",
};

export const BRIGADES = ["Бригада №1", "Бригада №2", "Бригада №3"] as const;

export const CATEGORIES = Object.keys(CATEGORY_NAMES) as Category[];
export const STATUSES = Object.keys(STATUS_NAMES) as Status[];
export const SEVERITIES: Severity[] = [1, 2, 3, 4, 5];

export const isOverdue = (d: Defect) => !!d.dueDate && d.status !== "closed" && d.dueDate < DEMO_TODAY;

/** "2026-12-14" -> "14.12.2026" (string math: no Date, so server and client render the same) */
export const fmtDay = (iso?: string) => (iso ? iso.split("-").reverse().join(".") : "");

export function addDays(iso: string, days: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

export const SEED_DEFECTS: Defect[] = [
  { id: 1, category: "pothole", severity: 5, status: "in_progress", address: "ул. Конституции Казахстана, 28", lat: 54.8721, lng: 69.1452, createdAt: "2026-11-27", reportedBy: "Инспектор Петров", comment: "Глубокая выбоина на правой полосе, около 12 см.", aiDetected: true, brigade: "Бригада №1", dueDate: "2026-12-04", assignedAt: "2026-11-28" },
  { id: 2, category: "alligator", severity: 3, status: "new", address: "ул. Интернациональная, 54", lat: 54.8782, lng: 69.1551, createdAt: "2026-12-08", reportedBy: "Инспектор Петров", comment: "Сетка трещин у пешеходного перехода.", aiDetected: true },
  { id: 3, category: "long_crack", severity: 2, status: "assigned", address: "ул. Жамбыла, 112", lat: 54.8695, lng: 69.1713, createdAt: "2026-12-05", reportedBy: "Инспектор Ахметова", comment: "", aiDetected: true, brigade: "Бригада №2", dueDate: "2026-12-14", assignedAt: "2026-12-06" },
  { id: 4, category: "pothole", severity: 4, status: "assigned", address: "ул. Букетова, 31", lat: 54.8836, lng: 69.1634, createdAt: "2026-12-01", reportedBy: "Инспектор Петров", comment: "Выбоина у остановки, скапливается вода.", aiDetected: true, brigade: "Бригада №3", dueDate: "2026-12-07", assignedAt: "2026-12-02" },
  { id: 5, category: "trans_crack", severity: 2, status: "closed", address: "ул. Абая, 77", lat: 54.8749, lng: 69.1376, createdAt: "2026-11-16", reportedBy: "Инспектор Ахметова", comment: "", aiDetected: true, brigade: "Бригада №1", dueDate: "2026-11-23", assignedAt: "2026-11-17", closedAt: "2026-11-21" },
  { id: 6, category: "other", severity: 3, status: "new", address: "ул. Пушкина, 15", lat: 54.8668, lng: 69.1587, createdAt: "2026-12-09", reportedBy: "Руководитель Смирнова", comment: "Просадка у бордюра, залита водой. ИИ не распознал — тип выбран вручную.", aiDetected: false },
  { id: 7, category: "crack", severity: 1, status: "review", address: "ул. Ауэзова, 140", lat: 54.8903, lng: 69.1495, createdAt: "2026-11-24", reportedBy: "Инспектор Петров", comment: "", aiDetected: true, brigade: "Бригада №2", dueDate: "2026-12-08", assignedAt: "2026-11-25" },
  { id: 8, category: "pothole", severity: 5, status: "new", address: "ул. Мира, 2", lat: 54.8617, lng: 69.1802, createdAt: "2026-12-10", reportedBy: "Инспектор Ахметова", comment: "Несколько выбоин подряд на въезде во двор.", aiDetected: true },
  { id: 9, category: "alligator", severity: 4, status: "in_progress", address: "ул. Жумабаева, 96", lat: 54.8806, lng: 69.1789, createdAt: "2026-11-29", reportedBy: "Инспектор Петров", comment: "", aiDetected: true, brigade: "Бригада №3", dueDate: "2026-12-12", assignedAt: "2026-11-30" },
  { id: 10, category: "other", severity: 2, status: "closed", address: "ул. Победы, 41", lat: 54.8724, lng: 69.1925, createdAt: "2026-11-11", reportedBy: "Инспектор Ахметова", comment: "Люк ниже уровня покрытия.", aiDetected: false, brigade: "Бригада №2", dueDate: "2026-11-18", assignedAt: "2026-11-12", closedAt: "2026-11-17" },
  { id: 11, category: "long_crack", severity: 3, status: "new", address: "ул. Сутюшева, 58", lat: 54.8857, lng: 69.1392, createdAt: "2026-12-07", reportedBy: "Инспектор Петров", comment: "", aiDetected: true },
  { id: 12, category: "pothole", severity: 3, status: "review", address: "ул. Шажимбаева, 19", lat: 54.8641, lng: 69.1491, createdAt: "2026-11-28", reportedBy: "Инспектор Ахметова", comment: "Заделана, ждёт приёмки.", aiDetected: true, brigade: "Бригада №1", dueDate: "2026-12-06", assignedAt: "2026-11-29" },
];
