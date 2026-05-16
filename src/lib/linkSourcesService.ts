export interface ValidatedLink {
  url: string;
  hostname: string;
}

export function validateSourceLink(rawValue: string): { ok: true; link: ValidatedLink } | { ok: false; message: string } {
  const trimmed = rawValue.trim();

  if (!trimmed) {
    return { ok: false, message: 'Bitte geben Sie zuerst einen Link ein.' };
  }

  try {
    const parsed = new URL(trimmed);

    if (!['http:', 'https:'].includes(parsed.protocol)) {
      return { ok: false, message: 'Bitte verwenden Sie eine http- oder https-Adresse.' };
    }

    return {
      ok: true,
      link: {
        url: parsed.toString(),
        hostname: parsed.hostname.replace(/^www\./, ''),
      },
    };
  } catch {
    return { ok: false, message: 'Der Link konnte nicht erkannt werden.' };
  }
}

export function describeSourceReadiness(links: string[]): string {
  if (links.length === 0) {
    return 'Keine Internetquellen hinterlegt.';
  }

  return `${links.length} Internetquelle${links.length > 1 ? 'n' : ''} für eine spätere Quellenanalyse vorbereitet.`;
}

// Future hook: move URL fetching, metadata extraction and source summarisation to a server-side service before AI generation.
