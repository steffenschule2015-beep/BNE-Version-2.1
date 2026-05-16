import { ArrowRight, Database, Sparkles } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { Header } from './components/Header';
import { InputForm } from './components/InputForm';
import { LearningFieldCard } from './components/LearningFieldCard';
import { LinkInput } from './components/LinkInput';
import { ResultPanel } from './components/ResultPanel';
import { SDGSelector } from './components/SDGSelector';
import { UploadBox } from './components/UploadBox';
import { learningFields } from './data/learningFields';
import { sdgs } from './data/sdgs';
import { generateSuggestion } from './lib/generateSuggestion';
import type { FormState, GeneratedSuggestion } from './lib/types';

const initialForm: FormState = {
  learningFieldId: '',
  resultType: 'idea',
  selectedSdgIds: [],
  duration: '90',
  customDuration: '',
  trainingYear: '',
  level: '',
  socialForm: '',
  bneFocus: '',
  practiceContext: '',
  method: '',
  outputFormat: '',
  teacherNotes: '',
  uploadedFiles: [],
  sourceLinks: [],
};

export default function App() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [result, setResult] = useState<GeneratedSuggestion | null>(null);
  const [variantSeed, setVariantSeed] = useState(0);
  const resultRef = useRef<HTMLDivElement | null>(null);

  const selectedLearningField = useMemo(
    () => learningFields.find((field) => field.id === form.learningFieldId) ?? null,
    [form.learningFieldId],
  );

  const selectedSdgs = useMemo(() => {
    if (!selectedLearningField) {
      return sdgs.filter((sdg) => form.selectedSdgIds.includes(sdg.id));
    }

    const ids = form.selectedSdgIds.length > 0 ? form.selectedSdgIds : selectedLearningField.suggestedSdgIds;
    return sdgs.filter((sdg) => ids.includes(sdg.id));
  }, [form.selectedSdgIds, selectedLearningField]);

  const updateForm = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const selectLearningField = (id: string) => {
    setForm((current) => ({ ...current, learningFieldId: id }));
  };

  const applySuggestedSdgs = () => {
    if (!selectedLearningField) {
      return;
    }

    setForm((current) => ({
      ...current,
      selectedSdgIds: Array.from(new Set([...current.selectedSdgIds, ...selectedLearningField.suggestedSdgIds])),
    }));
  };

  const handleGenerate = (nextSeed = variantSeed + 1) => {
    if (!selectedLearningField) {
      return;
    }

    const suggestion = generateSuggestion({
      form,
      learningField: selectedLearningField,
      sdgs: selectedSdgs,
      variantSeed: nextSeed,
    });

    setVariantSeed(nextSeed);
    setResult(suggestion);
    window.setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
  };

  return (
    <div className="min-h-screen bg-white text-hanse-ink">
      <Header />

      <main>
        <section className="bg-white py-8">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase text-hanse-red">Prototyp</p>
                <h2 className="mt-2 text-3xl font-bold leading-tight text-hanse-ink sm:text-4xl">
                  BNE-Unterrichtsideen schnell fachlich andocken
                </h2>
                <p className="mt-4 max-w-3xl text-base leading-8 text-slate-700">
                  Wählen Sie ein Lernfeld, passende Nachhaltigkeitsziele und den gewünschten Umfang. Die App erzeugt
                  daraus einen kaufmännisch relevanten Vorschlag mit Handlungssituation, Zielkonflikt und konkretem
                  Unterrichtsanschluss.
                </p>
              </div>
              <div className="rounded-lg border border-hanse-line bg-hanse-mist p-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-md bg-white text-hanse-red">
                    <Database className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-bold text-hanse-ink">Datenbasis im Prototyp</h3>
                    <p className="text-sm text-slate-600">KMK-Lernfelder, schulnahe Platzhalter, SDG-Assets</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-700">
                  Die Struktur ist vorbereitet, um Curricula, Dokumentenanalyse und KI-Generierung später modular
                  anzubinden.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-hanse-mist py-8">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase text-hanse-red">Lernfelder</p>
                <h2 className="mt-1 text-2xl font-bold text-hanse-ink">Lernfeld auswählen</h2>
              </div>
              {selectedLearningField ? (
                <button
                  type="button"
                  onClick={applySuggestedSdgs}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-semibold text-hanse-ink shadow-sm transition hover:text-hanse-red focus:outline-none focus:shadow-focus"
                >
                  Empfohlene SDGs übernehmen
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : null}
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {learningFields.map((field) => (
                <LearningFieldCard
                  key={field.id}
                  field={field}
                  selected={form.learningFieldId === field.id}
                  onSelect={selectLearningField}
                />
              ))}
            </div>
          </div>
        </section>

        <SDGSelector
          sdgs={sdgs}
          selectedIds={form.selectedSdgIds}
          onChange={(ids) => updateForm('selectedSdgIds', ids)}
        />

        <InputForm form={form} onChange={updateForm} />

        <section className="bg-white py-8">
          <div className="mx-auto grid max-w-7xl gap-5 px-4 lg:grid-cols-2 lg:px-8">
            <UploadBox fileNames={form.uploadedFiles} onChange={(fileNames) => updateForm('uploadedFiles', fileNames)} />
            <LinkInput links={form.sourceLinks} onChange={(links) => updateForm('sourceLinks', links)} />
          </div>
        </section>

        <section className="bg-hanse-ink py-8 text-white">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between lg:px-8">
            <div>
              <p className="text-sm font-semibold uppercase text-hanse-red">Generierung</p>
              <h2 className="mt-1 text-2xl font-bold">Vorschlag erstellen</h2>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-200">
                Pflichtfelder: Lernfeld und Ergebnistyp. Ohne eigene SDG-Auswahl nutzt die App passende SDG-Vorschläge
                aus dem Lernfeld.
              </p>
            </div>
            <button
              type="button"
              disabled={!selectedLearningField}
              onClick={() => handleGenerate()}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-hanse-red px-6 py-3 text-base font-bold text-white transition hover:bg-red-700 focus:outline-none focus:shadow-focus disabled:cursor-not-allowed disabled:bg-slate-500"
            >
              <Sparkles className="h-5 w-5" aria-hidden="true" />
              Vorschlag erstellen
            </button>
          </div>
        </section>

        <div ref={resultRef}>
          <ResultPanel result={result} onRegenerate={() => handleGenerate(variantSeed + 1)} />
        </div>

        <section className="bg-hanse-mist py-8">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <h2 className="text-2xl font-bold text-hanse-ink">Vorbereitete Erweiterungen</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {[
                ['Curricula pflegen', 'Lernfelddaten liegen strukturiert in src/data/learningFields.ts.'],
                ['KI anbinden', 'Die Austauschstelle liegt in src/lib/generateSuggestion.ts.'],
                ['Dokumente auswerten', 'Upload-Dateinamen werden erfasst; Parsing und Embeddings sind vorbereitet.'],
                ['Quellen analysieren', 'Links werden validiert und können später serverseitig zusammengefasst werden.'],
              ].map(([title, text]) => (
                <div key={title} className="rounded-lg border border-hanse-line bg-white p-5">
                  <h3 className="font-bold text-hanse-ink">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-700">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
