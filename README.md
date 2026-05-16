# BNE-Ideenwerkstatt KBM

Web-App-Prototyp für Lehrkräfte der Hanse-Schule Lübeck im Bildungsgang Kaufmann/Kauffrau für Büromanagement.

Die App erstellt auf Basis lokaler Lernfelddaten und ausgewählter SDGs drei Arten von Vorschlägen:

- Unterrichtsidee
- Unterrichtseinstieg
- vollständiges Unterrichtskonzept mit Verlaufsplan

## Projektstruktur

```text
src/
  components/
    Header.tsx
    LearningFieldCard.tsx
    SDGSelector.tsx
    SDGCard.tsx
    InputForm.tsx
    UploadBox.tsx
    LinkInput.tsx
    ResultPanel.tsx
  data/
    learningFields.ts
    bneTopics.ts
    sdgs.ts
  lib/
    generateSuggestion.ts
    linkSourcesService.ts
    types.ts
  App.tsx
  main.tsx
  index.css
public/
  assets/
    hanseschule-logo.png
    sdg-overview.png
    sdgs/
      sdg-01.png ... sdg-17.png
```

## Installation

Voraussetzung: Node.js ab Version 18 und npm.

```bash
npm install
```

## Lokaler Start

```bash
npm run dev
```

Danach im Browser öffnen:

```text
http://127.0.0.1:5173
```

## Build

```bash
npm run build
```

Das Ergebnis liegt danach im Ordner `dist/`.

## Deployment

Netlify:

1. Repository verbinden.
2. Build command: `npm run build`
3. Publish directory: `dist`

Vercel:

1. Repository verbinden.
2. Framework preset: Vite
3. Build command: `npm run build`
4. Output directory: `dist`

Empfehlung: Für eine schulinterne, schnell teilbare Veröffentlichung ist Netlify besonders unkompliziert. Vercel ist ebenso geeignet, falls später serverseitige KI- oder Quellenfunktionen ergänzt werden.

## Dauerhafte Veröffentlichung

Für die dauerhafte Nutzung empfiehlt sich ein Git-Repository mit festen Verantwortlichkeiten:

- eine Person pflegt Lernfelddaten und Curricula
- eine Person prüft BNE-/SDG-Bezüge fachlich
- Deployments laufen automatisch über Netlify oder Vercel
- größere Änderungen werden über Pull Requests geprüft

## Lernfelddaten pflegen

Die Lernfelder liegen in `src/data/learningFields.ts`. Dort können offizielle Bezeichnungen, KMK-Bezüge, schulinterne Curriculum-Bezüge, BNE-Anknüpfungspunkte und empfohlene SDGs gepflegt werden.

Die aktuelle Version nutzt echte KMK-Lernfeldbezeichnungen und schulnahe strukturierte Platzhalter für curriculare Details. Die bereitgestellten PDFs können später systematisch ausgewertet und in diese Struktur übertragen werden.

## SDGs und Assets

Die App nutzt:

- `public/assets/hanseschule-logo.png`
- `public/assets/sdg-overview.png`
- 17 zugeschnittene SDG-Kacheln in `public/assets/sdgs/`

Die SDG-Metadaten liegen in `src/data/sdgs.ts`.

## Spätere KI-Anbindung

Die zentrale Austauschstelle liegt in `src/lib/generateSuggestion.ts`. Dort kann die lokale Template-Logik später durch einen serverseitigen KI-Aufruf ersetzt werden.

Empfohlene nächste Architektur:

- Frontend sammelt Formularwerte
- Serverless Function auf Netlify/Vercel erhält die Anfrage
- Retrieval-Schicht ergänzt relevante Curriculum-Auszüge
- KI erzeugt Unterrichtsidee, Einstieg oder Konzept im gleichen Datenformat
- Frontend rendert das Ergebnis unverändert weiter

## Dokumentenanalyse

Die Upload-Funktion in `src/components/UploadBox.tsx` erfasst im Prototyp Dateinamen. Später können dort angebunden werden:

- PDF- und Word-Parsing
- Chunking nach Lernfeld, Thema und Kompetenz
- Embeddings für semantische Suche
- Retrieval-Augmented Generation für curriculare Passung

## Quellenanalyse

Die Link-Funktion validiert URLs in `src/lib/linkSourcesService.ts`. Später sollte die eigentliche Quellenanalyse serverseitig erfolgen:

- URL abrufen
- Titel, Autor, Datum und Kernaussagen extrahieren
- Quelle fachlich einordnen
- relevante Aussagen in die Generierung einbeziehen

## Platzhalter

Der Prototyp enthält bewusst vorbereitete Platzhalter für:

- vertiefte schulinterne Curriculum-Auszüge
- KI-Generierung
- Dokumentenanalyse
- Quellenanalyse
- PDF-/Word-Export
- lokale Speicherung letzter Eingaben

Diese Stellen sind im Code sichtbar getrennt, damit die App ohne große Umstrukturierung erweitert werden kann.
