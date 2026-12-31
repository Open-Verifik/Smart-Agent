import { DateTime } from 'luxon';

export type MrzVerdict = 'confirmed' | 'mismatch' | 'unreadable';

/** The front compared with the lines of letters and digits (MRZ) on the back of an ID. */
export type MrzValidation = {
    decoded?: boolean;
    verdict?: MrzVerdict;
    mrz?: Record<string, string | null | undefined> | null;
    compared?: { field: string; front?: string; back?: string; agrees?: boolean | null }[];
};

export type MrzRow = { key: string; front: string; back: string; agrees: boolean };
export type MrzField = { key: string; value: string };

/** What the lines can say, in the order the panel shows it. */
const FIELDS = ['fullName', 'dateOfBirth', 'sex', 'dateOfExpiry', 'documentNumber', 'nationality'];

const text = (value: unknown): string =>
    typeof value === 'string' || typeof value === 'number' ? String(value).trim() : '';

/** Dates are written as the reader's language writes them. Everything else stays as it was read. */
const readable = (value: unknown, lang: string): string => {
    const read = text(value);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(read)) return read;
    const date = DateTime.fromISO(read);
    return date.isValid ? date.setLocale(lang).toLocaleString(DateTime.DATE_MED) : read;
};

export const mrzVerdictOf = (validation: MrzValidation | null): MrzVerdict | null => {
    if (!validation) return null;
    return validation.verdict === 'confirmed' || validation.verdict === 'mismatch' ? validation.verdict : 'unreadable';
};

/** The data that is on both sides. */
export const mrzRowsOf = (validation: MrzValidation | null, lang: string): MrzRow[] =>
    (validation?.compared ?? []).map(({ field, front, back, agrees }) => ({
        key: field,
        front: readable(front, lang),
        back: readable(back, lang),
        agrees: agrees === true,
    }));

/** What the lines say that wasn't compared with the front. */
export const mrzOnlyOnBackOf = (validation: MrzValidation | null, lang: string): MrzField[] => {
    const compared = new Set((validation?.compared ?? []).map((row) => row.field));
    const mrz = validation?.mrz ?? {};
    return [...FIELDS, ...Object.keys(mrz).filter((key) => !FIELDS.includes(key))]
        .filter((key) => !compared.has(key))
        .map((key) => ({ key, value: readable(mrz[key], lang) }))
        .filter((field) => field.value);
};
