import { Settings2 } from 'lucide-react';
import {
  bneFocusOptions,
  levelOptions,
  methodOptions,
  outputFormatOptions,
  socialFormOptions,
  trainingYearOptions,
} from '../data/bneTopics';
import type { FormState, LessonDuration, ResultType } from '../lib/types';

interface InputFormProps {
  form: FormState;
  onChange: <K extends keyof FormState>(key: K, value: FormState[K]) => void;
}

const resultTypes: Array<{ id: ResultType; label: string; description: string }> = [
  { id: 'idea', label: 'Unterrichtsidee', description: 'kurzer didaktischer Impuls' },
  { id: 'starter', label: 'Unterrichtseinstieg', description: 'problemorientierter Einstieg' },
  { id: 'concept', label: 'vollständiges Unterrichtskonzept', description: 'mit Verlaufsplan' },
];

const durations: Array<{ id: LessonDuration; label: string }> = [
  { id: '45', label: '45 Minuten' },
  { id: '90', label: '90 Minuten' },
  { id: '135', label: '135 Minuten' },
  { id: '180', label: '180 Minuten' },
  { id: 'custom', label: 'eigene Eingabe' },
];

function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-semibold text-hanse-ink">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 rounded-md border border-hanse-line bg-white px-3 text-sm text-hanse-ink outline-none transition focus:border-hanse-blue focus:shadow-focus"
      >
        <option value="">keine Angabe</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

export function InputForm({ form, onChange }: InputFormProps) {
  return (
    <section className="bg-hanse-mist py-8">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-white text-hanse-red shadow-sm">
            <Settings2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold uppercase text-hanse-red">Einstellungen</p>
            <h2 className="text-2xl font-bold text-hanse-ink">Ausgabe und Feinschliff</h2>
          </div>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {resultTypes.map((type) => (
            <button
              type="button"
              key={type.id}
              onClick={() => onChange('resultType', type.id)}
              aria-pressed={form.resultType === type.id}
              className={`rounded-lg border bg-white p-5 text-left transition hover:border-hanse-blue hover:shadow-md focus:outline-none focus:shadow-focus ${
                form.resultType === type.id ? 'border-hanse-red ring-2 ring-hanse-red/20' : 'border-hanse-line'
              }`}
            >
              <span className="text-base font-bold text-hanse-ink">{type.label}</span>
              <span className="mt-2 block text-sm text-slate-600">{type.description}</span>
            </button>
          ))}
        </div>

        {form.resultType === 'concept' ? (
          <div className="mt-6 rounded-lg border border-hanse-line bg-white p-5">
            <p className="text-sm font-semibold text-hanse-ink">Unterrichtsdauer</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {durations.map((duration) => (
                <button
                  key={duration.id}
                  type="button"
                  onClick={() => onChange('duration', duration.id)}
                  aria-pressed={form.duration === duration.id}
                  className={`rounded-md border px-4 py-2 text-sm font-semibold transition focus:outline-none focus:shadow-focus ${
                    form.duration === duration.id
                      ? 'border-hanse-red bg-hanse-red text-white'
                      : 'border-hanse-line bg-white text-hanse-ink hover:border-hanse-blue'
                  }`}
                >
                  {duration.label}
                </button>
              ))}
            </div>
            {form.duration === 'custom' ? (
              <label className="mt-4 flex max-w-xs flex-col gap-2">
                <span className="text-sm font-semibold text-hanse-ink">Eigene Dauer in Minuten</span>
                <input
                  value={form.customDuration}
                  onChange={(event) => onChange('customDuration', event.target.value)}
                  inputMode="numeric"
                  className="h-11 rounded-md border border-hanse-line px-3 text-sm outline-none transition focus:border-hanse-blue focus:shadow-focus"
                  placeholder="z. B. 60"
                />
              </label>
            ) : null}
          </div>
        ) : null}

        <div className="mt-6 grid gap-5 rounded-lg border border-hanse-line bg-white p-5 md:grid-cols-2 lg:grid-cols-3">
          <SelectField
            label="Ausbildungsjahr"
            value={form.trainingYear}
            options={trainingYearOptions}
            onChange={(value) => onChange('trainingYear', value)}
          />
          <SelectField
            label="Leistungsniveau der Lerngruppe"
            value={form.level}
            options={levelOptions}
            onChange={(value) => onChange('level', value)}
          />
          <SelectField
            label="Gewünschte Sozialform"
            value={form.socialForm}
            options={socialFormOptions}
            onChange={(value) => onChange('socialForm', value)}
          />
          <SelectField
            label="BNE-Schwerpunkt"
            value={form.bneFocus}
            options={bneFocusOptions}
            onChange={(value) => onChange('bneFocus', value)}
          />
          <SelectField
            label="Gewünschte Methode"
            value={form.method}
            options={methodOptions}
            onChange={(value) => onChange('method', value)}
          />
          <SelectField
            label="Ausgabeformat"
            value={form.outputFormat}
            options={outputFormatOptions}
            onChange={(value) => onChange('outputFormat', value)}
          />
          <label className="flex flex-col gap-2 md:col-span-2 lg:col-span-3">
            <span className="text-sm font-semibold text-hanse-ink">Praxisbezug</span>
            <input
              value={form.practiceContext}
              onChange={(event) => onChange('practiceContext', event.target.value)}
              className="h-11 rounded-md border border-hanse-line px-3 text-sm outline-none transition focus:border-hanse-blue focus:shadow-focus"
              placeholder="z. B. Beschaffung neuer ergonomischer Bürostühle im Ausbildungsbetrieb"
            />
          </label>
          <label className="flex flex-col gap-2 md:col-span-2 lg:col-span-3">
            <span className="text-sm font-semibold text-hanse-ink">Zusätzliche Hinweise der Lehrkraft</span>
            <textarea
              value={form.teacherNotes}
              onChange={(event) => onChange('teacherNotes', event.target.value)}
              className="min-h-28 rounded-md border border-hanse-line px-3 py-3 text-sm outline-none transition focus:border-hanse-blue focus:shadow-focus"
              placeholder="z. B. Klasse arbeitet gern mit Rollenkarten; sprachliche Unterstützung einplanen"
            />
          </label>
        </div>
      </div>
    </section>
  );
}
