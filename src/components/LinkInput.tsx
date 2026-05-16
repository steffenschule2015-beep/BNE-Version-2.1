import { Link2, Plus, X } from 'lucide-react';
import { useState } from 'react';
import { validateSourceLink } from '../lib/linkSourcesService';

interface LinkInputProps {
  links: string[];
  onChange: (links: string[]) => void;
}

export function LinkInput({ links, onChange }: LinkInputProps) {
  const [draft, setDraft] = useState('');
  const [error, setError] = useState('');

  const addLink = () => {
    const result = validateSourceLink(draft);

    if (!result.ok) {
      setError(result.message);
      return;
    }

    if (!links.includes(result.link.url)) {
      onChange([...links, result.link.url]);
    }

    setDraft('');
    setError('');
  };

  const removeLink = (link: string) => {
    onChange(links.filter((item) => item !== link));
  };

  return (
    <section className="rounded-lg border border-hanse-line bg-white p-5">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-hanse-mist text-hanse-blue">
          <Link2 className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h3 className="font-bold text-hanse-ink">Internetquellen hinzufügen</h3>
          <p className="mt-1 text-sm leading-6 text-slate-700">
            Optional: Internetquellen hinzufügen, damit spätere Versionen der App Vorschläge stärker an aktuellen
            Beispielen, Studien oder Fachquellen ausrichten können.
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              event.preventDefault();
              addLink();
            }
          }}
          className="h-11 min-w-0 flex-1 rounded-md border border-hanse-line px-3 text-sm outline-none transition focus:border-hanse-blue focus:shadow-focus"
          placeholder="https://..."
        />
        <button
          type="button"
          onClick={addLink}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-hanse-ink px-4 text-sm font-semibold text-white transition hover:bg-black focus:outline-none focus:shadow-focus"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Link hinzufügen
        </button>
      </div>

      {error ? <p className="mt-2 text-sm font-semibold text-hanse-red">{error}</p> : null}

      {links.length > 0 ? (
        <ul className="mt-4 space-y-2">
          {links.map((link) => (
            <li key={link} className="flex items-center justify-between gap-3 rounded-md bg-hanse-mist px-3 py-2">
              <a className="truncate text-sm font-semibold text-hanse-blue hover:underline" href={link} target="_blank" rel="noreferrer">
                {link}
              </a>
              <button
                type="button"
                onClick={() => removeLink(link)}
                className="rounded p-1 text-slate-600 transition hover:bg-white hover:text-hanse-red focus:outline-none focus:shadow-focus"
                aria-label={`${link} entfernen`}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
