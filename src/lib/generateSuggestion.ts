import type { FormState, GeneratedSection, GeneratedSuggestion, LearningField, LessonPlanRow, SDG } from './types';

interface GenerateSuggestionInput {
  form: FormState;
  learningField: LearningField;
  sdgs: SDG[];
  variantSeed: number;
}

const contextByLearningField: Record<string, string[]> = {
  'lf-1': [
    'die Hanse-Schule und ein Ausbildungsbetrieb auf einer Ausbildungsmesse zeigen wollen, wie ernst sie nachhaltiges Handeln nehmen',
    'ein Ausbildungsbetrieb sein Leitbild überarbeitet und die Rolle der Auszubildenden darin sichtbar machen möchte',
  ],
  'lf-2': [
    'ein Bürobereich papierärmer, ergonomischer und störungsärmer organisiert werden soll',
    'ein Team digitale Ablage, Besprechungen und Terminplanung neu ordnet, ohne Gesundheit und Datenschutz zu vernachlässigen',
  ],
  'lf-3': [
    'ein Kunde zwischen einem günstigen Standardangebot und einer nachhaltigeren Angebotsvariante entscheiden möchte',
    'die Auftragsabwicklung Lieferzeit, Verpackung, Transport und Kosten transparent machen soll',
  ],
  'lf-4': [
    'die Einkaufsabteilung neue Büromaterialien beschafft und zwischen Preis, Qualität, Lieferzeit und Nachhaltigkeit abwägen muss',
    'ein Lieferant wegen günstiger Preise attraktiv wirkt, aber Fragen zu Arbeitsbedingungen und Zertifikaten offen bleiben',
  ],
  'lf-5': [
    'ein Unternehmen nachhaltige Produkte bewerben möchte, ohne Greenwashing zu betreiben',
    'Kundendaten und Marktforschung zeigen, dass ökologische Verantwortung kaufentscheidend sein kann',
  ],
  'lf-6': [
    'nachhaltige Maßnahmen als Kosten, Einsparungen und Belege in der Buchführung sichtbar gemacht werden sollen',
    'Geschäftsvorfälle zeigen, dass ökologische Entscheidungen den Betriebserfolg kurzfristig und langfristig beeinflussen',
  ],
  'lf-7': [
    'eine Kundin eine Nachhaltigkeitsaussage anzweifelt und eine sachliche, faire Antwort erwartet',
    'eine Beschwerde zeigt, dass Kundenkommunikation transparent, respektvoll und lösungsorientiert sein muss',
  ],
  'lf-8': [
    'ein Unternehmen neue Mitarbeitende gewinnen möchte und Nachhaltigkeit, Vielfalt und Gesundheit im Recruiting glaubwürdig darstellen muss',
    'Fortbildungsangebote und Gesundheitsmaßnahmen knappe Budgets beanspruchen, aber langfristig Beschäftigungsfähigkeit sichern',
  ],
  'lf-9': [
    'eine Investition in energieeffiziente Ausstattung die Liquidität belastet, aber langfristig Kosten und Emissionen senkt',
    'Finanzierungsalternativen für ein Nachhaltigkeitsprojekt hinsichtlich Risiko, Laufzeit und Wirkung verglichen werden',
  ],
  'lf-10': [
    'CO₂-Kosten und nachhaltige Materialien in eine Kalkulation einbezogen werden sollen',
    'ein Zusatzauftrag wirtschaftlich attraktiv wirkt, aber Ressourcenverbrauch und Preisuntergrenze kritisch geprüft werden müssen',
  ],
  'lf-11': [
    'ein Geschäftsprozess zu viel Zeit, Papier und Abstimmungsaufwand verursacht und verbessert werden soll',
    'Schnittstellenprobleme im Büroprozess Kosten, Kundenzufriedenheit und Ressourcenverbrauch beeinflussen',
  ],
  'lf-12': [
    'eine Geschäftsreise oder Veranstaltung geplant wird und Reisezeit, Kosten, Komfort und CO₂-Bilanz gegeneinander abgewogen werden',
    'ein Meeting als Präsenz-, Hybrid- oder Onlineformat organisiert werden kann und die Entscheidung begründet werden soll',
  ],
  'lf-13': [
    'ein Projektteam ein Nachhaltigkeitsprojekt im Ausbildungsbetrieb plant und dessen Wirkung überprüfbar machen soll',
    'Auszubildende eine konkrete Verbesserungsidee von der Zieldefinition bis zur Evaluation umsetzen',
  ],
};

const methodsByType = {
  idea: ['Fallimpuls', 'kurze Entscheidungssituation', 'Mini-Debatte'],
  starter: ['Bild- oder Rechnungsimpuls', 'kurze Fallnotiz', 'Blitzabstimmung mit Begründung'],
  concept: ['Fallanalyse mit Entscheidungsmatrix', 'Gruppenpuzzle', 'Lernbüro-Simulation'],
};

function pick<T>(items: T[], seed: number): T {
  return items[Math.abs(seed) % items.length];
}

function normalizeMinutes(form: FormState): number {
  if (form.duration === 'custom') {
    const parsed = Number.parseInt(form.customDuration, 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 90;
  }

  return Number.parseInt(form.duration, 10);
}

function durationLabel(form: FormState): string {
  if (form.duration === 'custom') {
    return form.customDuration.trim() ? `${form.customDuration.trim()} Minuten` : 'eigene Dauer';
  }

  return `${form.duration} Minuten`;
}

function selectedSdgText(sdgs: SDG[]): string {
  return sdgs.map((sdg) => `SDG ${sdg.id} - ${sdg.title}`).join(', ');
}

function buildContext(learningField: LearningField, form: FormState, seed: number): string {
  if (form.practiceContext.trim()) {
    return form.practiceContext.trim();
  }

  return pick(contextByLearningField[learningField.id] ?? contextByLearningField['lf-4'], seed);
}

function buildConflict(learningField: LearningField, focus: string): string {
  if (learningField.number === 8) {
    return `Der zentrale Zielkonflikt liegt zwischen kurzfristigem Personalaufwand, fairen Entwicklungschancen und langfristiger Beschäftigungsfähigkeit.`;
  }

  if (learningField.number === 9 || learningField.number === 10) {
    return `Der zentrale Zielkonflikt liegt zwischen Liquidität, Kosten, Risiko und der langfristigen Nachhaltigkeitswirkung.`;
  }

  if (learningField.number === 12) {
    return `Der zentrale Zielkonflikt liegt zwischen Reisezeit, Kosten, Verlässlichkeit, Komfort und messbarer Klimawirkung.`;
  }

  return `Der zentrale Zielkonflikt liegt zwischen Wirtschaftlichkeit, Qualität, Zeitdruck und ${focus}.`;
}

function buildLessonPlanRows(minutes: number, method: string, socialForm: string): LessonPlanRow[] {
  if (minutes <= 45) {
    return [
      {
        phase: 'Einstieg',
        time: '5 Min.',
        content: 'Kurzer Praxisimpuls mit Entscheidungsdruck',
        teacherAction: 'Situation schildern und erste Einschätzung abfragen',
        studentAction: 'Spontanposition beziehen und begründen',
        socialForm: 'Plenum',
        media: 'Impulskarte, Beamer',
        comment: 'Aktiviert Vorwissen und macht den Zielkonflikt sichtbar.',
      },
      {
        phase: 'Erarbeitung',
        time: '22 Min.',
        content: 'Analyse der Handlungsoptionen anhand kaufmännischer Kriterien',
        teacherAction: 'Arbeitsauftrag ausgeben und Rückfragen klären',
        studentAction: 'Optionen bewerten und eine Empfehlung vorbereiten',
        socialForm,
        media: 'Arbeitsblatt, Kriterienraster',
        comment: `Die Methode ${method} strukturiert die Entscheidung.`,
      },
      {
        phase: 'Sicherung',
        time: '12 Min.',
        content: 'Vergleich der Empfehlungen',
        teacherAction: 'Ergebnisse bündeln und fachliche Begriffe sichern',
        studentAction: 'Empfehlung präsentieren und Kriterien erläutern',
        socialForm: 'Plenum',
        media: 'Tafel/Board',
        comment: 'Die Klasse erkennt, dass Nachhaltigkeit begründet abgewogen werden muss.',
      },
      {
        phase: 'Reflexion',
        time: '6 Min.',
        content: 'Übertragung auf den Ausbildungsbetrieb',
        teacherAction: 'Reflexionsfrage stellen',
        studentAction: 'Konsequenz für die Praxis formulieren',
        socialForm: 'Einzelarbeit',
        media: 'Exit-Ticket',
        comment: 'Sichert den beruflichen Transfer.',
      },
    ];
  }

  if (minutes <= 90) {
    return [
      {
        phase: 'Einstieg',
        time: '10 Min.',
        content: 'Praxisfall mit widersprüchlichen Interessen',
        teacherAction: 'Fall einführen und Leitfrage sichtbar machen',
        studentAction: 'Problem und betroffene Akteure benennen',
        socialForm: 'Plenum',
        media: 'Fallkarte, SDG-Karten',
        comment: 'Der Einstieg erzeugt eine echte Entscheidungssituation.',
      },
      {
        phase: 'Information',
        time: '15 Min.',
        content: 'Fachliche Kriterien und SDG-Bezüge klären',
        teacherAction: 'Material bereitstellen und Begriffe sichern',
        studentAction: 'Informationen markieren und Kriterien ableiten',
        socialForm: 'Partnerarbeit',
        media: 'Infoblatt, Curriculum-Auszug',
        comment: 'Die Lernenden verbinden kaufmännische Kriterien mit BNE.',
      },
      {
        phase: 'Erarbeitung',
        time: '35 Min.',
        content: 'Handlungsoptionen bewerten und begründete Empfehlung erstellen',
        teacherAction: 'Gruppen begleiten und auf Zielkonflikte hinweisen',
        studentAction: 'Entscheidungsmatrix ausfüllen und Empfehlung formulieren',
        socialForm,
        media: 'Kriterienraster, Tabellenkalkulation optional',
        comment: `Die Methode ${method} unterstützt transparente Urteile.`,
      },
      {
        phase: 'Präsentation',
        time: '20 Min.',
        content: 'Empfehlungen vergleichen und diskutieren',
        teacherAction: 'Präsentationen moderieren und fachlich nachschärfen',
        studentAction: 'Ergebnisse vorstellen, Rückfragen beantworten',
        socialForm: 'Plenum',
        media: 'Dokumentenkamera/Board',
        comment: 'Unterschiedliche Gewichtungen werden sichtbar.',
      },
      {
        phase: 'Reflexion',
        time: '10 Min.',
        content: 'Transfer in den Ausbildungsbetrieb',
        teacherAction: 'Reflexionsimpuls geben',
        studentAction: 'persönliche Handlungsmöglichkeit notieren',
        socialForm: 'Einzelarbeit',
        media: 'Exit-Ticket',
        comment: 'Der BNE-Bezug wird auf berufliches Handeln übertragen.',
      },
    ];
  }

  const longPlanTimes =
    minutes <= 135
      ? {
          intro: '10 Min.',
          analysis: '20 Min.',
          planning: '25 Min.',
          decision: '25 Min.',
          presentation: '20 Min.',
          reflection: `${minutes - 100} Min.`,
        }
      : {
          intro: '15 Min.',
          analysis: '25 Min.',
          planning: '30 Min.',
          decision: '30 Min.',
          presentation: '25 Min.',
          reflection: `${Math.max(minutes - 125, 10)} Min.`,
        };

  return [
    {
      phase: 'Einstieg',
      time: longPlanTimes.intro,
      content: 'Komplexe berufliche Handlungssituation mit Nachhaltigkeitsdilemma',
      teacherAction: 'Rollen, Ausgangslage und Entscheidungsdruck erläutern',
      studentAction: 'Interessen, Risiken und erste Vermutungen sammeln',
      socialForm: 'Plenum',
      media: 'Fallakte, SDG-Visualisierung',
      comment: 'Die Situation ist offen genug für mehrere vertretbare Lösungen.',
    },
    {
      phase: 'Analyse',
      time: longPlanTimes.analysis,
      content: 'Fachliche, rechtliche, ökonomische und BNE-Kriterien herausarbeiten',
      teacherAction: 'Materialpaket strukturieren und Analysefragen klären',
      studentAction: 'Informationen auswerten und Kriterien priorisieren',
      socialForm: 'Gruppenarbeit',
      media: 'Materialmappe, digitales Board',
      comment: 'Mehrperspektivität verhindert einen oberflächlichen Nachhaltigkeitsbezug.',
    },
    {
      phase: 'Planung',
      time: longPlanTimes.planning,
      content: 'Handlungsoptionen entwickeln und Folgen abschätzen',
      teacherAction: 'Zwischenstände prüfen und fachliche Präzision einfordern',
      studentAction: 'Optionen kalkulieren, Chancen und Risiken notieren',
      socialForm,
      media: 'Entscheidungsmatrix, Tabellenkalkulation',
      comment: `Die Methode ${method} macht Abwägungen nachvollziehbar.`,
    },
    {
      phase: 'Entscheidung',
      time: longPlanTimes.decision,
      content: 'Empfehlung ausarbeiten und adressatengerecht begründen',
      teacherAction: 'Rollenfeedback geben und auf Umsetzbarkeit achten',
      studentAction: 'Empfehlung formulieren und Präsentation vorbereiten',
      socialForm,
      media: 'Vorlage Management-Empfehlung',
      comment: 'Die berufliche Kommunikation steht im Mittelpunkt.',
    },
    {
      phase: 'Präsentation',
      time: longPlanTimes.presentation,
      content: 'Empfehlungen präsentieren und kritisch vergleichen',
      teacherAction: 'Diskussion moderieren und Kriterien sichtbar halten',
      studentAction: 'präsentieren, nachfragen, abwägen',
      socialForm: 'Plenum',
      media: 'Board, Präsentationsfolie',
      comment: 'Die Klasse erkennt die Legitimität unterschiedlicher Gewichtungen.',
    },
    {
      phase: 'Reflexion und Transfer',
      time: longPlanTimes.reflection,
      content: 'Transfer auf Ausbildungsbetriebe und persönliche Handlungsspielräume',
      teacherAction: 'Transferfragen stellen und Ergebnissicherung abschließen',
      studentAction: 'Praxisbezug formulieren und nächste Schritte ableiten',
      socialForm: 'Einzelarbeit',
      media: 'Reflexionsbogen',
      comment: 'Der Unterricht endet mit einer beruflich anschlussfähigen Handlungsperspektive.',
    },
  ];
}

function sectionText(section: GeneratedSection): string {
  if (Array.isArray(section.content)) {
    return `${section.heading}\n${section.content.map((item) => `- ${item}`).join('\n')}`;
  }

  return section.heading ? `${section.heading}\n${section.content}` : section.content;
}

function tableText(rows: LessonPlanRow[]): string {
  const header =
    '| Phase | Zeit | Inhalt | Lehrerhandlung | Schülerhandlung | Sozialform | Medien/Materialien | didaktischer Kommentar |';
  const divider = '|---|---|---|---|---|---|---|---|';
  const body = rows
    .map(
      (row) =>
        `| ${row.phase} | ${row.time} | ${row.content} | ${row.teacherAction} | ${row.studentAction} | ${row.socialForm} | ${row.media} | ${row.comment} |`,
    )
    .join('\n');

  return [header, divider, body].join('\n');
}

export function generateSuggestion({ form, learningField, sdgs, variantSeed }: GenerateSuggestionInput): GeneratedSuggestion {
  const effectiveSdgs = sdgs.length > 0 ? sdgs : [];
  const sdgLine = effectiveSdgs.length > 0 ? selectedSdgText(effectiveSdgs) : 'passende SDGs aus den Lernfeld-Anknüpfungen';
  const focus = form.bneFocus || pick(learningField.bneHooks, variantSeed);
  const context = buildContext(learningField, form, variantSeed);
  const method = form.method || pick(methodsByType[form.resultType], variantSeed);
  const socialForm = form.socialForm || 'Partner- und Gruppenarbeit';
  const level = form.level || 'heterogene Lerngruppe';
  const conflict = buildConflict(learningField, focus);
  const notes = form.teacherNotes.trim();
  const sourceNote =
    form.uploadedFiles.length || form.sourceLinks.length
      ? `Zusatzmaterialien wurden im Prototyp erfasst (${form.uploadedFiles.length} Datei(en), ${form.sourceLinks.length} Link(s)); eine automatische Auswertung ist als Erweiterung vorgesehen.`
      : 'Keine Zusatzmaterialien hinterlegt; der Vorschlag basiert auf den lokalen Lernfeld- und BNE-Daten.';

  // Future AI integration boundary: replace the template generator with a server-side RAG/LLM call using the same typed input object.
  if (form.resultType === 'idea') {
    const title = `Unterrichtsidee zu LF ${learningField.number}: ${focus}`;
    const idea = `Die Schülerinnen und Schüler bearbeiten im Lernfeld ${learningField.number} eine kurze kaufmännische Entscheidungssituation: ${context}. Sie prüfen, welche fachlichen Kriterien aus dem Lernfeld relevant sind und wie ${sdgLine} die Entscheidung verändern.`;
    const reflection = `${conflict} Die Lernenden formulieren am Ende eine begründete Empfehlung für den Ausbildungsbetrieb und halten fest, welche Informationen sie für eine wirklich tragfähige Entscheidung noch benötigen würden.`;
    const plainText = `${idea}\n\n${reflection}`;

    return {
      type: 'idea',
      title,
      plainText,
      sections: [{ heading: '', content: plainText }],
    };
  }

  if (form.resultType === 'starter') {
    const title = `Einstieg: Nachhaltig entscheiden im Lernfeld ${learningField.number}`;
    const sections: GeneratedSection[] = [
      { heading: 'Titel des Einstiegs', content: title },
      { heading: 'Ausgewähltes Lernfeld', content: `LF ${learningField.number} - ${learningField.title}` },
      { heading: 'SDG-Bezug', content: sdgLine },
      { heading: 'BNE-Bezug', content: `${focus}. ${conflict}` },
      {
        heading: 'Ausgangssituation oder Impuls',
        content: `Die Lehrkraft legt eine kurze Fallnotiz vor: ${context}. Zusätzlich stehen zwei Handlungsoptionen mit unterschiedlichen Kosten, Wirkungen und Nebenfolgen zur Auswahl.`,
      },
      {
        heading: 'Konkrete Lehrerhandlung',
        content:
          'Die Lehrkraft zeigt die Fallnotiz, bittet um eine erste spontane Entscheidung und sammelt die Begründungen sichtbar an der Tafel oder am digitalen Board.',
      },
      {
        heading: 'Konkrete Schülerhandlung',
        content:
          'Die Schülerinnen und Schüler positionieren sich zunächst einzeln, tauschen sich kurz mit einer Partnerin oder einem Partner aus und nennen anschließend ein kaufmännisches und ein nachhaltigkeitsbezogenes Entscheidungskriterium.',
      },
      {
        heading: 'Leitfrage für die Stunde',
        content: `Wie kann ein Ausbildungsbetrieb in dieser Situation fachlich sauber, wirtschaftlich tragfähig und im Sinne von ${focus} verantwortlich entscheiden?`,
      },
      {
        heading: 'Übergang zur Erarbeitungsphase',
        content:
          'Aus den genannten Kriterien entsteht ein Analyseauftrag: Die Lerngruppe bewertet die Optionen mit einer Entscheidungsmatrix und begründet, welche Empfehlung gegenüber der Geschäftsleitung vertretbar ist.',
      },
      {
        heading: 'Benötigte Materialien',
        content: ['Fallnotiz', 'SDG-Karten oder SDG-Visualisierung', 'Kriterienraster', 'Tafel oder digitales Board'],
      },
      { heading: 'Geschätzter Zeitumfang', content: '10 bis 15 Minuten' },
    ];

    return {
      type: 'starter',
      title,
      sections,
      plainText: sections.map(sectionText).join('\n\n'),
    };
  }

  const minutes = normalizeMinutes(form);
  const rows = buildLessonPlanRows(minutes, method, socialForm);
  const title = `Unterrichtskonzept: ${focus} in LF ${learningField.number}`;
  const sections: GeneratedSection[] = [
    {
      heading: 'Thema der Unterrichtsstunde oder Unterrichtseinheit',
      content: `${focus} als kaufmännische Entscheidung im Bildungsgang Kaufmann/Kauffrau für Büromanagement`,
    },
    {
      heading: 'Ausgewähltes Lernfeld mit Nummer und offizieller Bezeichnung',
      content: `LF ${learningField.number} - ${learningField.title} (${learningField.year}, Zeitrichtwert ${learningField.hours} Stunden)`,
    },
    {
      heading: 'Bezug zum KMK-Rahmenlehrplan',
      content: learningField.kmkReference,
    },
    {
      heading: 'Bezug zum schulinternen Curriculum',
      content: learningField.curriculumReference,
    },
    {
      heading: 'Bezug zu ausgewählten SDGs',
      content: sdgLine,
    },
    {
      heading: 'BNE-Kompetenzen bzw. Nachhaltigkeitsbezug',
      content: [
        `Die Lernenden erkennen ${focus} als Bestandteil beruflicher Handlungssituationen.`,
        'Sie analysieren ökologische, soziale und ökonomische Folgen einer kaufmännischen Entscheidung.',
        'Sie begründen eine Entscheidung trotz Zielkonflikten und reflektieren Handlungsspielräume im Ausbildungsbetrieb.',
      ],
    },
    {
      heading: 'Lernziele bzw. Kompetenzerwartungen',
      content: [
        `Die Schülerinnen und Schüler wenden zentrale Inhalte aus LF ${learningField.number} fachgerecht auf eine berufliche Situation an.`,
        'Sie bewerten mindestens zwei Handlungsoptionen anhand transparenter kaufmännischer und nachhaltigkeitsbezogener Kriterien.',
        'Sie formulieren eine adressatengerechte Empfehlung mit nachvollziehbarer Begründung.',
      ],
    },
    {
      heading: 'Berufliche Handlungssituation',
      content: `Im Ausbildungsbetrieb entsteht folgender Handlungsanlass: ${context}. Die Lerngruppe übernimmt die Rolle einer kaufmännischen Sachbearbeitung und bereitet eine begründete Empfehlung vor.`,
    },
    {
      heading: 'Didaktische Begründung',
      content: `Die Situation verbindet den fachlichen Kern des Lernfeldes mit einem realistischen Nachhaltigkeitsdilemma. ${conflict} Dadurch wird BNE nicht als Zusatzthema behandelt, sondern als Teil einer beruflichen Entscheidung.`,
    },
    {
      heading: 'Methodische Begründung',
      content: `${method} eignet sich für die ${level}, weil fachliche Kriterien, Interessen und Folgen sichtbar gemacht werden. Die Sozialform ${socialForm} unterstützt Austausch, Begründung und Perspektivwechsel.`,
    },
  ];

  const closingSections: GeneratedSection[] = [
    {
      heading: 'Arbeitsauftrag für Schülerinnen und Schüler',
      content: `Analysieren Sie die vorliegende Situation, entwickeln Sie mindestens zwei realistische Handlungsoptionen und bewerten Sie diese anhand kaufmännischer Kriterien sowie der ausgewählten SDGs. Formulieren Sie anschließend eine Empfehlung an die Geschäftsleitung und begründen Sie, wie Sie mit dem Zielkonflikt umgehen.`,
    },
    {
      heading: 'Mögliche Ergebnissicherung',
      content:
        'Gemeinsame Entscheidungsmatrix mit Kriterien, Gewichtung, Empfehlung und kurzer Reflexion zum beruflichen Handlungsspielraum.',
    },
    {
      heading: 'Differenzierungsmöglichkeiten',
      content: [
        'Hilfekarten mit Fachbegriffen, Kriterienbeispielen und Formulierungshilfen für sprachsensibles Arbeiten.',
        'Zusatzauftrag für leistungsstarke Lernende: Sensitivitätsanalyse bei veränderter Gewichtung der Kriterien.',
        'Reduzierte Materialmenge oder vorstrukturierte Matrix für Lernende mit Unterstützungsbedarf.',
      ],
    },
    {
      heading: 'Reflexionsfragen',
      content: [
        'Welche Entscheidung ist wirtschaftlich vertretbar und warum?',
        'Welche Nachhaltigkeitswirkung ist tatsächlich belegbar?',
        'Welche Interessen stehen miteinander in Spannung?',
        'Was könnte im Ausbildungsbetrieb kurzfristig umgesetzt werden?',
      ],
    },
    {
      heading: 'Mögliche Hausaufgabe oder Weiterführung',
      content:
        'Die Lernenden recherchieren im eigenen Ausbildungsbetrieb eine vergleichbare Entscheidungssituation und beschreiben, welche Daten für eine nachhaltige kaufmännische Empfehlung benötigt würden.',
    },
    {
      heading: 'Benötigte Materialien',
      content: [
        'Fallakte mit Ausgangssituation',
        'SDG-Karten oder SDG-Übersicht',
        'Entscheidungsmatrix',
        'ggf. Tabellenkalkulation',
        'Reflexionsbogen oder Exit-Ticket',
      ],
    },
    {
      heading: 'Prototyp-Hinweis zu Zusatzmaterialien',
      content: `${sourceNote}${notes ? ` Hinweise der Lehrkraft: ${notes}` : ''}`,
    },
  ];

  const plainText = [
    `Unterrichtsdauer: ${durationLabel(form)}`,
    ...sections.map(sectionText),
    'Verlaufsplan',
    tableText(rows),
    ...closingSections.map(sectionText),
  ].join('\n\n');

  return {
    type: 'concept',
    title,
    sections,
    tableRows: rows,
    afterTableSections: closingSections,
    plainText,
  };
}
