import { describe, expect, it } from 'vitest';
import {
    buildFailedBiometricAttempts,
    buildManualVerificationReasons,
    calibrateArcFaceCompareThreshold,
    canRerunCompare,
    compareMinScoreDisplayPercent,
    documentFaceReasonKey,
    documentFailureReasonKey,
    isDocNoStorage,
    isDocPurged,
    isFaceNoStorage,
    isFacePurged,
    livenessAttemptUsage,
    livenessScoreBand,
    nameVerificationSkip,
    recordRetentionNotice,
    resolveCompareMinScoreUnit,
    resolveCompareStatus,
    resolveOtpStepState,
} from './app-registration-record.utils';
import type { AppRegistrationDetail } from './smart-enroll-projects.types';

/**
 * The shapes below are the two WIWO records cloned into the local project, trimmed to the fields
 * these helpers read. Both are exactly what the reviewer opens in Smart-Agent:
 * `6a85e2b47ff9830814270deb` finished the flow and landed in manual review with no compare, and
 * `6a85cb4fd0af44d39ab23778` abandoned at the document step after one liveness rejection.
 */
const flow = {
    signUpForm: { email: true, emailGateway: 'mailgun', phone: true, phoneGateway: 'both' },
    steps: { document: 'mandatory', liveness: 'mandatory' },
    liveness: { attemptLimit: 3, compareMinScore: 0.85, minScore: 0.65 },
};

const endStateRecord = {
    status: 'NEEDS_MANUAL_VERIFICATION',
    currentStep: 'end',
    email: 'luiscrr123@gmail.com',
    phone: '3014522344',
    projectFlow: flow,
    documentValidation: {
        status: 'ACTIVE_BUT_UNVERIFIED',
        documentType: 'Unknown',
        country: 'REPÚBLICA DE COLOMBIA',
        documentCategory: 'ID',
        infoValidationSupported: true,
        namesMatch: false,
        fullNameMatchPercentage: 0,
        scoreValidated: false,
    },
    biometricValidation: { status: 'validated', livenessScore: 0.76 },
    failedBiometricValidations: [],
    failedDocumentValidations: [],
} as unknown as AppRegistrationDetail;

const abandonedRecord = {
    status: 'ONGOING',
    currentStep: 'document',
    email: 'ardilak914@gmail.com',
    phone: '3227701930',
    projectFlow: flow,
    documentValidation: { status: 'ACTIVE_BUT_UNVERIFIED', documentType: 'Unknown', documentCategory: 'ID' },
    failedBiometricValidations: [{ status: 'failed', livenessScore: 0 }],
    failedDocumentValidations: [],
} as unknown as AppRegistrationDetail;

describe('the cloned end-state record', () => {
    it('reports the compare as never having had a document face, not as a failure', () => {
        expect(resolveCompareStatus(endStateRecord)).toBe('missingDocumentFace');
        expect(canRerunCompare(endStateRecord)).toBe(true);
    });

    it('names the missing compare as the reason it sits in manual review', () => {
        const keys = buildManualVerificationReasons(endStateRecord).map((reason) => reason.key);

        expect(keys).toContain('smartEnrollProjects.recordDetail.manualReason.compareNoDocumentFace');
        // The 0% name match is not a measured mismatch, so it must not be listed as a reason.
        expect(keys).not.toContain('smartEnrollProjects.recordDetail.manualReason.namesMismatch');
    });

    it('explains the unrun name lookup even though the scan stored no reason', () => {
        const skip = nameVerificationSkip(endStateRecord);

        expect(skip?.key).toBe('smartEnrollProjects.recordDetail.nameMatchReason.document_type_not_detected');
        expect(skip?.params.type).toBe('Unknown');
    });

    it('warns on email and phone, because this flow does configure both gateways', () => {
        expect(resolveOtpStepState(endStateRecord, 'email')).toBe('warn');
        expect(resolveOtpStepState(endStateRecord, 'phone')).toBe('warn');
    });

    it('says nothing about why the portrait is missing until the scan records a reason', () => {
        expect(documentFaceReasonKey(endStateRecord)).toBeNull();
    });
});

describe('a scan posted without a cropped portrait', () => {
    it('reads back as an integration that never sent one', () => {
        const record = {
            documentValidation: { documentFaceReason: 'document_face_not_provided' },
        } as unknown as AppRegistrationDetail;

        expect(documentFaceReasonKey(record)).toBe(
            'smartEnrollProjects.recordDetail.documentFaceReason.document_face_not_provided'
        );
    });

    it('ignores a reason with no copy behind it, rather than showing a bare code', () => {
        const record = {
            documentValidation: { documentFaceReason: 'something_new' },
        } as unknown as AppRegistrationDetail;

        expect(documentFaceReasonKey(record)).toBeNull();
        expect(documentFaceReasonKey(null)).toBeNull();
    });
});

describe('the cloned abandoned record', () => {
    it('holds the compare off entirely, since no selfie was ever accepted', () => {
        expect(resolveCompareStatus(abandonedRecord)).toBe('notApplicable');
        expect(canRerunCompare(abandonedRecord)).toBe(false);
    });

    it('reads the reasonless rejection as a far miss that spent one of three attempts', () => {
        const [attempt] = buildFailedBiometricAttempts(abandonedRecord);

        expect(attempt.reasonKey).toBe('liveness_error');
        expect(attempt.scorePercent).toBe(0);
        expect(attempt.scoreBand).toBe('farMiss');
        expect(attempt.consumedAttempt).toBe(true);
        expect(livenessAttemptUsage(abandonedRecord)).toEqual({ used: 1, limit: 3, captures: 1 });
    });
});

describe('a flow that collects without verifying', () => {
    it('reads a value on a "none" gateway as collected rather than as a warning', () => {
        const record = {
            email: 'someone@example.com',
            phone: '3001234567',
            projectFlow: { signUpForm: { email: true, emailGateway: 'none', phone: false, phoneGateway: 'none' } },
        } as unknown as AppRegistrationDetail;

        expect(resolveOtpStepState(record, 'email')).toBe('info');
        expect(resolveOtpStepState(record, 'phone')).toBe('info');
    });

    it('still shows green once an OTP actually completed', () => {
        const record = {
            email: 'someone@example.com',
            emailValidation: { status: 'validated' },
            projectFlow: { signUpForm: { emailGateway: 'mailgun' } },
        } as unknown as AppRegistrationDetail;

        expect(resolveOtpStepState(record, 'email')).toBe('ok');
    });

    it('leaves a channel the record has nothing for alone', () => {
        expect(resolveOtpStepState({ projectFlow: flow } as unknown as AppRegistrationDetail, 'phone')).toBe('pending');
    });
});

describe('documentFailureReasonKey', () => {
    it('strips the status prefix off the reason the 80 failed scans carry', () => {
        expect(documentFailureReasonKey('409:document_number_is_not_extracted')).toBe('document_number_is_not_extracted');
    });

    it('names a front and back from two documents', () => {
        expect(documentFailureReasonKey('document_sides_mismatch')).toBe('document_sides_mismatch');
    });

    it('falls back rather than rendering an unrecognised or missing value verbatim', () => {
        expect(documentFailureReasonKey('409:some_new_backend_reason')).toBe('scan_failed');
        expect(documentFailureReasonKey(null)).toBe('unspecified');
        expect(documentFailureReasonKey('  ')).toBe('unspecified');
    });
});

describe('resolveCompareStatus & exact liveness boundary', () => {
    it('honors stored passed:false and compare_min_score on historical OpenCV failures', () => {
        const historicalFailedWithFlag = {
            documentValidation: { _id: 'dv1' },
            biometricValidation: { _id: 'bv1' },
            documentFace: { base64: 'x' },
            compareFaceVerification: {
                result: { score: 0.78, compare_min_score: 0.85, passed: false },
            },
            projectFlow: { liveness: { compareMinScore: 0.85, minScore: 0.65 } },
        } as unknown as AppRegistrationDetail;

        expect(resolveCompareStatus(historicalFailedWithFlag)).toBe('failed');
        expect(canRerunCompare(historicalFailedWithFlag)).toBe(true);

        const historicalFailedByStoredMin = {
            documentValidation: { _id: 'dv2' },
            biometricValidation: { _id: 'bv2' },
            compareFaceVerification: {
                result: { score: 0.78, compare_min_score: 0.85 },
            },
            projectFlow: { liveness: { compareMinScore: 0.85, minScore: 0.65 } },
        } as unknown as AppRegistrationDetail;

        expect(resolveCompareStatus(historicalFailedByStoredMin)).toBe('failed');
    });

    it('mirrors backend completeness by flagging livenessScore <= resolvedLivenessMin as livenessFailed', () => {
        const record = {
            status: 'NEEDS_MANUAL_VERIFICATION',
            documentValidation: { _id: 'dv1' },
            biometricValidation: { _id: 'bv1', livenessScore: 0.65 },
            person: { livenessScore: 0.65 },
            compareFaceVerification: { result: { score: 0.75, passed: true } },
            projectFlow: { steps: { document: 'mandatory', liveness: 'mandatory' }, liveness: { minScore: 0.65, compareMinScore: 0.7 } },
        } as unknown as AppRegistrationDetail;

        const reasons = buildManualVerificationReasons(record);
        expect(reasons.some((r) => r.key.endsWith('livenessFailed'))).toBe(true);
    });
});

describe('livenessScoreBand', () => {
    it('separates a capture that nearly passed from one that looks like a screen', () => {
        expect(livenessScoreBand(58, 65)).toBe('nearMiss');
        expect(livenessScoreBand(12, 65)).toBe('farMiss');
    });

    it('gives no band when either number is unknown', () => {
        expect(livenessScoreBand(null, 65)).toBeNull();
        expect(livenessScoreBand(58, null)).toBeNull();
    });
});

describe('retention detection helpers', () => {
    it('detects face no-storage via stamped retention metadata', () => {
        const record = {
            face: { retention: { mode: 'none' } },
        } as unknown as AppRegistrationDetail;

        expect(isFaceNoStorage(record)).toBe(true);
        expect(isFacePurged(record)).toBe(false);
    });

    it('detects face purged via stamped purgedAt date', () => {
        const record = {
            face: { retention: { mode: 'fixed_period', purgedAt: '2026-10-23T12:00:00Z' } },
        } as unknown as AppRegistrationDetail;

        expect(isFacePurged(record)).toBe(true);
        expect(isFaceNoStorage(record)).toBe(false);
    });

    it('infers face no-storage when no media was saved and project retention is none', () => {
        const record = {
            status: 'COMPLETED',
            currentStep: 'end',
            face: { base64: null, url: null },
            biometricValidation: { status: 'validated' },
        } as unknown as AppRegistrationDetail;

        const projectRetention = {
            enabled: true,
            mode: 'none' as const,
        };

        expect(isFaceNoStorage(record, projectRetention)).toBe(true);
    });

    it('detects document no-storage and purge status', () => {
        const noStorageDoc = {
            documentValidation: {
                status: 'validated',
                retention: { mode: 'none' },
            },
        } as unknown as AppRegistrationDetail;

        const purgedDoc = {
            documentValidation: {
                status: 'validated',
                retention: { mode: 'fixed_period', purgedAt: '2026-10-23T12:00:00Z' },
            },
        } as unknown as AppRegistrationDetail;

        expect(isDocNoStorage(noStorageDoc)).toBe(true);
        expect(isDocPurged(noStorageDoc)).toBe(false);

        expect(isDocPurged(purgedDoc)).toBe(true);
        expect(isDocNoStorage(purgedDoc)).toBe(false);
    });

    it('builds correct recordRetentionNotice for purged and no-storage records', () => {
        const purgedRecord = {
            face: { retention: { purgedAt: '2026-10-23T12:00:00Z' } },
        } as unknown as AppRegistrationDetail;

        const noticePurged = recordRetentionNotice(purgedRecord);
        expect(noticePurged?.type).toBe('purged');
        expect(noticePurged?.icon).toBe('heroicons_outline:trash');

        const noStorageRecord = {
            face: { retention: { mode: 'none' } },
        } as unknown as AppRegistrationDetail;

        const noticeNoStorage = recordRetentionNotice(noStorageRecord);
        expect(noticeNoStorage?.type).toBe('noStorage');
        expect(noticeNoStorage?.icon).toBe('heroicons_outline:shield-check');

        const normalRecord = {
            face: { url: 'https://cdn.example.com/selfie.jpg' },
        } as unknown as AppRegistrationDetail;

        expect(recordRetentionNotice(normalRecord)).toBeNull();
    });
});

describe('Normalized compare threshold preservation on flows', () => {
    it('preserves normalized flow thresholds cleanly across 0.60–0.95 without shrinking', () => {
        expect(calibrateArcFaceCompareThreshold(0.85)).toBe(0.85);
        expect(calibrateArcFaceCompareThreshold(0.9)).toBe(0.9);
        expect(calibrateArcFaceCompareThreshold(0.95)).toBe(0.95);
        expect(calibrateArcFaceCompareThreshold(0.65)).toBe(0.65);
        expect(calibrateArcFaceCompareThreshold(null)).toBe(0.75);
    });

    it('avoids false staleThreshold or faceCompareFailed reasons on 0.85 flows', () => {
        const record = {
            status: 'NEEDS_MANUAL_VERIFICATION',
            projectFlow: flow,
            compareFaceVerification: {
                result: { score: 0.88, compare_min_score: 0.85, passed: true },
            },
            biometricValidation: { status: 'validated', livenessScore: 0.82 },
        } as unknown as AppRegistrationDetail;

        expect(resolveCompareMinScoreUnit(record)).toBe(0.85);
        expect(compareMinScoreDisplayPercent(record)).toBe(85);
        const reasonKeys = buildManualVerificationReasons(record).map((r) => r.key);
        expect(reasonKeys).not.toContain('smartEnrollProjects.recordDetail.manualReason.staleThreshold');
        expect(reasonKeys).not.toContain('smartEnrollProjects.recordDetail.manualReason.faceCompareFailed');
    });

    it('still flags genuine mismatches and drifted flow thresholds', () => {
        const record = {
            status: 'NEEDS_MANUAL_VERIFICATION',
            projectFlow: { ...flow, liveness: { attemptLimit: 3, compareMinScore: 0.75, minScore: 0.65 } },
            compareFaceVerification: {
                result: { score: 0.72, compare_min_score: 0.6 },
            },
            biometricValidation: { status: 'validated', livenessScore: 0.82 },
        } as unknown as AppRegistrationDetail;

        const reasonKeys = buildManualVerificationReasons(record).map((r) => r.key);
        expect(reasonKeys).toContain('smartEnrollProjects.recordDetail.manualReason.staleThreshold');
        expect(reasonKeys).toContain('smartEnrollProjects.recordDetail.manualReason.faceCompareFailed');
    });
});

