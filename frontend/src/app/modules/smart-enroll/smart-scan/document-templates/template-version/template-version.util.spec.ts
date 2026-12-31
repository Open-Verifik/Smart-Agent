import { describe, expect, it } from 'vitest';
import { answerName, fieldsToSave, versionFields, withFound } from './template-version.util';

const field = (mapKey: string, page = 0, name = mapKey) => ({ mapKey, name, page, type: 'string' });
const verifik = [
    field('documentNumber'),
    field('lastName'),
    field('dateOfBirth', 1),
    field('sex', 1),
];

describe('versionFields', () => {
    it('starts with every field on', () => {
        expect(versionFields(verifik, null).every((row) => row.on && !row.added)).toBe(true);
    });

    it('shows the ones the version left out as off, and the ones it added at the end', () => {
        const rows = versionFields(verifik, [
            field('documentNumber'),
            field('sex', 1),
            field('fechaDeCorte', 1),
        ]);
        expect(rows.map((row) => [row.field.mapKey, row.on, row.added])).toEqual([
            ['documentNumber', true, false],
            ['lastName', false, false],
            ['dateOfBirth', false, false],
            ['sex', true, false],
            ['fechaDeCorte', true, true],
        ]);
    });

    it('keeps the version’s own name for a field', () => {
        const rows = versionFields(verifik, [field('lastName', 0, 'APELLIDOS')]);
        expect(rows[1].field.name).toBe('APELLIDOS');
    });

    it('uses each field once when both sides have one with the same name', () => {
        const twice = [field('number'), field('number', 1)];
        expect(versionFields(twice, [field('number', 1)]).map((row) => row.on)).toEqual([
            false,
            true,
        ]);
    });
});

describe('fieldsToSave', () => {
    it('saves what is on, the front first', () => {
        const rows = versionFields([field('sex', 1), field('lastName')], null);
        expect(fieldsToSave(rows, true).map((item) => [item.mapKey, item.page])).toEqual([
            ['lastName', 0],
            ['sex', 1],
        ]);
    });

    it('puts every field on the front when only the front is asked for', () => {
        expect(
            fieldsToSave(versionFields(verifik, null), false).every((item) => item.page === 0)
        ).toBe(true);
    });
});

describe('answerName', () => {
    it('makes a name for the answer', () => {
        expect(answerName('Fecha de corte', [])).toBe('fechaDeCorte');
        expect(answerName('Fecha de corte', ['fechaDeCorte'])).toBe('fechaDeCorte2');
        expect(answerName('2. Año', [])).toBe('field2Ano');
        expect(answerName('住所', [])).toBe('住所');
    });
});

describe('withFound', () => {
    const field = (mapKey: string, page: number | string = 0, type = 'string') =>
        ({ name: mapKey, mapKey, type, page }) as never;
    const rows = [
        { field: field('sex'), on: true, added: false },
        { field: field('height'), on: false, added: false },
    ];

    it('adds what is new, on its side, and leaves what was turned off', () => {
        const result = withFound(
            rows,
            [
                field('sex'),
                field('height'),
                field('blood', 2, 'Number'),
                field('blood', 2),
                field(' '),
            ],
            true
        );
        expect(result.found).toBe(4);
        expect(result.added).toBe(1);
        expect(result.rows.map((row) => [row.field.mapKey, row.on, row.field.page])).toEqual([
            ['sex', true, 0],
            ['height', false, 0],
            ['blood', true, 1],
        ]);
        expect(result.rows[2].field.type).toBe('number');
    });

    it('puts everything on the front when only the front is asked for', () => {
        expect(withFound([], [field('blood', 1)], false).rows[0].field.page).toBe(0);
    });
});
