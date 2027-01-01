import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DocumentLivenessResult, DocumentValidation } from '../../smart-scan.types';
import {
    fieldGroupsOf,
    fieldsOf,
    isBackNotSaved,
    outcomeOf,
    reportSubjectOf,
    sealsOf,
    unreadFieldsOf,
    type ScanEvidence,
    type ScanOutcome,
} from './scan-result.util';

const scan = (changes: Partial<DocumentValidation> = {}): DocumentValidation => ({
    _id: '1',
    documentType: 'CC',
    documentCategory: 'government_id',
    documentNumber: '1000000001',
    status: 'ASSESSING',
    validationMethod: 'SCAN_AGENT',
    OCRExtraction: { firstName: 'ANA', lastName: 'RUIZ', documentNumber: '1000000001', documentType: 'CC' },
    ...changes,
});

const liveness = (scores: Partial<DocumentLivenessResult> = {}, isLive = true): DocumentLivenessResult => ({
    validateScreenReplay: true,
    validatePrintedCopy: true,
    validatePortraitSubstitution: true,
    validateDigitalManipulation: true,
    sreenReplayScore: 0.98,
    printedCopyScore: 0.98,
    portraitSubstitutionScore: 0.98,
    digitalManipulationScore: 0.98,
    isLive,
    ...scores,
});

const evidence = (changes: Partial<ScanEvidence> = {}): ScanEvidence => ({
    scan: scan(),
    liveness: null,
    registry: null,
    hasPhoto: true,
    ...changes,
});

const classified = (detectedDocumentType: string, isMatch: boolean, confidence = 1) => ({
    documentClassification: {
        requestedDocumentType: 'CC',
        detectedDocumentType,
        detectedDocumentName: detectedDocumentType,
        isMatch,
        confidence,
        reason: '',
    },
});

describe('outcomeOf', () => {
    it.each<[string, Partial<DocumentValidation>, ScanOutcome]>([
        ['no document', { failedReason: 'document_type_mismatch', OCRExtraction: classified('UNKNOWN', false) }, 'notChosen'],
        ['another document', { failedReason: 'document_type_mismatch', OCRExtraction: classified('DRCC', false) }, 'otherDocument'],
        ['number not read', { failedReason: '409:document_number_is_not_extracted' }, 'numberUnread'],
        ['two documents', { failedReason: 'document_sides_mismatch' }, 'sidesMismatch'],
        ['raw message', { failedReason: 'ENOENT /srv/app/x.js', OCRExtraction: {} }, 'failed'],
        ['data but no reason', { failedReason: null }, 'rejected'],
    ])('explains a failed scan: %s', (_name, changes, outcome) => {
        expect(outcomeOf(evidence({ scan: scan({ status: 'FAILED', ...changes }) }))).toBe(outcome);
    });

    it.each<[Partial<DocumentLivenessResult>, ScanOutcome]>([
        [{ sreenReplayScore: 0.06 }, 'screen'],
        [{ printedCopyScore: 0.1 }, 'copy'],
        [{ portraitSubstitutionScore: 0.1 }, 'face'],
        [{ digitalManipulationScore: 0.1 }, 'edited'],
        [{ sreenReplayScore: 0.1, printedCopyScore: 0.1 }, 'notReal'],
        [{}, 'notReal'],
    ])('names what makes the document false: %j', (scores, outcome) => {
        const found = liveness(scores, false);
        expect(outcomeOf(evidence({ liveness: found }))).toBe(outcome);
        expect(outcomeOf(evidence({ liveness: found, scan: scan({ status: 'FAILED' }) }))).toBe(outcome);
    });

    it('offers the check only when there is a photo to check', () => {
        expect(outcomeOf(evidence())).toBe('unchecked');
        expect(outcomeOf(evidence({ hasPhoto: false }))).toBe('uncheckable');
    });

    it('does not say that everything passed while a check is open', () => {
        const barcode = (verdict: string) => scan({ OCRExtraction: { barcodeValidation: { verdict } } });
        expect(outcomeOf(evidence({ liveness: liveness() }))).toBe('passed');
        expect(outcomeOf(evidence({ liveness: liveness(), scan: barcode('confirmed') }))).toBe('passed');
        expect(outcomeOf(evidence({ liveness: liveness(), scan: barcode('unreadable') }))).toBe('almost');
        expect(outcomeOf(evidence({ liveness: liveness(), scan: barcode('mismatch') }))).toBe('barcodeMismatch');
        expect(outcomeOf(evidence({ liveness: liveness(), registry: { status: 'failed' } }))).toBe('almost');
        expect(outcomeOf(evidence({ liveness: liveness(), registry: { status: 'skipped' } }))).toBe('passed');
    });

    it('ignores a classifier that could not run', () => {
        expect(outcomeOf(evidence({ scan: scan({ OCRExtraction: classified('UNKNOWN', false, 0) }) }))).toBe('unchecked');
        expect(outcomeOf(evidence({ scan: scan({ OCRExtraction: classified('DRCC', false) }) }))).toBe('otherDocument');
    });

    it('says when nothing is left', () => {
        const purged = scan({ status: 'ACTIVE', OCRExtraction: {}, retention: { purgedAt: '2026-12-01T00:00:00Z' } });
        expect(outcomeOf(evidence({ scan: purged, hasPhoto: false }))).toBe('erased');
    });
});

describe('sealsOf', () => {
    it('has a seal for each check that ran', () => {
        const read = scan({ OCRExtraction: { barcodeValidation: { verdict: 'unreadable' } } });
        const seals = sealsOf(evidence({ scan: read, registry: { status: 'completed' } }));
        expect(seals).toEqual([
            { key: 'document', ok: true },
            { key: 'real', ok: false },
            { key: 'barcode', ok: false },
            { key: 'registry', ok: true },
        ]);
    });
});

describe('fieldsOf', () => {
    it('reads the names of every template the same way, once each', () => {
        const read = scan({
            OCRExtraction: {
                'Blood Type': 'O+',
                'Date of Birth': '1992-07-14',
                'Document Number': '1000000001',
                'Document Type': 'CC',
                'First Name': 'ANA',
                'Full Name': 'ANA RUIZ',
                'Last Name': 'RUIZ',
                favoriteColor: 'Blue',
                empty: null,
            },
        });
        expect(fieldsOf(read, 'en').map((field) => [field.labelKey ?? field.label, field.value])).toEqual([
            ['name', 'ANA RUIZ'],
            ['number', '1000000001'],
            ['born', 'Jul 14, 1992'],
            ['blood', 'O+'],
            ['Favorite Color', 'Blue'],
        ]);
    });

    it('joins the name and leaves out what is about the reading', () => {
        const read = scan({ OCRExtraction: { ...scan().OCRExtraction, ...classified('CC', true) } });
        expect(fieldsOf(read, 'en').map((field) => field.value)).toEqual(['ANA RUIZ', '1000000001']);
    });

    it('puts what the barcode says next to each field that differs', () => {
        const read = scan({
            OCRExtraction: {
                ...scan().OCRExtraction,
                barcodeValidation: {
                    verdict: 'mismatch',
                    disagreements: ['documentNumber', 'lastName'],
                    barcode: { documentNumber: '2000000002', fullName: 'ANA ROJAS' },
                },
            },
        });
        expect(fieldsOf(read, 'en').map((field) => field.barcode)).toEqual(['ANA ROJAS', '2000000002']);
    });
});

describe('reportSubjectOf', () => {
    it('takes the person from an ID and from a license', () => {
        const person = { kind: 'citizen', documentType: 'CC', documentNumber: '1000000001', fullName: 'ANA RUIZ' };
        expect(reportSubjectOf(scan())).toEqual(person);
        expect(reportSubjectOf(scan({ documentType: 'DRCC', documentCategory: 'license' }))).toEqual(person);
    });

    it('takes the company from a tax document, and nobody from other papers', () => {
        const tax = scan({ documentType: 'RUT_CO', documentCategory: 'tax_document' });
        expect(reportSubjectOf(tax)).toMatchObject({ kind: 'company', documentType: 'NIT' });
        expect(reportSubjectOf(scan({ documentCategory: 'bank_document' }))).toBeNull();
        expect(reportSubjectOf(scan({ documentType: 'TLCC_FULL', documentCategory: 'license' }))).toBeNull();
        expect(reportSubjectOf(scan({ documentNumber: undefined, OCRExtraction: {} }))).toBeNull();
    });
});

describe('the texts', () => {
    const outcomes: ScanOutcome[] = [
        'notChosen', 'otherDocument', 'numberUnread', 'typeUnknown', 'failed', 'erased', 'rejected', 'sidesMismatch',
        'duplicate', 'otherPerson', 'screen', 'copy', 'face', 'edited', 'notReal', 'barcodeMismatch', 'review', 'expired',
        'notFound', 'unchecked', 'uncheckable', 'almost', 'passed',
    ]; // prettier-ignore
    const keys = (value: unknown, path = ''): string[] =>
        value && typeof value === 'object'
            ? Object.entries(value).flatMap(([key, inner]) => keys(inner, `${path}.${key}`))
            : [path];
    const texts = (lang: string) =>
        JSON.parse(readFileSync(resolve(process.cwd(), `public/i18n/${lang}.json`), 'utf8')).scanResult;

    it.each(['en', 'es', 'fr', 'ja', 'ko', 'pt', 'zh'])('exist in %s for every result', (lang) => {
        const own = texts(lang);
        expect(keys(own).sort()).toEqual(keys(texts('en')).sort());
        for (const outcome of outcomes) {
            expect(own.title[outcome], outcome).toBeTruthy();
            if (outcome !== 'almost') expect(own.text[outcome], outcome).toBeTruthy();
        }
    });
});

describe('what a scan keeps showing', () => {
    it('leaves out the code a demo project saves after the number', () => {
        const demo = scan({ documentNumber: '1000000001|9CQNUQA4', OCRExtraction: { fullName: 'ANA RUIZ', documentNumber: '1.000.000.001|9CQNUQA4' } });
        expect(fieldsOf(demo, 'en').map(({ value }) => value)).toEqual(['ANA RUIZ', '1.000.000.001']);
        expect(reportSubjectOf(demo)?.documentNumber).toBe('1000000001');
        const unread = scan({ OCRExtraction: { documentNumber: '|9CQNUQA4' } });
        expect(unreadFieldsOf(unread, 'en').map(({ key }) => key)).toEqual(['number']);
    });

    it('names the fields nobody read, also those only the template asks for', () => {
        const read = scan({
            OCRExtraction: { firstName: 'ANA', lastName: 'RUIZ', gender: null, face: 'data:image/png;base64,AA', documentType: 'CC' },
            fieldMapping: { front: { fullName: true, dateOfBirth: true }, back: {} },
        } as unknown as Partial<DocumentValidation>);
        expect(unreadFieldsOf(read, 'en').map(({ key }) => key)).toEqual(['gender', 'born']);
    });

    it('groups the data by side only when the template tells both sides apart', () => {
        const both = scan({ fieldMapping: { front: { documentNumber: true }, back: { address: true } } } as Partial<DocumentValidation>);
        const fields = [...fieldsOf(both, 'en'), ...unreadFieldsOf(both, 'en')];
        expect(fieldGroupsOf(both, fields).map(({ side, fields: of }) => [side, of.map(({ key }) => key)])).toEqual([
            ['front', ['number']],
            ['back', ['address']],
            ['other', ['name']],
        ]);
        expect(fieldGroupsOf(scan(), fieldsOf(scan(), 'en')).map(({ side }) => side)).toEqual([null]);
    });

    it('does not say that nobody checked the card when the result could not be loaded', () => {
        expect(outcomeOf(evidence({ checkUnloaded: true }))).toBe('checkUnloaded');
        expect(outcomeOf(evidence())).toBe('unchecked');
    });
});

describe('the machine-readable lines of the back', () => {
    const withMrz = (verdict: string, changes: Partial<DocumentValidation> = {}) =>
        scan({
            url: 'https://cdn.example/front.jpg',
            OCRExtraction: { fullName: 'ANA RUIZ', mrzValidation: { decoded: verdict !== 'unreadable', verdict, mrz: null, compared: [] } },
            ...changes,
        });

    it('are a check of their own and not data of the document', () => {
        expect(fieldsOf(withMrz('confirmed'), 'en').map((field) => field.key)).toEqual(['name']);
        expect(unreadFieldsOf(withMrz('confirmed'), 'en')).toEqual([]);
        expect(sealsOf(evidence({ scan: withMrz('confirmed') }))).toContainEqual({ key: 'mrz', ok: true });
        expect(sealsOf(evidence({ scan: scan() })).some((seal) => seal.key === 'mrz')).toBe(false);
    });

    it.each<[string, ScanOutcome]>([
        ['confirmed', 'passed'],
        ['unreadable', 'almost'],
        ['mismatch', 'mrzMismatch'],
    ])('that are %s give %s on a real card', (verdict, outcome) => {
        expect(outcomeOf(evidence({ scan: withMrz(verdict), liveness: liveness() }))).toBe(outcome);
    });

    it('tell that the back was read when its photo was not saved', () => {
        expect(isBackNotSaved(withMrz('confirmed'))).toBe(true);
        expect(isBackNotSaved(withMrz('confirmed', { backUrl: 'https://cdn.example/back.jpg' }))).toBe(false);
        expect(isBackNotSaved(scan({ url: 'https://cdn.example/front.jpg' }))).toBe(false);
    });
});
