import { Icon } from "./Icon";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto flex max-w-[77.5rem] flex-col gap-3 px-4 py-6 text-sm text-muted md:flex-row md:items-center md:justify-between md:px-5">
        <p>
          <b className="font-semibold text-ink">SmartCity.AI — учебный проект</b>. Все дефекты на сайте — демо-данные,
          а не реальные записи городских служб.
        </p>
        <a
          href="https://github.com/loldava126-ui/smartcity-web"
          className="inline-flex items-center gap-2 self-start rounded-ctl px-2 py-1 font-medium underline-offset-4 hover:underline md:self-auto"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon name="github" size={18} />
          GitHub
        </a>
      </div>
    </footer>
  );
}
