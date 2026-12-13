import type { ReactNode } from "react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  lead?: ReactNode;
  children?: ReactNode;
}

/** Full-bleed navy band with the page h1, as in the original SmartCity.AI screens. */
export function PageHero({ eyebrow, title, lead, children }: PageHeroProps) {
  return (
    <section className="hero-bg on-dark relative -mx-4 px-4 pt-7 pb-20 text-white md:-mx-5 md:rounded-b-[1.25rem] md:px-8 md:pt-9 md:pb-24">
      <div className="flex flex-wrap items-end justify-between gap-5" style={{ animation: "fade-up .5s var(--ease) both" }}>
        <div className="max-w-2xl">
          <p className="mb-2 text-xs font-semibold tracking-[0.08em] text-sky uppercase">{eyebrow}</p>
          <h1>{title}</h1>
          {lead && <p className="mt-2 text-white/80">{lead}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
