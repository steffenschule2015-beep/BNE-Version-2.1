import { Check } from 'lucide-react';
import type { SDG } from '../lib/types';

interface SDGCardProps {
  sdg: SDG;
  selected: boolean;
  onToggle: (id: number) => void;
}

export function SDGCard({ sdg, selected, onToggle }: SDGCardProps) {
  return (
    <button
      type="button"
      onClick={() => onToggle(sdg.id)}
      aria-pressed={selected}
      title={sdg.description}
      className={`group relative overflow-hidden rounded-lg border-2 bg-white text-left transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:shadow-focus ${
        selected ? 'border-hanse-ink ring-2 ring-hanse-blue/25' : 'border-transparent'
      }`}
    >
      <img src={sdg.iconPath} alt={`SDG ${sdg.id}: ${sdg.title}`} className="aspect-square w-full object-cover" />
      <div className="flex min-h-[76px] flex-col justify-between gap-1 p-3">
        <p className="text-xs font-bold uppercase leading-tight text-hanse-ink">SDG {sdg.id}</p>
        <p className="text-sm font-semibold leading-tight text-slate-700">{sdg.shortTitle}</p>
      </div>
      {selected ? (
        <span className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white text-hanse-red shadow">
          <Check className="h-4 w-4" aria-hidden="true" />
        </span>
      ) : null}
    </button>
  );
}
