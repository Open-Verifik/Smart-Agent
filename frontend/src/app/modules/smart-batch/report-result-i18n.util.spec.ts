import { describe, expect, it } from 'vitest';
import en from '../../../../public/i18n/en.json';
import es from '../../../../public/i18n/es.json';
import fr from '../../../../public/i18n/fr.json';
import ja from '../../../../public/i18n/ja.json';
import ko from '../../../../public/i18n/ko.json';
import pt from '../../../../public/i18n/pt.json';
import zh from '../../../../public/i18n/zh.json';
import { translateResultLabel, translateResultValue } from './report-result-i18n.util';

const translator = (tree: unknown) => (key: string) =>
    (key.split('.').reduce((node: any, part) => node?.[part], tree) as string | undefined) ?? key;

describe('report result words', () => {
    it('translates flattened and presenter labels, keeping joiners and numbers', () => {
        const t = translator(es);
        expect(translateResultLabel('Is Required', t)).toBe('Requerido por autoridades');
        expect(translateResultLabel('Records › 2 › Document Number', t)).toBe('Registros › 2 › Número de documento');
        expect(translateResultLabel('Multa 1 — Resolución', translator(en))).toBe('Fine 1 — Resolution');
    });

    it('leaves words it does not know', () => {
        expect(translateResultLabel('Some Provider Field', translator(es))).toBe('Some Provider Field');
        expect(translateResultValue('JUAN PEREZ', translator(es))).toBe('JUAN PEREZ');
    });

    it('translates fixed messages only for display', () => {
        expect(translateResultValue('Record not found.', translator(es))).toBe('No se encontraron registros.');
        expect(translateResultValue('Record not found.', translator(en))).toBe('Record not found.');
    });

    it('has the same words in all seven languages', () => {
        const keys = (tree: any) =>
            ['resultField', 'resultValue'].flatMap((group) => Object.keys(tree.smartReport[group]).sort());
        for (const tree of [es, fr, ja, ko, pt, zh]) expect(keys(tree)).toEqual(keys(en));
    });
});
