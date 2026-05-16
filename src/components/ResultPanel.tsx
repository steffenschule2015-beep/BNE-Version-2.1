import { Copy, Download, FileDown, RefreshCcw } from 'lucide-react';
import { useState } from 'react';
import type { GeneratedSuggestion } from '../lib/types';

interface ResultPanelProps {
  result: GeneratedSuggestion | null;
  onRegenerate: () => void;
}

export function ResultPanel({ result, onRegenerate }: ResultPanelProps) {
  const [copied, setCopied] = useState(false);

  if (!result) {
    return (
      <section className="bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="rounded-lg border border-dashed border-hanse-line bg-hanse-mist p-8 text-center">
            <h2 className="text-xl font-bold text-hanse-ink">Ergebnisbereich</h2>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              Nach dem Klick auf „Vorschlag erstellen“ erscheint hier der Unterrichtsvorschlag.
            </p>
          </div>
        </div>
      </section>
    );
  }

  const copyResult = async () => {
    await navigator.clipboard.writeText(result.plainText);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className="bg-white py-8" aria-live="polite">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex flex-col gap-4 border-b border-hanse-line pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase text-hanse-red">Ergebnis</p>
            <h2 className="mt-1 text-2xl font-bold text-hanse-ink">{result.title}</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={copyResult}
              className="inline-flex items-center gap-2 rounded-md bg-hanse-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-black focus:outline-none focus:shadow-focus"
            >
              <Copy className="h-4 w-4" aria-hidden="true" />
              {copied ? 'Kopiert' : 'Kopieren'}
            </button>
            <button
              type="button"
              onClick={onRegenerate}
              className="inline-flex items-center gap-2 rounded-md border border-hanse-line bg-white px-4 py-2 text-sm font-semibold text-hanse-ink transition hover:border-hanse-blue focus:outline-none focus:shadow-focus"
            >
              <RefreshCcw className="h-4 w-4" aria-hidden="true" />
              Neue Variante
            </button>
            <button
              type="button"
              disabled
              title="Exportfunktion ist vorbereitet"
              className="inline-flex cursor-not-allowed items-center gap-2 rounded-md border border-hanse-line bg-hanse-mist px-4 py-2 text-sm font-semibold text-slate-500"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              PDF
            </button>
            <button
              type="button"
              disabled
              title="Exportfunktion ist vorbereitet"
              className="inline-flex cursor-not-allowed items-center gap-2 rounded-md border border-hanse-line bg-hanse-mist px-4 py-2 text-sm font-semibold text-slate-500"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Word
            </button>
          </div>
        </div>

        <article className="mt-6 space-y-6 text-slate-800">
          {result.sections.map((section, index) => (
            <section key={`${section.heading}-${index}`} className={result.type === 'idea' ? 'max-w-4xl' : undefined}>
              {section.heading ? <h3 className="text-lg font-bold text-hanse-ink">{section.heading}</h3> : null}
              {Array.isArray(section.content) ? (
                <ul className="mt-2 list-disc space-y-2 pl-5 leading-7">
                  {section.content.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p className={`${section.heading ? 'mt-2' : ''} whitespace-pre-line leading-7`}>{section.content}</p>
              )}
            </section>
          ))}

          {result.tableRows ? (
            <section>
              <h3 className="text-lg font-bold text-hanse-ink">Verlaufsplan</h3>
              <div className="mt-3 overflow-x-auto rounded-lg border border-hanse-line">
                <table className="min-w-[980px] divide-y divide-hanse-line text-left text-sm">
                  <thead className="bg-hanse-mist text-hanse-ink">
                    <tr>
                      <th className="px-3 py-3 font-bold">Phase</th>
                      <th className="px-3 py-3 font-bold">Zeit</th>
                      <th className="px-3 py-3 font-bold">Inhalt</th>
                      <th className="px-3 py-3 font-bold">Lehrerhandlung</th>
                      <th className="px-3 py-3 font-bold">Schülerhandlung</th>
                      <th className="px-3 py-3 font-bold">Sozialform</th>
                      <th className="px-3 py-3 font-bold">Medien/Materialien</th>
                      <th className="px-3 py-3 font-bold">didaktischer Kommentar</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-hanse-line bg-white">
                    {result.tableRows.map((row) => (
                      <tr key={`${row.phase}-${row.time}`}>
                        <td className="px-3 py-3 font-semibold text-hanse-ink">{row.phase}</td>
                        <td className="px-3 py-3">{row.time}</td>
                        <td className="px-3 py-3">{row.content}</td>
                        <td className="px-3 py-3">{row.teacherAction}</td>
                        <td className="px-3 py-3">{row.studentAction}</td>
                        <td className="px-3 py-3">{row.socialForm}</td>
                        <td className="px-3 py-3">{row.media}</td>
                        <td className="px-3 py-3">{row.comment}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ) : null}

          {result.afterTableSections?.map((section, index) => (
            <section key={`${section.heading}-after-table-${index}`}>
              <h3 className="text-lg font-bold text-hanse-ink">{section.heading}</h3>
              {Array.isArray(section.content) ? (
                <ul className="mt-2 list-disc space-y-2 pl-5 leading-7">
                  {section.content.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 whitespace-pre-line leading-7">{section.content}</p>
              )}
            </section>
          ))}
        </article>
      </div>
    </section>
  );
}
