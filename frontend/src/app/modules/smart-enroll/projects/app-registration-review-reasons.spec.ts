import { describe, expect, it } from 'vitest';
import {
    buildManualVerificationReasons,
    resolveBackgroundCheck,
    resolveCaptureState,
    resolveNameState,
} from './app-registration-record.utils';
import type { AppRegistrationDetail } from './smart-enroll-projects.types';

const source = (success = true, foundRecords = false) => ({ success, foundRecords });
const local = (sources: Record<string, unknown>) => ({ supported: true, foundRecords: false, sources });

/** A Colombian sign-up in review whose face, liveness and names all passed. */
const review = (
    documentValidation: Record<string, unknown> = {},
    extra: Record<string, unknown> = {}
): AppRegistrationDetail =>
    ({
        _id: 'rec_1',
        status: 'NEEDS_MANUAL_VERIFICATION',
        projectFlow: {
            documents: { criminalHistoryVerification: true },
            liveness: { compareMinScore: 0.75, minScore: 0.65 },
        },
        compareFaceVerification: { result: { score: 0.9, passed: true, compare_min_score: 0.75 } },
        biometricValidation: { livenessScore: 0.9 },
        informationValidation: { fullName: 'Ana Perez', fullNameMatchPercentage: 100 },
        documentValidation: {
            documentType: 'CC',
            status: 'ACTIVE_BUT_UNVERIFIED',
            scoreValidated: true,
            imageValidated: true,
            namesMatch: true,
            fullNameMatchPercentage: 100,
            criminalData: { local: local({ one: source(), two: source() }) },
            ...documentValidation,
        },
        ...extra,
    }) as unknown as AppRegistrationDetail;

const reasons = (record: AppRegistrationDetail) =>
    buildManualVerificationReasons(record).map(({ key, params }) => [key.split('.').at(-1), params]);

describe('manual review reasons', () => {
    it('explains a typed name that belongs to somebody else, until a reviewer accepts it', () => {
        const extra = { manualReviewReason: 'typed_name_mismatch' };

        expect(reasons(review({}, extra))).toEqual([['typedNameMismatch', undefined]]);
        expect(reasons(review({ manualNameReview: { decision: 'match' } }, extra))).toEqual([['notRecorded', undefined]]);
    });

    it('explains a background check that never ran or only partly answered', () => {
        expect(reasons(review({ criminalData: undefined }))).toEqual([['backgroundNotRun', undefined]]);
        expect(reasons(review({ criminalData: { local: local({ one: source(), two: source(false) }) } }))).toEqual([
            ['backgroundIncomplete', { answered: 1, total: 2 }],
        ]);
    });

    it('says when records were found, in the country or abroad', () => {
        const abroad = { local: local({ one: source() }), some_list: { foundInOFAC: true } };

        expect(resolveBackgroundCheck(review({ criminalData: abroad })).state).toBe('recordsFound');
        expect(resolveBackgroundCheck(review({ criminalData: { local: local({ one: source(true, true) }) } })).state).toBe(
            'recordsFound'
        );
    });

    it('does not blame the background check when the server does not wait for it', () => {
        expect(resolveBackgroundCheck(review({ documentType: 'PA', criminalData: undefined })).state).toBe('notRequired');
        expect(resolveBackgroundCheck(review({ criminalData: undefined }, { projectFlow: {} })).state).toBe('notRequired');
        expect(
            resolveBackgroundCheck(review({ criminalData: undefined, retention: { purgedAt: '2026-12-01' } })).state
        ).toBe('notRequired');
    });

    it('admits that no reason was saved, and only for records in review', () => {
        expect(reasons(review())).toEqual([['notRecorded', undefined]]);
        expect(reasons(review({}, { status: 'COMPLETED' }))).toEqual([]);
    });
});

describe('names state', () => {
    it('follows the names and ignores the face match', () => {
        const faceFailed = { compareFaceVerification: { result: { score: 0.5, passed: false } } };

        expect(resolveNameState(review({}, faceFailed))).toBe('ok');
        expect(resolveNameState(review({ namesMatch: false, fullNameMatchPercentage: 20 }))).toBe('error');
        expect(resolveNameState(review({}, { manualReviewReason: 'typed_name_mismatch' }))).toBe('error');
    });

    it('asks for a look when the typed name shares little with the registry', () => {
        const typed = (fullNameMatchPercentage: number) =>
            review({}, { informationValidation: { fullName: 'Ana Perez', fullNameMatchPercentage } });

        expect(resolveNameState(typed(17))).toBe('warn');
        expect(resolveNameState(typed(60))).toBe('ok');
    });

    it('keeps a check that never ran apart from a mismatch, and respects the reviewer', () => {
        expect(resolveNameState(review({ scoreValidated: false, namesMatch: false }))).toBe('pending');
        expect(resolveNameState(review({ namesMatch: false, manualNameReview: { decision: 'match' } }))).toBe('ok');
    });
});

describe('document and selfie steps', () => {
    it('passes when a retry was accepted after a failed attempt', () => {
        expect(resolveCaptureState({ status: 'validated' }, [{}])).toBe('ok');
        expect(resolveCaptureState({ status: 'ACTIVE_BUT_UNVERIFIED' }, [{}])).toBe('ok');
    });

    it('stays failed when nothing was accepted', () => {
        expect(resolveCaptureState(null, [{}])).toBe('error');
        expect(resolveCaptureState({ status: 'failed' }, [])).toBe('error');
        expect(resolveCaptureState({ status: 'NEEDS_MANUAL_VERIFICATION' }, [])).toBe('warn');
        expect(resolveCaptureState(null, [])).toBe('pending');
    });
});
