export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-hanse-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div className="flex items-center gap-4">
          <img
            src="/assets/hanseschule-logo.png"
            alt="Logo der Hanse-Schule Lübeck"
            className="h-16 w-16 object-contain sm:h-20 sm:w-20"
          />
          <div>
            <p className="text-sm font-semibold uppercase text-hanse-red">Hanse-Schule Lübeck</p>
            <h1 className="mt-1 text-2xl font-bold text-hanse-ink sm:text-3xl">BNE-Ideenwerkstatt KBM</h1>
            <p className="mt-1 text-xs font-medium text-slate-600 sm:text-sm">© Steffen Kirchberg</p>
          </div>
        </div>
        <div className="max-w-xl text-sm leading-6 text-slate-700">
          Unterrichtsideen, Einstiege und vollständige Konzepte für Kaufmann/Kauffrau für Büromanagement,
          ausgerichtet an Lernfeldern, SDGs und beruflichen Handlungssituationen.
        </div>
      </div>
    </header>
  );
}
