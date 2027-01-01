import type { DocumentTypeField } from '../../smart-scan.types';
import { plainText } from '../template-catalog/template-catalog.util';

export interface VersionField {
    field: DocumentTypeField;
    on: boolean;
    /** Not one of the fields of Verifik's version. */
    added: boolean;
}

const page = (field: DocumentTypeField): 0 | 1 => (field.page === 1 ? 1 : 0);

const copy = (field: DocumentTypeField): DocumentTypeField => ({
    name: field.name,
    mapKey: field.mapKey,
    type: field.type || 'string',
    page: page(field),
});

/**
 * Every field that can be read: Verifik's, on when this version reads them, and the ones added to it.
 * Two fields can have the same name in the answer, one on each side, so each one is used once.
 */
export const versionFields = (
    verifik: readonly DocumentTypeField[],
    own: readonly DocumentTypeField[] | null
): VersionField[] => {
    if (!own) return verifik.map((field) => ({ field: copy(field), on: true, added: false }));

    const left = own.map(copy);
    const take = (test: (field: DocumentTypeField) => boolean): DocumentTypeField | undefined => {
        const index = left.findIndex(test);
        return index < 0 ? undefined : left.splice(index, 1)[0];
    };
    // The same side first, so that a field moved to the other side doesn't take its place.
    const exact = verifik.map((field) =>
        take((item) => item.mapKey === field.mapKey && page(item) === page(field))
    );
    const base = verifik.map((field, index) => {
        const mine = exact[index] ?? take((item) => item.mapKey === field.mapKey);
        return { field: mine ?? copy(field), on: !!mine, added: false };
    });
    return [...base, ...left.map((field) => ({ field, on: true, added: true }))];
};

export const fieldsToSave = (
    rows: readonly VersionField[],
    bothSides: boolean
): DocumentTypeField[] =>
    rows
        .filter((row) => row.on)
        .map(({ field }) => ({ ...field, page: bothSides ? field.page : 0 }))
        .sort((left, right) => left.page - right.page);

/** "Fecha de corte" is `fechaDeCorte` in the answer, with a number when that name is taken. */
export const answerName = (name: string, taken: readonly string[]): string => {
    const words = plainText(name)
        .replace(/[^\p{L}\p{N}]+/gu, ' ')
        .trim()
        .split(' ')
        .filter(Boolean);
    const joined = words
        .map((word, index) => (index ? word.charAt(0).toUpperCase() + word.slice(1) : word))
        .join('');
    const base = /^\p{L}/u.test(joined) ? joined : `field${joined}`;
    let result = base;
    for (let count = 2; taken.includes(result); count++) result = `${base}${count}`;
    return result;
};

export const newField = (
    name: string,
    page: 0 | 1,
    rows: readonly VersionField[]
): VersionField => ({
    field: {
        name,
        mapKey: answerName(
            name,
            rows.map((row) => row.field.mapKey)
        ),
        type: 'string',
        page,
    },
    on: true,
    added: true,
});

const TYPES = ['string', 'number', 'date', 'boolean'];

/** Adds the fields found on the pictures that the version doesn't have. What was turned off stays off. */
export const withFound = (
    rows: readonly VersionField[],
    found: readonly DocumentTypeField[],
    bothSides: boolean
): { rows: VersionField[]; found: number; added: number } => {
    const usable = found.filter((field) => field?.name?.trim() && field?.mapKey?.trim());
    const known = new Set(rows.map((row) => row.field.mapKey));
    const added: VersionField[] = [];
    for (const field of usable) {
        const mapKey = field.mapKey.trim();
        if (known.has(mapKey)) continue;
        known.add(mapKey);
        const type = (field.type || '').toLowerCase();
        added.push({
            field: {
                name: field.name.trim(),
                mapKey,
                type: TYPES.includes(type) ? type : 'string',
                // The reader answers 1 or 2 for the back.
                page: bothSides && Number(field.page) >= 1 ? 1 : 0,
            },
            on: true,
            added: true,
        });
    }
    return {
        rows: [...rows, ...added],
        found: usable.length,
        added: added.length,
    };
};
