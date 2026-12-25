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
        expect(translateResultLabel('Is Required', t)).toBe('Tiene registros');
        expect(translateResultLabel('Records › 2 › Document Number', t)).toBe('Registros › 2 › Número de documento');
        expect(translateResultLabel('Multa 1 — Resolución', translator(en))).toBe('Fine 1 — Resolution');
    });

    it('leaves words it does not know', () => {
        expect(translateResultLabel('Some Provider Field', translator(es))).toBe('Some Provider Field');
        expect(translateResultValue('JUAN PEREZ', translator(es))).toBe('JUAN PEREZ');
    });

    it('knows every field name a full person report shows', () => {
        const labels = `
            Pdf Base64, First Surname, Admission Status, Identification, Prison, Unique Number,
            Search Date, Found, Is Fiscally Responsible, Certified Document Type, Certified Document
            Number, Document Number Matches, Raw Text, Extracted, Declarant, Declaration,
            Declaration Status, Position Contractor, Publication Date, Publication Type, List,
            Appeal, Code Room, Cons Office, Corporation, Court, Court Ofepms, Filing Number, Receipt
            Date, Representative, Debtor Type, Bulletin Number, Cut Off Date, Total Amount,
            Entities, Debts, Entity Code, Obligation Number, Amount, Payment Agreements, Agreement
            Number, Start Date, End Date, Query, Lang, Keywords, Risk Score, Risk Level, Total
            Articles, Articles, Full Link, Program, Citizenship, Place Of Birth, Remarks,
            Identifications, Addresses, Found In OFAC, Found In ONU, Total Cards, Cards, Arrest
            Warrants, Issuing Country Id, Charge, Weight, Languages Spoken Ids, Height, Sex Id,
            Country Of Birth Id, Distinguishing Marks, Eyes Colors Id, Hairs Id, Found In Interpol,
            Schema, Aliases, Birth Date, Countries, Identifiers, Programs, Sanctions, First Seen,
            Last Seen, Found In EU Financial Sanctions
        `
            .split(',')
            .map((label) => label.trim().replace(/\s+/g, ' '));
        // French is left out: "Articles" and "Sanctions" are written the same.
        for (const tree of [es, pt, ja, ko, zh]) {
            expect(labels.filter((label) => translateResultLabel(label, translator(tree)) === label)).toEqual([]);
        }
        expect(translateResultLabel('Found In OFAC', translator(es))).toBe('Coincidencia en OFAC');
        expect(translateResultValue('UNKNOWN', translator(es))).toBe('Sin determinar');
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
