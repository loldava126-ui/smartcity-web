import type { Metadata } from "next";
import { NewDefectForm } from "@/components/NewDefectForm";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Новый дефект" };

export default function NewDefectPage() {
  return (
    <>
      <PageHero eyebrow="Фотофиксация" title="Новый дефект" lead="Фото, анализ ИИ и карточка дефекта — в одном экране." />
      <NewDefectForm />
    </>
  );
}
