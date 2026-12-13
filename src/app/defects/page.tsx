import type { Metadata } from "next";
import { Suspense } from "react";
import { DefectCatalogueFromUrl } from "@/components/DefectCatalogue";
import { PageHero } from "@/components/PageHero";
import { CITY } from "@/data/defects";

export const metadata: Metadata = { title: "Каталог дефектов" };

export default function DefectsPage() {
  return (
    <>
      <PageHero
        eyebrow={`${CITY.name} · реестр`}
        title="Каталог дефектов"
        lead="Поиск, фильтры и сортировка. Откройте карточку, чтобы назначить бригаду и срок или добавить дефект в список наблюдения."
      />
      {/* useSearchParams needs a Suspense boundary so the page can still be prerendered */}
      <Suspense
        fallback={<p className="relative -mt-14 rounded-card border border-line bg-surface p-6 text-muted shadow-card">Загрузка каталога…</p>}
      >
        <DefectCatalogueFromUrl />
      </Suspense>
    </>
  );
}
