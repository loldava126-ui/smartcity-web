import type { Metadata } from "next";
import { MapSection } from "@/components/MapSection";
import { PageHero } from "@/components/PageHero";
import { CITY } from "@/data/defects";

export const metadata: Metadata = { title: "Карта дефектов" };

export default function MapPage() {
  return (
    <>
      <PageHero
        eyebrow={CITY.name}
        title="Карта дефектов"
        lead="Все зафиксированные повреждения. По цвету метки сразу видно, что ремонтировать в первую очередь."
      />
      <MapSection />
    </>
  );
}
