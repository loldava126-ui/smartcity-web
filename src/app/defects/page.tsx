import type { Metadata } from "next";
import { DefectCatalogue } from "@/components/DefectCatalogue";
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
      <DefectCatalogue />
    </>
  );
}
