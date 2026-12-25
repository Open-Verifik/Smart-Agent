/**
 * English answers inside a Spanish report, changed only while drawing: data and rules keep the source's own
 * words. Mirrors `themes/spanish-value.js` in the backend, which draws the same report in the PDF.
 */

const ENGLISH_MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
const SPANISH_MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

/** Whole values only, so a name that contains one of these words is left alone. */
const WHOLE_VALUES: [RegExp, string][] = [
    [/^unknown$/i, 'Sin determinar'],
    [/^none$/i, 'Ninguno'],
    [/^record not found\.?$/i, 'No se encontraron registros.'],
];

export const toSpanishValue = (value: string, lang: string): string => {
    if (lang !== 'es' || typeof value !== 'string') return value;
    const text = value.trim();
    const known = WHOLE_VALUES.find(([pattern]) => pattern.test(text));
    if (known) return known[1];
    const named = /^(\d{1,2})[ -]([A-Za-z]{3,})\.?[ -](\d{4})$/.exec(text);
    if (!named) return value;
    const name = named[2].toLowerCase();
    const month = ENGLISH_MONTHS.findIndex((full) => full.startsWith(name) || (name === 'sept' && full === 'september'));
    return month < 0 ? value : `${Number(named[1])} de ${SPANISH_MONTHS[month]} de ${named[3]}`;
};
