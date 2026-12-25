import { DateTime } from 'luxon';
import { describe, expect, it } from 'vitest';
import type { AppRegistrationFunnel, AppRegistrationRow } from '../smart-enroll-projects.types';
import {
    computeVerificationChecks,
    extractRiskSignals,
    formatRelativeTimestamp,
    resolveEnrolleeDocumentTag,
    resolveEnrolleeHeadline,
    resolveEnrolleeInitials,
    resolveEnrolleeName,
    resolveStatusTone,
    summarizeFunnelMetrics,
} from './project-records.util';

describe('project-records.util', () => {
    it('resolves enrollee display name across explicit name, informationValidation, and fallback headline', () => {
        const withName: AppRegistrationRow = {
            _id: '507f1f77bcf86cd799439011',
            name: 'Camila Vargas',
            emailValidation: { email: 'camila@demo.verifik.co' },
        };
        expect(resolveEnrolleeName(withName)).toBe('Camila Vargas');
        expect(resolveEnrolleeInitials(withName)).toBe('CV');
        expect(resolveEnrolleeHeadline(withName)).toEqual({
            primary: 'Camila Vargas',
            secondary: 'camila@demo.verifik.co',
            hasExplicitName: true,
        });

        const withInfoOnly: AppRegistrationRow = {
            _id: '507f1f77bcf86cd799439012',
            informationValidation: { firstName: 'Mateo', lastName: 'Rojas', documentType: 'CC', documentNumber: '1015883940', country: 'Colombia' },
            email: 'mateo@demo.verifik.co',
        };
        expect(resolveEnrolleeName(withInfoOnly)).toBe('Mateo Rojas');
        expect(resolveEnrolleeDocumentTag(withInfoOnly)).toEqual({
            docType: 'CC',
            docNumber: '1015883940',
            country: 'Colombia',
            label: 'CC · 1015883940',
        });

        const emailOnly: AppRegistrationRow = {
            _id: '507f1f77bcf86cd799439013',
            emailValidation: { email: 'valentina.started@demo.verifik.co' },
            phoneValidation: { countryCode: '+57', phone: '3000000021' },
        };
        expect(resolveEnrolleeName(emailOnly)).toBeNull();
        expect(resolveEnrolleeInitials(emailOnly)).toBe('VA');
        expect(resolveEnrolleeHeadline(emailOnly)).toEqual({
            primary: 'valentina.started@demo.verifik.co',
            secondary: '+57 3000000021',
            hasExplicitName: false,
        });
    });

    it('computes 4-stage KYC verification checks and biometric/compare scores across statuses', () => {
        const completedRow: AppRegistrationRow = {
            _id: '1',
            status: 'COMPLETED',
            currentStep: 'end',
            emailValidation: { email: 'camila@demo.verifik.co', status: 'validated' },
            biometricValidation: { status: 'validated', livenessScore: 0.94 },
            compareFaceVerification: { status: 'validated', result: { score: 0.89, passed: true } },
            zelfKey: { issued: true, recordId: 'zk_123' },
        };
        const completedSummary = computeVerificationChecks(completedRow);
        expect(completedSummary.progressPercent).toBe(100);
        expect(completedSummary.livenessPercent).toBe(94);
        expect(completedSummary.comparePercent).toBe(89);
        expect(completedSummary.humanIdIssued).toBe(true);
        expect(completedSummary.stages.map((s) => s.state)).toEqual(['passed', 'passed', 'passed', 'passed']);

        const docReviewRow: AppRegistrationRow = {
            _id: '2',
            status: 'NEEDS_MANUAL_VERIFICATION',
            currentStep: 'document',
            emailValidation: { email: 'andres@demo.verifik.co', status: 'validated' },
        };
        const reviewSummary = computeVerificationChecks(docReviewRow);
        expect(reviewSummary.stages.map((s) => s.state)).toEqual(['passed', 'review', 'pending', 'review']);
        expect(reviewSummary.progressPercent).toBe(40);

        const livenessFailRow: AppRegistrationRow = {
            _id: '3',
            status: 'FAILED',
            currentStep: 'liveness',
            emailValidation: { email: 'mari@demo.verifik.co', status: 'validated' },
            biometricValidation: { status: 'failed', livenessScore: 0.42 },
            compareFaceVerification: { status: 'failed', result: { score: 0.51, passed: false } },
        };
        const failSummary = computeVerificationChecks(livenessFailRow);
        expect(failSummary.stages.map((s) => s.state)).toEqual(['passed', 'passed', 'failed', 'failed']);
        expect(failSummary.livenessPercent).toBe(42);
        expect(failSummary.comparePercent).toBe(51);
        expect(failSummary.progressPercent).toBe(50);

        const skippedRow: AppRegistrationRow = {
            _id: '4',
            status: 'COMPLETED_WITHOUT_KYC',
            currentStep: 'skipKYC',
        };
        expect(computeVerificationChecks(skippedRow).stages.map((s) => s.state)).toEqual([
            'passed',
            'skipped',
            'skipped',
            'passed',
        ]);
        expect(computeVerificationChecks(skippedRow).progressPercent).toBe(100);

        const earlyStartedRow: AppRegistrationRow = {
            _id: '5',
            status: 'STARTED',
            currentStep: 'instructions',
            emailValidation: { email: 'valentina@demo.verifik.co' },
            informationValidation: { country: 'Colombia' },
        };
        expect(computeVerificationChecks(earlyStartedRow).stages.map((s) => s.state)).toEqual([
            'pending',
            'pending',
            'pending',
            'pending',
        ]);
        expect(computeVerificationChecks(earlyStartedRow).progressPercent).toBe(0);

        const ongoingSignupRow: AppRegistrationRow = {
            _id: '6',
            status: 'ONGOING',
            currentStep: 'signUpForm',
            emailValidation: { email: 'carlos@demo.verifik.co' },
            informationValidation: { country: 'Colombia' },
        };
        expect(computeVerificationChecks(ongoingSignupRow).stages.map((s) => s.state)).toEqual([
            'passed',
            'pending',
            'pending',
            'pending',
        ]);
        expect(computeVerificationChecks(ongoingSignupRow).progressPercent).toBe(25);
    });

    it('shows a failed face match on a completed record instead of four passed steps', () => {
        const row: AppRegistrationRow = {
            _id: '7',
            status: 'COMPLETED',
            currentStep: 'end',
            biometricValidation: { status: 'validated', livenessScore: 0.78 },
            compareFaceVerification: { result: { score: 0.5, passed: false } },
            failedBiometricValidations: ['bio_1'],
        };
        const states = (r: AppRegistrationRow) => computeVerificationChecks(r).stages.map((s) => s.state);

        expect(states(row)).toEqual(['passed', 'passed', 'failed', 'passed']);
        expect(states({ ...row, compareFaceVerification: { result: { score: 0.9, passed: true } } })).toEqual([
            'passed',
            'passed',
            'passed',
            'passed',
        ]);
    });

    it('never uses flat yellowish/amber alert tokens for status tones', () => {
        const statuses = [
            'STARTED',
            'ONGOING',
            'COMPLETED',
            'COMPLETED_WITHOUT_KYC',
            'NEEDS_MANUAL_VERIFICATION',
            'FAILED',
            'EXPIRED',
        ];
        for (const status of statuses) {
            const tone = resolveStatusTone(status);
            expect(tone.pillClass).not.toMatch(/\bbg-(amber|yellow)-50(?![0-9])/);
            expect(tone.pillClass).not.toMatch(/\bborder-(amber|yellow)-200/);
        }
    });

    it('summarizes project funnel metrics cleanly', () => {
        const funnel: AppRegistrationFunnel = {
            total: 12,
            byStatus: [
                { label: 'COMPLETED', count: 3 },
                { label: 'COMPLETED_WITHOUT_KYC', count: 1 },
                { label: 'NEEDS_MANUAL_VERIFICATION', count: 1 },
                { label: 'FAILED', count: 5 },
                { label: 'ONGOING', count: 1 },
                { label: 'STARTED', count: 1 },
            ],
            byCurrentStep: [],
            documentFailures: [],
            livenessFailures: [],
        };
        expect(summarizeFunnelMetrics(funnel)).toEqual({
            total: 12,
            completed: 4,
            needsReview: 1,
            failed: 5,
            inProgress: 2,
            completionRatePercent: 33,
            statusCounts: {
                COMPLETED: 3,
                COMPLETED_WITHOUT_KYC: 1,
                NEEDS_MANUAL_VERIFICATION: 1,
                FAILED: 5,
                ONGOING: 1,
                STARTED: 1,
            },
        });
    });

    it('extracts concise reviewer risk signals without flat amber styling', () => {
        const cleanCompleted: AppRegistrationRow = {
            _id: '10',
            status: 'COMPLETED',
            currentStep: 'end',
            biometricValidation: { status: 'validated', livenessScore: 0.98 },
            compareFaceVerification: { result: { score: 0.96, passed: true } },
        };
        expect(extractRiskSignals(cleanCompleted)).toEqual([]);

        const multiFlagged: AppRegistrationRow = {
            _id: '11',
            status: 'FAILED',
            currentStep: 'liveness',
            biometricValidation: { status: 'failed', livenessScore: 0.45 },
            compareFaceVerification: { result: { score: 0.41, passed: false } },
            failedDocumentValidations: ['doc_1'],
            redFlags: 2,
        };
        const signals = extractRiskSignals(multiFlagged);
        expect(signals.map((s) => s.code)).toEqual(['face_mismatch', 'low_liveness', 'doc_issue', 'red_flags']);
        for (const s of signals) {
            expect(s.chipClass).not.toMatch(/\bbg-(amber|yellow)-50(?![0-9])/);
        }

        const reviewRow: AppRegistrationRow = {
            _id: '12',
            status: 'NEEDS_MANUAL_VERIFICATION',
            currentStep: 'document',
        };
        expect(extractRiskSignals(reviewRow).map((s) => s.code)).toEqual(['manual_review']);
    });

    it('formats relative timestamps deterministically', () => {
        const now = DateTime.fromISO('2026-12-15T18:00:00Z');
        expect(formatRelativeTimestamp('2026-12-15T17:59:40Z', now)).toBe('Just now');
        expect(formatRelativeTimestamp('2026-12-15T17:45:00Z', now)).toBe('15m ago');
        expect(formatRelativeTimestamp('2026-12-15T15:00:00Z', now)).toBe('3h ago');
        expect(formatRelativeTimestamp('2026-12-14T12:00:00Z', now)).toMatch(/^Yesterday, /);
        expect(formatRelativeTimestamp('2026-12-10T16:00:00Z', now)).toMatch(/^Dec 10, /);
    });
});
