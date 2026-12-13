"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { useDefects } from "@/context/DefectsContext";
import { CATEGORY_NAMES, type Defect } from "@/data/defects";
import { DefectCard } from "./DefectCard";
import { DefectFilters, EMPTY_FILTERS, type FilterState } from "./DefectFilters";
import { DefectModal } from "./DefectModal";
import { Icon } from "./Icon";

function applyFilters(all: Defect[], f: FilterState, favorites: number[]): Defect[] {
  const q = f.query.trim().toLowerCase();
  const items = all.filter(
    (d) =>
      (!q || `№${d.id} ${d.id} ${d.address} ${d.comment} ${CATEGORY_NAMES[d.category]}`.toLowerCase().includes(q)) &&
      (!f.category || d.category === f.category) &&
      (!f.status || d.status === f.status) &&
      (!f.severity || d.severity === f.severity) &&
      (!f.onlyFavorites || favorites.includes(d.id)),
  );
  const byDate = (a: Defect, b: Defect) => (a.createdAt < b.createdAt ? -1 : a.createdAt > b.createdAt ? 1 : a.id - b.id);
  const sorters = {
    newest: (a: Defect, b: Defect) => byDate(b, a),
    oldest: byDate,
    severity_desc: (a: Defect, b: Defect) => b.severity - a.severity || byDate(b, a),
    severity_asc: (a: Defect, b: Defect) => a.severity - b.severity || byDate(b, a),
  };
  return items.sort(sorters[f.sort]);
}

/** Reads ?fav=1 (header watch-list link); the key remounts the catalogue when the link is used again. */
export function DefectCatalogueFromUrl() {
  const onlyFavorites = useSearchParams().get("fav") === "1";
  return <DefectCatalogue key={String(onlyFavorites)} onlyFavorites={onlyFavorites} />;
}

interface DefectCatalogueProps {
  onlyFavorites?: boolean;
}

export function DefectCatalogue({ onlyFavorites = false }: DefectCatalogueProps) {
  const { defects, favorites, toggleFavorite, assignBrigade, pendingOpenId, setPendingOpenId } = useDefects();
  const [filters, setFilters] = useState<FilterState>({ ...EMPTY_FILTERS, onlyFavorites });
  // a defect just created on /new opens right away
  const [openId, setOpenId] = useState<number | null>(pendingOpenId);

  const items = applyFilters(defects, filters, favorites);
  const open = openId != null ? defects.find((d) => d.id === openId) : undefined;

  const close = () => {
    setOpenId(null);
    setPendingOpenId(null);
  };

  return (
    <>
      <div className="relative -mt-14">
        <DefectFilters value={filters} onChange={setFilters} favoritesCount={favorites.length} />
      </div>

      <section aria-labelledby="results-title" className="mt-6">
        <h2 id="results-title" className="mb-3" aria-live="polite">
          Найдено: {items.length} из {defects.length}
        </h2>
        {items.length ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {items.map((d) => (
              <DefectCard
                key={d.id}
                defect={d}
                isFavorite={favorites.includes(d.id)}
                onOpen={setOpenId}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        ) : (
          <div className="grid justify-items-center gap-2 rounded-card border border-line bg-surface px-4 py-12 text-center text-muted shadow-card">
            <Icon name="inbox" size={44} className="text-muted-icon" />
            <p className="font-semibold text-ink">Ничего не найдено</p>
            <p>Измените запрос или сбросьте фильтры.</p>
            <button
              type="button"
              onClick={() => setFilters(EMPTY_FILTERS)}
              className="mt-2 rounded-ctl px-3 py-1.5 font-semibold text-primary underline-offset-4 hover:underline"
            >
              Сбросить фильтры
            </button>
          </div>
        )}
      </section>

      {open && (
        <DefectModal
          key={open.id}
          defect={open}
          isFavorite={favorites.includes(open.id)}
          onClose={close}
          onToggleFavorite={toggleFavorite}
          onAssign={assignBrigade}
        />
      )}
    </>
  );
}
