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
