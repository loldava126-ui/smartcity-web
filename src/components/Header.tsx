"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useDefects } from "@/context/DefectsContext";
import { Icon, type IconName } from "./Icon";

interface NavItem {
  href: string;
  label: string;
  icon: IconName;
}

const NAV: NavItem[] = [
  { href: "/", label: "Обзор", icon: "grid" },
  { href: "/defects", label: "Дефекты", icon: "tasks" },
  { href: "/new", label: "Новый дефект", icon: "camera" },
  { href: "/map", label: "Карта", icon: "map" },
];

export function Header() {
  const pathname = usePathname();
  const { favorites } = useDefects();
  const [open, setOpen] = useState(false);

  return (
    <header className="on-dark sticky top-0 z-[1000] bg-navy-3 text-white after:block after:h-[3px] after:bg-gradient-to-r after:from-sky after:via-gold after:to-sky">
      <div className="mx-auto flex h-14 max-w-[77.5rem] items-center gap-3 px-4 md:h-16 md:px-5">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3 rounded-ctl text-white no-underline"
          onClick={() => setOpen(false)}
        >
          <span className="grid size-10 place-items-center rounded-[0.7rem] bg-gradient-to-br from-sky to-[#0b6fb3] shadow-[0_4px_14px_rgb(0_175_202/0.35)]">
            <Icon name="road" size={22} />
          </span>
          <span className="leading-tight">
            <b className="block text-[1.0625rem]">SmartCity.AI</b>
            <small className="hidden text-xs text-white/70 lg:block">Петропавловск · мониторинг дорог</small>
          </span>
        </Link>

        <nav
          id="main-nav"
          aria-label="Основная навигация"
          className={`${open ? "block" : "hidden"} absolute inset-x-0 top-full border-t border-white/10 bg-navy-3 px-4 pb-4 shadow-lift md:static md:ml-4 md:block md:border-0 md:p-0 md:shadow-none`}
        >
          <ul className="flex flex-col gap-1 md:flex-row">
            {NAV.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-2 rounded-ctl px-3.5 py-2.5 font-medium whitespace-nowrap no-underline transition-colors hover:bg-white/10 hover:text-white md:py-2 ${
                      active ? "bg-white/15 text-white shadow-[inset_0_-2px_0_var(--sky)]" : "text-white/80"
                    }`}
                  >
                    <Icon name={item.icon} size={18} />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Link
            href="/defects?fav=1"
            className="flex items-center gap-1.5 rounded-ctl border border-white/40 px-2.5 py-2 text-sm font-semibold text-white no-underline transition-colors hover:bg-white/10"
            aria-label={`Список наблюдения: ${favorites.length}`}
            title="Список наблюдения"
          >
            <Icon name="star" size={18} filled={favorites.length > 0} className="text-gold" />
            <span aria-live="polite">{favorites.length}</span>
          </Link>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-ctl border border-white/40 text-white transition-colors hover:bg-white/10 md:hidden"
            aria-expanded={open}
            aria-controls="main-nav"
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
    </header>
  );
}
