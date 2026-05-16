import type { SDG } from '../lib/types';
import { SDGCard } from './SDGCard';

interface SDGSelectorProps {
  sdgs: SDG[];
  selectedIds: number[];
  onChange: (ids: number[]) => void;
}

export function SDGSelector({ sdgs, selectedIds, onChange }: SDGSelectorProps) {
  const toggle = (id: number) => {
    onChange(selectedIds.includes(id) ? selectedIds.filter((selectedId) => selectedId !== id) : [...selectedIds, id]);
  };

  return (
    <section className="bg-white py-8">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
          <div>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase text-hanse-red">Nachhaltigkeitsziele</p>
                <h2 className="mt-1 text-2xl font-bold text-hanse-ink">SDGs auswählen</h2>
              </div>
              <p className="text-sm text-slate-600">{selectedIds.length} Ziel(e) ausgewählt</p>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
              {sdgs.map((sdg) => (
                <SDGCard key={sdg.id} sdg={sdg} selected={selectedIds.includes(sdg.id)} onToggle={toggle} />
              ))}
            </div>
          </div>

          <aside className="rounded-lg border border-hanse-line bg-hanse-mist p-4">
            <img
              src="/assets/sdg-overview.png"
              alt="Übersicht der 17 Ziele für nachhaltige Entwicklung"
              className="w-full rounded-md border border-white bg-white"
            />
            <p className="mt-4 text-sm leading-6 text-slate-700">
              Ausgewählte Ziele werden in Handlungssituation, Zielkonflikt, Arbeitsauftrag und Reflexion berücksichtigt.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
