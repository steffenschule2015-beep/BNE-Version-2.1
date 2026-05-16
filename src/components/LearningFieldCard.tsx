import { BookOpen, CheckCircle2 } from 'lucide-react';
import type { LearningField } from '../lib/types';

interface LearningFieldCardProps {
  field: LearningField;
  selected: boolean;
  onSelect: (id: string) => void;
}

export function LearningFieldCard({ field, selected, onSelect }: LearningFieldCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(field.id)}
      aria-pressed={selected}
      className={`group flex h-full min-h-[260px] flex-col rounded-lg border bg-white p-5 text-left transition hover:-translate-y-0.5 hover:border-hanse-blue hover:shadow-md focus:outline-none focus:shadow-focus ${
        selected ? 'border-hanse-red ring-2 ring-hanse-red/20' : 'border-hanse-line'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-hanse-ink text-base font-bold text-white">
            LF {field.number}
          </span>
          <div>
            <p className="text-xs font-semibold uppercase text-slate-500">{field.year}</p>
            <p className="text-xs text-slate-500">Zeitrichtwert {field.hours} Std.</p>
          </div>
        </div>
        {selected ? <CheckCircle2 className="h-5 w-5 text-hanse-red" aria-hidden="true" /> : null}
      </div>

      <h3 className="mt-4 text-base font-bold leading-snug text-hanse-ink">{field.title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-700">{field.summary}</p>

      <div className="mt-4 flex items-start gap-2 text-sm text-slate-700">
        <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-hanse-blue" aria-hidden="true" />
        <span>{field.bneHooks.slice(0, 2).join(' · ')}</span>
      </div>

      <div className="mt-auto flex flex-wrap gap-2 pt-5">
        {field.suggestedSdgIds.slice(0, 4).map((sdgId) => (
          <span key={sdgId} className="rounded-full bg-hanse-mist px-2.5 py-1 text-xs font-semibold text-slate-700">
            SDG {sdgId}
          </span>
        ))}
      </div>
    </button>
  );
}
