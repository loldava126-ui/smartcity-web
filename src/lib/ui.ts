// Shared Tailwind class strings for form controls and buttons.
export const fieldClass =
  "w-full rounded-ctl border border-line-strong bg-white px-3.5 py-2.5 text-ink transition hover:border-primary focus-visible:border-primary focus-visible:shadow-[0_0_0_4px_var(--primary-soft)] aria-[invalid=true]:border-danger";

export const labelClass = "mb-1.5 block text-sm font-semibold";

export const errorClass = "mt-1.5 flex items-center gap-1.5 text-sm font-medium text-danger";

export const btnPrimary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-ctl border border-primary bg-primary px-5 font-semibold text-white transition hover:bg-primary-hover hover:shadow-[0_6px_18px_rgb(11_92_173/0.3)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60";

export const btnGhost =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-ctl border border-line-strong bg-white px-4 font-semibold text-primary transition hover:bg-primary-soft active:scale-[0.98]";
