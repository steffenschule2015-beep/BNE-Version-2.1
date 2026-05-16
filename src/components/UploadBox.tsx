import { FileText, Upload, X } from 'lucide-react';

interface UploadBoxProps {
  fileNames: string[];
  onChange: (fileNames: string[]) => void;
}

export function UploadBox({ fileNames, onChange }: UploadBoxProps) {
  const addFiles = (files: FileList | null) => {
    if (!files) {
      return;
    }

    const next = Array.from(new Set([...fileNames, ...Array.from(files).map((file) => file.name)]));
    onChange(next);
  };

  const removeFile = (name: string) => {
    onChange(fileNames.filter((fileName) => fileName !== name));
  };

  return (
    <section className="rounded-lg border border-hanse-line bg-white p-5">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-hanse-mist text-hanse-blue">
          <Upload className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h3 className="font-bold text-hanse-ink">Eigene Unterrichtsmaterialien hochladen</h3>
          <p className="mt-1 text-sm leading-6 text-slate-700">
            Optional: Eigene Unterrichtsmaterialien hochladen, damit die Vorschläge besser zu Ihrem Unterricht passen.
          </p>
        </div>
      </div>

      <label className="mt-5 flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-hanse-line bg-hanse-mist px-4 py-6 text-center transition hover:border-hanse-blue">
        <FileText className="h-7 w-7 text-hanse-blue" aria-hidden="true" />
        <span className="mt-2 text-sm font-semibold text-hanse-ink">PDF, Word, Präsentationen oder Arbeitsblätter auswählen</span>
        <input
          type="file"
          multiple
          accept=".pdf,.doc,.docx,.ppt,.pptx,.txt,.rtf,.odt,.xlsx,.csv"
          className="sr-only"
          onChange={(event) => addFiles(event.target.files)}
        />
      </label>

      {fileNames.length > 0 ? (
        <ul className="mt-4 space-y-2">
          {fileNames.map((name) => (
            <li key={name} className="flex items-center justify-between gap-3 rounded-md bg-hanse-mist px-3 py-2">
              <span className="truncate text-sm text-slate-700">{name}</span>
              <button
                type="button"
                onClick={() => removeFile(name)}
                className="rounded p-1 text-slate-600 transition hover:bg-white hover:text-hanse-red focus:outline-none focus:shadow-focus"
                aria-label={`${name} entfernen`}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      {/* Future hook: send File objects to document parsing, embeddings and curriculum-aware retrieval before generation. */}
    </section>
  );
}
