import { describe, expect, it } from 'vitest';
import type { IdCheckAnswer, IdCheckVerdict } from '../smart-report.service';
import { READY_BLOCK_KINDS } from '../report-ready-block.util';
import { readFileSync } from 'fs';
import path from 'path';
import {
    ID_CHECK_QUESTIONS,
    idCheckCost,
    idCheckError,
    idCheckFields,
    idCheckFill,
    idCheckTone,
    idCheckVerdict,
    mayStillBeRunning,
} from './id-check.util';

const answer = (extra: Partial<IdCheckAnswer> = {}, document: Partial<IdCheckAnswer['document']> = {}): IdCheckAnswer => ({
    id: '6b2ca2b9c46c32be3d577001',
    status: 'done',
    document: {
        country: null,
        documentType: 'CC',
        documentNumber: '1.020.304.050',
        documentNumberMasked: '•••• 4050',
        fullName: 'ANA MARIA PRUEBA SOTO',
        expirationDate: null,
        isExpired: false,
        ...document,
    },
    authenticity: { result: 'passed', questions: [...ID_CHECK_QUESTIONS] },
    comparison: { number: 'match', name: 'not_compared' },
    verdict: 'matches',
    totalCredits: 0.31,
    isSandbox: false,
    ...extra,
});

describe('ID scan: price', () => {
    const price = { readingCredits: 0.07, creditsPerQuestion: 0.06, totalCredits: 0.31, questions: [], isSandbox: false };

    it('adds each question to the reading', () => {
        expect(idCheckCost(price, ID_CHECK_QUESTIONS)).toBe(0.31);
        expect(idCheckCost(price, ['screenReplay'])).toBe(0.13);
        expect(idCheckCost(price, [])).toBe(0.07);
    });
});

describe('ID scan: result for the number in the form', () => {
    it('follows the number when it changes after the scan', () => {
        expect(idCheckVerdict(answer(), '1020304050')).toBe('matches');
        expect(idCheckVerdict(answer(), '999')).toBe('other_person');
        expect(idCheckVerdict(answer({ verdict: 'other_person' }), '1.020.304.050')).toBe('matches');
        expect(idCheckVerdict(answer({ verdict: 'not_compared' }), '1020304050')).toBe('matches');
        expect(idCheckVerdict(answer({ verdict: 'not_compared' }), '')).toBe('not_compared');
    });

    it('never hides a worse result behind a number that matches', () => {
        expect(idCheckVerdict(answer({ verdict: 'not_authentic' }), '1020304050')).toBe('not_authentic');
        expect(idCheckVerdict(answer({ verdict: 'other_person', comparison: { number: 'mismatch', name: 'mismatch' } }), '1020304050')).toBe('other_name');
        expect(idCheckVerdict(answer({ verdict: 'other_person' }, { isExpired: true }), '1020304050')).toBe('expired');
        expect(idCheckVerdict(answer({ verdict: 'other_person', authenticity: { result: 'unavailable', questions: [] } }), '1020304050')).toBe('not_verified');
    });

    it('keeps the answer of the server when the number did not come back', () => {
        expect(idCheckVerdict(answer({ verdict: 'other_person' }, { documentNumber: null }), '1020304050')).toBe('other_person');
    });
});

describe('ID scan: which fields it fills in', () => {
    it('needs the document of a person', () => {
        expect(idCheckFields(['documentType', 'documentNumber', 'fullName'], ['citizen'])).toEqual({ numberKey: 'documentNumber', typeKey: 'documentType', nameKey: 'fullName' });
        expect(idCheckFields(['plate', 'documentNumber'], ['vehicle'])).toEqual({ numberKey: 'documentNumber', typeKey: null, nameKey: null });
        expect(idCheckFields(['companyDocumentNumber', 'citizenDocumentType', 'citizenDocumentNumber'], ['citizen', 'company'])?.numberKey).toBe('citizenDocumentNumber');
        expect(idCheckFields(['documentType', 'documentNumber'], ['company'])).toBeNull();
        expect(idCheckFields(['plate'], ['vehicle'])).toBeNull();
    });

    it('fills in the empty ones and leaves what was typed', () => {
        const fields = { numberKey: 'documentNumber', typeKey: 'documentType', nameKey: null };
        expect(idCheckFill(answer(), fields, {}, ['CC', 'CE'])).toEqual({ documentNumber: '1020304050', documentType: 'CC' });
        expect(idCheckFill(answer(), fields, { documentNumber: '999' }, ['CC'])).toEqual({ documentType: 'CC' });
        expect(idCheckFill(answer({}, { documentType: 'DNI' }), fields, {}, ['CC'])).toEqual({ documentNumber: '1020304050' });
    });
});

describe('ID scan: errors', () => {
    const failed = (status: number, message = '') => ({ status, error: { message } });

    it('names what the user can do about each one', () => {
        expect(idCheckError(failed(402, 'insufficient_credits'))).toBe('credits');
        expect(idCheckError(failed(429, 'too_many_unreadable_photos'))).toBe('tooMany');
        expect(idCheckError(failed(409, 'id_check_in_progress'))).toBe('waiting');
        expect(idCheckError(failed(400, 'unsupported_id_image_format'))).toBe('photo');
        expect(idCheckError(failed(403))).toBe('permission');
        expect(idCheckError(failed(502, 'id_reading_unavailable'))).toBe('service');
        expect(idCheckError(new Error('boom'))).toBe('service');
    });

    it('repeats the same request only while the first one may still be running', () => {
        expect([failed(0), failed(504), failed(409, 'id_check_in_progress'), new Error('offline')].map(mayStillBeRunning)).toEqual([true, true, true, true]);
        expect([failed(402), failed(502, 'id_reading_unavailable'), failed(409, 'id_check_failed')].map(mayStillBeRunning)).toEqual([false, false, false]);
    });
});

describe('ID scan: texts', () => {
    const VERDICTS: IdCheckVerdict[] = ['matches', 'not_authentic', 'other_person', 'other_name', 'expired', 'not_verified', 'not_compared'];

    it.each(['en', 'es', 'pt', 'fr', 'ja', 'ko', 'zh'])('has every text in %s', (language) => {
        const all = JSON.parse(readFileSync(path.resolve(__dirname, `../../../../../public/i18n/${language}.json`), 'utf-8'));
        const texts = all.visitaGuide.idCheck;
        expect(Object.keys(texts.verdict).sort()).toEqual([...VERDICTS].sort());
        expect(Object.keys(texts.question)).toEqual([...ID_CHECK_QUESTIONS]);
        expect(Object.keys(texts.error).sort()).toEqual(['credits', 'permission', 'photo', 'price', 'service', 'tooMany', 'unreadable', 'waiting']);
        for (const text of [texts.scanFor, texts.charged, texts.perQuestion]) expect(text).toContain('{{cost}}');
        expect(Object.keys(all.readyBlocks.kind)).toEqual([...READY_BLOCK_KINDS]);
    });

    it('has a colour for each result', () => {
        expect(VERDICTS.map(idCheckTone)).toEqual(['clear', 'alert', 'alert', 'review', 'review', 'review', 'review']);
    });
});
