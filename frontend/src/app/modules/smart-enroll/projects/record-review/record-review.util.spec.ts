import { describe, expect, it } from 'vitest';
import type { AppRegistrationDetail } from '../smart-enroll-projects.types';
import { buildRecordReview, isDecidedStatus, markWords, possibleDates } from './record-review.util';

const form = { fullName: 'Ana Pérez', documentNumber: '1.032.615', dateOfBirth: '1990-04-03' };
const ocr = { 'Full Name': 'PEREZ ANA', 'Document Number': '1032615', 'Date of Birth': '03/04/1990' };

/** A sign-up in review that passed everything and has the same data on the form and on the ID. */
const record = (extra: Record<string, unknown> = {}, doc: Record<string, unknown> = {}): AppRegistrationDetail =>
    ({
        _id: 'rec_1',
        status: 'NEEDS_MANUAL_VERIFICATION',
        email: 'ana@example.com',
        emailValidation: { status: 'validated' },
        projectFlow: { liveness: { compareMinScore: 0.75, minScore: 0.65 } },
        informationValidation: form,
        compareFaceVerification: { result: { score: 0.94, passed: true, compare_min_score: 0.75 } },
        biometricValidation: { status: 'validated', livenessScore: 0.93 },
        documentValidation: { status: 'ACTIVE', documentType: 'CC', OCRExtraction: ocr, ...doc },
        ...extra,
    }) as unknown as AppRegistrationDetail;

const seals = (value: AppRegistrationDetail) =>
    Object.fromEntries(buildRecordReview(value).seals.map(({ key, ok }) => [key, ok]));
const rowStates = (value: AppRegistrationDetail) =>
    Object.fromEntries(buildRecordReview(value).rows.map(({ key, state }) => [key, state]));

describe('markWords', () => {
    it('ignores accents, case and order, and marks only what the other side lacks', () => {
        expect(markWords('Ana Pérez', 'PEREZ ANA').some((word) => word.differs)).toBe(false);
        expect(markWords('ANA MARIA PEREZ', 'Ana Perez').filter((word) => word.differs)).toEqual([
            { text: 'MARIA', differs: true },
        ]);
    });

    it('counts a repeated word as often as it is there', () => {
        expect(markWords('Ana Perez Perez', 'Ana Perez').map((word) => word.differs)).toEqual([false, false, true]);
    });
});

describe('possibleDates', () => {
    it('reads the ways forms and IDs write a date', () => {
        expect(possibleDates('1990-04-03')).toEqual(['1990-04-03']);
        expect(possibleDates('1990-04-03T00:00:00.000Z')).toEqual(['1990-04-03']);
        expect(possibleDates('04-NOV-1989')).toEqual(['1989-11-04']);
        expect(possibleDates('25/12/1990')).toEqual(['1990-12-25']);
        expect(possibleDates('03/04/1990')).toEqual(['1990-04-03', '1990-03-04']);
        expect(possibleDates('no date')).toEqual([]);
    });
});

describe('buildRecordReview', () => {
    it('still tells what needed a look once the sign-up is decided', () => {
        const other = { informationValidation: { ...form, fullName: 'Luis Gómez' } };
        const waiting = buildRecordReview(record(other));
        expect(waiting.main.id).toBe('nameDiffers');
        expect(buildRecordReview(record({ ...other, status: 'COMPLETED' }))).toEqual(waiting);
        expect(buildRecordReview(record({ status: 'FAILED' })).noReason).toBe(true);
    });

    it('knows which statuses are a decision', () => {
        expect(['COMPLETED', 'COMPLETED_WITHOUT_KYC', 'FAILED'].every(isDecidedStatus)).toBe(true);
        expect(['ONGOING', 'NEEDS_MANUAL_VERIFICATION', 'EXPIRED', '', null].some(isDecidedStatus)).toBe(false);
    });

    it('finds no difference between two ways of writing the same data', () => {
        expect(rowStates(record())).toEqual({ name: 'same', documentNumber: 'same', dateOfBirth: 'same' });
        expect(seals(record())).toEqual({ email: true, document: true, face: true, name: true });
    });

    it('says that no reason was saved, and never that everything else passed', () => {
        const review = buildRecordReview(record());

        expect(review).toMatchObject({ main: { id: 'notRecorded' }, topic: 'unknown', noReason: true, onlyOne: false });
    });

    it('leads with a name that differs when the server saved no reason', () => {
        const review = buildRecordReview(record({ informationValidation: { ...form, fullName: 'Ana Gomez' } }));

        expect(review).toMatchObject({ main: { id: 'nameDiffers' }, others: [], noReason: true, onlyOne: false });
        expect(review.seals.find(({ key }) => key === 'name')?.ok).toBe(false);
    });

    it('says that only one thing is open when the server named it and the rest passed', () => {
        const review = buildRecordReview(
            record({
                manualReviewReason: 'typed_name_mismatch',
                informationValidation: { ...form, fullName: 'Luis Gomez' },
            })
        );

        expect(review).toMatchObject({ main: { id: 'typedNameMismatch' }, others: [], onlyOne: true });
    });

    it('puts a failed face before a different name, and keeps the name in sight', () => {
        const review = buildRecordReview(
            record({
                compareFaceVerification: { result: { score: 0.4, passed: false, compare_min_score: 0.75 } },
                informationValidation: { ...form, fullName: 'Luis Gomez' },
            })
        );

        expect(review.main).toEqual({ id: 'faceCompareFailed', params: { score: 40, threshold: 75 } });
        expect(review).toMatchObject({ topic: 'face', showRows: true, onlyOne: false, facePercent: null });
        expect(review.others.map(({ id }) => id)).toEqual(['nameDiffers']);
    });

    it('marks an ID number or a date of birth that differs', () => {
        const value = record({
            informationValidation: { ...form, documentNumber: '99', dateOfBirth: '1991-04-03' },
        });

        expect(rowStates(value)).toEqual({ name: 'same', documentNumber: 'differs', dateOfBirth: 'differs' });
        expect(buildRecordReview(value).main.id).toBe('numberDiffers');
    });

    it('marks nothing when a side is missing or a date can not be read', () => {
        const value = record(
            { informationValidation: { fullName: 'Ana Perez', dateOfBirth: 'soon' } },
            { OCRExtraction: { ...ocr, 'Full Name': '' } }
        );

        expect(rowStates(value)).toEqual({ name: 'notRead', documentNumber: 'notAsked', dateOfBirth: 'unsure' });
    });

    it('shows the name the registry answered with when that is what differs', () => {
        const review = buildRecordReview(
            record(
                {},
                {
                    scoreValidated: true,
                    imageValidated: true,
                    namesMatch: false,
                    fullNameMatchPercentage: 50,
                    scoreValidation: { fullName: 'ANA PEREIRA' },
                }
            )
        );

        expect(review.main.id).toBe('namesMismatch');
        expect(review.registryName).toEqual([
            { text: 'ANA', differs: false },
            { text: 'PEREIRA', differs: true },
        ]);
    });

    it('explains a possible match on an international list', () => {
        const review = buildRecordReview(record({ manualReviewReason: 'international_list_hit' }));

        expect(review).toMatchObject({ main: { id: 'listHit' }, topic: 'background', onlyOne: true });
        expect(seals(record({ manualReviewReason: 'international_list_hit' }))['background']).toBe(false);
    });

    it('opens the ID seal for a photo of a copy', () => {
        const value = record({}, { documentLiveness: { isLive: false } });

        expect(buildRecordReview(value).main.id).toBe('documentCopy');
        expect(seals(value)['document']).toBe(false);
    });

    it('gives no seal to a value nobody checked', () => {
        const value = record({ emailValidation: null, phone: '300', informationValidation: null });

        expect(Object.keys(seals(value))).toEqual(['document', 'face']);
    });
});
