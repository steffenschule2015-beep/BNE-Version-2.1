import type { LearningField } from '../lib/types';

export const learningFields: LearningField[] = [
  {
    id: 'lf-1',
    number: 1,
    title: 'Die eigene Rolle im Betrieb mitgestalten und den Betrieb präsentieren',
    year: '1. Ausbildungsjahr',
    hours: 40,
    summary:
      'Auszubildende klären Rechte, Pflichten, betriebliche Ziele, Aufbauorganisation und präsentieren den Ausbildungsbetrieb adressatengerecht.',
    kmkReference:
      'Rolle im Betrieb, Rechte und Pflichten, Informationsbeschaffung, betriebliche Ziele, Präsentation und Reflexion.',
    curriculumReference:
      'Schulinternes Curriculum LF 1 ab 2025: betriebliche Orientierung, Präsentation des Ausbildungsbetriebes, Rollenklärung.',
    bneHooks: [
      'Unternehmensleitbild und Nachhaltigkeitsziele',
      'soziale Verantwortung gegenüber Beschäftigten',
      'nachhaltige Positionierung des Ausbildungsbetriebes',
    ],
    suggestedSdgIds: [4, 8, 12],
    keywords: ['Betriebspräsentation', 'Ausbildung', 'Unternehmensziele', 'Verantwortung'],
  },
  {
    id: 'lf-2',
    number: 2,
    title: 'Büroprozesse gestalten und Arbeitsvorgänge organisieren',
    year: '1. Ausbildungsjahr',
    hours: 80,
    summary:
      'Arbeitsprozesse, Arbeitsplatzgestaltung, Zeitmanagement, Schriftgutverwaltung, Protokolle und Informationsflüsse werden effizient organisiert.',
    kmkReference:
      'Arbeitsprozesse im Büro eigenverantwortlich und effizient planen, ergonomische, ökologische, rechtliche und soziale Aspekte berücksichtigen.',
    curriculumReference:
      'Schulinternes Curriculum LF 2: Büroorganisation, Protokollführung, Terminplanung, Arbeitssicherheit und digitale Ablage.',
    bneHooks: [
      'papierarmes Büro und digitale Ablage',
      'Ergonomie, Gesundheit und Stressprävention',
      'Ressourcenverbrauch von Büroprozessen',
    ],
    suggestedSdgIds: [3, 8, 12, 13],
    keywords: ['Büroprozesse', 'Zeitmanagement', 'Ergonomie', 'Ressourcen'],
  },
  {
    id: 'lf-3',
    number: 3,
    title: 'Aufträge bearbeiten',
    year: '1. Ausbildungsjahr',
    hours: 80,
    summary:
      'Anfragen beantworten, Angebote erstellen, Aufträge annehmen und die Auftragsabwicklung kaufmännisch überwachen.',
    kmkReference:
      'Geschäftsprozess der Auftragsbearbeitung analysieren, Angebote erstellen, Aufträge organisieren und störungsfreie Prozesse sichern.',
    curriculumReference:
      'Schulinternes Curriculum LF 3: Anfrage, Angebot, Auftrag, Auftragsbestätigung, Liefer- und Zahlungsbedingungen.',
    bneHooks: [
      'nachhaltige Angebotsvarianten',
      'Lieferbedingungen und CO₂-Folgen',
      'Kundenberatung zwischen Preis, Qualität und Nachhaltigkeit',
    ],
    suggestedSdgIds: [8, 9, 12, 13],
    keywords: ['Auftragsbearbeitung', 'Angebot', 'Lieferbedingungen', 'Kundenkommunikation'],
  },
  {
    id: 'lf-4',
    number: 4,
    title: 'Sachgüter und Dienstleistungen beschaffen und Verträge schließen',
    year: '1. Ausbildungsjahr',
    hours: 120,
    summary:
      'Beschaffungsprozesse planen, Angebote vergleichen, Lieferanten auswählen, Verträge schließen und Lagerprozesse überwachen.',
    kmkReference:
      'Beschaffungsprozesse durchführen und überwachen, rechtliche Rahmenbedingungen beachten und kaufmännische Entscheidungen begründen.',
    curriculumReference:
      'Schulinternes Curriculum LF 4: Beschaffung, Angebotsvergleich, Kaufvertrag, Lieferstörungen, Lagerkennzahlen.',
    bneHooks: [
      'nachhaltige Beschaffung und Lieferantenauswahl',
      'faire Lieferketten und Zertifikate',
      'Zielkonflikt Kosten, Qualität, Lieferzeit und Nachhaltigkeit',
    ],
    suggestedSdgIds: [8, 12, 13, 17],
    keywords: ['Beschaffung', 'Lieferanten', 'Kaufvertrag', 'Lieferkette'],
  },
  {
    id: 'lf-5',
    number: 5,
    title: 'Kunden akquirieren und binden',
    year: '2. Ausbildungsjahr',
    hours: 80,
    summary:
      'Marktforschung, Preis- und Kommunikationspolitik werden genutzt, um Kundinnen und Kunden zu gewinnen und zu binden.',
    kmkReference:
      'Marktsituation analysieren, Marketinginstrumente begründet einsetzen, Kundenbeziehungen gestalten und Maßnahmen beurteilen.',
    curriculumReference:
      'Schulinternes Curriculum LF 5: Marktforschung, Marketing-Mix, Kommunikationspolitik, Kundendaten und Kundenbindung.',
    bneHooks: [
      'Green Marketing ohne Greenwashing',
      'ethische Kundenkommunikation',
      'nachhaltige Produkteigenschaften im Kundennutzen',
    ],
    suggestedSdgIds: [8, 9, 12, 13],
    keywords: ['Marketing', 'Kundenbindung', 'Kommunikation', 'Greenwashing'],
  },
  {
    id: 'lf-6',
    number: 6,
    title: 'Werteströme erfassen und beurteilen',
    year: '2. Ausbildungsjahr',
    hours: 80,
    summary:
      'Werteströme anhand von Belegen erfassen, buchen, dokumentieren und die Auswirkungen auf den Betriebserfolg beurteilen.',
    kmkReference:
      'Geschäftsvorfälle prozessbegleitend erfassen, ordnungsgemäß dokumentieren und ihre Wirkung auf Erfolg und Vermögen beurteilen.',
    curriculumReference:
      'Schulinternes Curriculum LF 6: Belege, Buchungssätze, Bestands- und Erfolgskonten, Umsatzsteuer, Abschlussgrundlagen.',
    bneHooks: [
      'Nachhaltigkeitskosten sichtbar machen',
      'Belege für ressourcenschonende Entscheidungen',
      'ökonomische Bewertung nachhaltiger Maßnahmen',
    ],
    suggestedSdgIds: [8, 12, 13],
    keywords: ['Rechnungswesen', 'Belege', 'Buchführung', 'Betriebserfolg'],
  },
  {
    id: 'lf-7',
    number: 7,
    title: 'Gesprächssituationen gestalten',
    year: '2. Ausbildungsjahr',
    hours: 40,
    summary:
      'Beratungs-, Beschwerde- und Reklamationsgespräche werden sachgerecht, empathisch und lösungsorientiert geführt.',
    kmkReference:
      'Gesprächssituationen mit Geschäftspartnern angemessen gestalten, Konflikte erkennen und Kommunikationsstrategien anwenden.',
    curriculumReference:
      'Schulinternes Curriculum LF 7: Beratung, Beschwerde, Reklamation, Gesprächsführung und Konfliktlösung.',
    bneHooks: [
      'ethische Kundenkommunikation',
      'Umgang mit Beschwerden zu Nachhaltigkeitsversprechen',
      'kulturelle Sensibilität und faire Kommunikation',
    ],
    suggestedSdgIds: [10, 12, 16],
    keywords: ['Gesprächsführung', 'Beschwerde', 'Reklamation', 'Konflikt'],
  },
  {
    id: 'lf-8',
    number: 8,
    title: 'Personalwirtschaftliche Aufgaben wahrnehmen',
    year: '2. Ausbildungsjahr',
    hours: 80,
    summary:
      'Personalbedarf, Personalbeschaffung, Verwaltung, Entwicklung und Beendigung von Arbeitsverhältnissen werden kaufmännisch begleitet.',
    kmkReference:
      'Bei Beschaffung, Verwaltung und Entwicklung von Personal mitwirken und arbeitsrechtliche sowie soziale Aspekte beachten.',
    curriculumReference:
      'Schulinternes Curriculum LF 8: Personalplanung, Bewerbungsprozess, Fortbildung, Arbeitszeugnisse, Datenschutz.',
    bneHooks: [
      'nachhaltiges Personalmanagement',
      'Diversität, Gesundheit und lebenslanges Lernen',
      'faire Auswahlprozesse und Arbeitsplatzsicherung',
    ],
    suggestedSdgIds: [3, 4, 5, 8, 10],
    keywords: ['Personal', 'Recruiting', 'Fortbildung', 'Diversität'],
  },
  {
    id: 'lf-9',
    number: 9,
    title: 'Liquidität sichern und Finanzierung vorbereiten',
    year: '3. Ausbildungsjahr',
    hours: 80,
    summary:
      'Liquidität analysieren, Finanzierungsmöglichkeiten vorbereiten und Investitionsentscheidungen kaufmännisch beurteilen.',
    kmkReference:
      'Liquidität sichern und Finanzierungsentscheidungen für Investitionen unter Berücksichtigung der Rechtsform vorbereiten.',
    curriculumReference:
      'Schulinternes Curriculum LF 9: Zahlungsfähigkeit, Finanzierungsarten, Investitionsvergleich, Kreditgespräch.',
    bneHooks: [
      'nachhaltige Investitionsentscheidungen',
      'Finanzierung energieeffizienter Büroausstattung',
      'Abwägung von Liquidität, Risiko und Nachhaltigkeitswirkung',
    ],
    suggestedSdgIds: [7, 8, 9, 13],
    keywords: ['Liquidität', 'Finanzierung', 'Investition', 'Risiko'],
  },
  {
    id: 'lf-10',
    number: 10,
    title: 'Wertschöpfungsprozesse erfolgsorientiert steuern',
    year: '3. Ausbildungsjahr',
    hours: 80,
    summary:
      'Kosten- und Leistungsrechnung wird genutzt, um Wertschöpfungsprozesse zu analysieren, zu steuern und zu beurteilen.',
    kmkReference:
      'Kostenarten, Kostenstellen, Kalkulation, Deckungsbeitrag und Nachkalkulation für betriebliche Steuerung nutzen.',
    curriculumReference:
      'Schulinternes Curriculum LF 10: Kostenartenrechnung, BAB, Zuschlagskalkulation, Deckungsbeitragsrechnung.',
    bneHooks: [
      'CO₂-Kosten in Kalkulationen',
      'Preisuntergrenze und nachhaltige Alternativen',
      'wirtschaftliche Zielkonflikte zwischen Gewinn und Verantwortung',
    ],
    suggestedSdgIds: [8, 9, 12, 13],
    keywords: ['KLR', 'Kalkulation', 'Deckungsbeitrag', 'CO2-Kosten'],
  },
  {
    id: 'lf-11',
    number: 11,
    title: 'Geschäftsprozesse darstellen und optimieren',
    year: '3. Ausbildungsjahr',
    hours: 40,
    summary:
      'Geschäftsprozesse werden dargestellt, Schwachstellen erkannt und Verbesserungen zur Qualitätssicherung entwickelt.',
    kmkReference:
      'Kern- und Unterstützungsprozesse darstellen, Schnittstellen analysieren und kontinuierliche Verbesserungen begründen.',
    curriculumReference:
      'Schulinternes Curriculum LF 11: Prozessmodellierung, Schnittstellen, Qualitätsmanagement, Optimierungsvorschläge.',
    bneHooks: [
      'ressourcenschonende Prozessoptimierung',
      'digitale Workflows und Papiervermeidung',
      'Kundenzufriedenheit, Kosten und Ressourceneinsatz abwägen',
    ],
    suggestedSdgIds: [9, 12, 13],
    keywords: ['Geschäftsprozesse', 'Optimierung', 'Qualität', 'Ressourcen'],
  },
  {
    id: 'lf-12',
    number: 12,
    title: 'Veranstaltungen und Geschäftsreisen organisieren',
    year: '3. Ausbildungsjahr',
    hours: 40,
    summary:
      'Veranstaltungen und Geschäftsreisen werden geplant, durchgeführt, dokumentiert und unter Kosten-, Zeit- und Nachhaltigkeitsaspekten bewertet.',
    kmkReference:
      'Veranstaltungs- und Reiseplanung inklusive Verkehrsmittel, Unterkunft, Ressourcen, Kommunikation und Evaluation.',
    curriculumReference:
      'Schulinternes Curriculum LF 12: Veranstaltungsplanung, Geschäftsreisen, Reisekosten, Nachbereitung und Evaluation.',
    bneHooks: [
      'klimafreundliche Geschäftsreisen',
      'nachhaltiges Catering und Veranstaltungsmanagement',
      'Abwägung von Kosten, Zeit, Komfort und CO₂-Bilanz',
    ],
    suggestedSdgIds: [8, 11, 12, 13],
    keywords: ['Veranstaltung', 'Geschäftsreise', 'Reisekosten', 'CO2'],
  },
  {
    id: 'lf-13',
    number: 13,
    title: 'Ein Projekt planen und durchführen',
    year: '3. Ausbildungsjahr',
    hours: 40,
    summary:
      'Ein branchenbezogenes Projekt wird von der Projektidee über Planung und Durchführung bis zur Auswertung realisiert.',
    kmkReference:
      'Projektziele formulieren, Arbeitspakete planen, Projektstatus kontrollieren, Ergebnisse dokumentieren und reflektieren.',
    curriculumReference:
      'Schulinternes Curriculum LF 13: Projektmanagement, Projektstrukturplan, Terminplanung, Dokumentation, Evaluation.',
    bneHooks: [
      'BNE-Projekt im Ausbildungsbetrieb',
      'Stakeholderanalyse und nachhaltige Projektziele',
      'Evaluation von Wirkung, Kosten und Umsetzbarkeit',
    ],
    suggestedSdgIds: [4, 8, 12, 13, 17],
    keywords: ['Projektmanagement', 'Projektziele', 'Stakeholder', 'Evaluation'],
  },
];
