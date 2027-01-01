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

    /** A sign-up that passed every check, as the list gets it. */
    const passedRow = (extra: Partial<AppRegistrationRow> = {}): AppRegistrationRow =>
        ({
            _id: '1',
            status: 'COMPLETED',
            currentStep: 'end',
            email: 'camila@demo.verifik.co',
            emailValidation: { email: 'camila@demo.verifik.co', status: 'validated' },
            projectFlow: { signUpForm: { emailGateway: 'mailgun', phoneGateway: 'sms' } },
            informationValidation: { fullName: 'Camila Vargas' },
            documentValidation: { _id: 'doc_1', status: 'ACTIVE', documentType: 'CC', OCRExtraction: { 'Full Name': 'CAMILA VARGAS' } },
            documentFace: 'face_1',
            face: { base64: 'x' },
            biometricValidation: { status: 'validated', livenessScore: 0.94 },
            compareFaceVerification: { status: 'success', result: { score: 0.89, passed: true } },
            zelfKey: { issued: true, recordId: 'zk_123' },
            ...extra,
        }) as AppRegistrationRow;
    const bar = (row: AppRegistrationRow) => computeVerificationChecks(row).stages.map((s) => s.state);
    const panel = (row: AppRegistrationRow) =>
        Object.fromEntries(
            computeVerificationChecks(row).checks.map((s) => [s.key, s.stateKey.split('.').pop()])
        );

    it('reads scores and passed checks of a completed sign-up', () => {
        const summary = computeVerificationChecks(passedRow());
        expect(summary).toMatchObject({ progressPercent: 100, livenessPercent: 94, comparePercent: 89, humanIdIssued: true });
        expect(bar(passedRow())).toEqual(['passed', 'passed', 'passed', 'passed']);
    });

    it.each(['document', 'end', 'liveness', 'adminOverride', '1'])(
        'tells the checks from their answers when the sign-up is on step %s',
        (currentStep) => {
            expect(bar(passedRow({ currentStep, status: 'FAILED' }))).toEqual(['passed', 'passed', 'passed', 'failed']);
            expect(bar(passedRow({ currentStep, status: 'NEEDS_MANUAL_VERIFICATION' }))).toEqual([
                'passed',
                'passed',
                'passed',
                'review',
            ]);
        }
    );

    it('shows a check that failed, also on a sign-up that somebody approved', () => {
        const noMatch = { compareFaceVerification: { result: { score: 0.5, passed: false } } };
        expect(bar(passedRow(noMatch))).toEqual(['passed', 'passed', 'failed', 'passed']);
        expect(bar(passedRow({ ...noMatch, status: 'FAILED' }))).toEqual(['passed', 'passed', 'failed', 'failed']);
        expect(
            bar(passedRow({ status: 'FAILED', documentValidation: null, failedDocumentValidations: ['doc_0'] }))
        ).toEqual(['passed', 'failed', 'passed', 'failed']);
        // A retry that passed is a pass.
        expect(bar(passedRow({ failedDocumentValidations: ['doc_0'] }))[1]).toBe('passed');
    });

    it('says pending only while a check can still run', () => {
        const waiting: Partial<AppRegistrationRow> = {
            currentStep: 'signUpForm',
            emailValidation: { email: 'carlos@demo.verifik.co', status: 'sent' },
            documentValidation: null,
            biometricValidation: undefined,
            compareFaceVerification: null,
        };
        const states = (status: string) => panel(passedRow({ ...waiting, status }));

        expect(states('ONGOING')).toEqual({ contact: 'pending', document: 'pending', biometrics: 'pending', outcome: 'pending' });
        expect(computeVerificationChecks(passedRow({ ...waiting, status: 'ONGOING' })).progressPercent).toBe(0);
        expect(states('EXPIRED')).toEqual({
            contact: 'notChecked',
            document: 'notChecked',
            biometrics: 'notChecked',
            outcome: 'EXPIRED',
        });
        expect(bar(passedRow({ ...waiting, status: 'COMPLETED_WITHOUT_KYC' }))).toEqual([
            'pending',
            'skipped',
            'skipped',
            'passed',
        ]);
    });

    it('does not wait for a contact code the project never sends', () => {
        const flow = { projectFlow: { signUpForm: { emailGateway: 'none' } } } as unknown as Partial<AppRegistrationRow>;
        const row = passedRow({ ...flow, status: 'ONGOING', emailValidation: undefined });
        expect(panel(row)['contact']).toBe('notChecked');
    });

    it('adds names and background check when they have something to say', () => {
        const doc = passedRow().documentValidation as Record<string, unknown>;
        const withDoc = (status: string, extra: Record<string, unknown>) =>
            passedRow({ status, documentValidation: { ...doc, ...extra } });
        const checkedNames = { scoreValidated: true, imageValidated: true };
        const otherName = { OCRExtraction: { 'Full Name': 'MARI FALQUEZ' } };
        const local = (foundRecords: boolean) => ({ criminalData: { local: { sources: { a: { success: true, foundRecords } } } } });

        expect(panel(passedRow())).not.toHaveProperty('names');
        expect(panel(withDoc('FAILED', { ...checkedNames, namesMatch: false }))['names']).toBe('namesMismatch');
        expect(panel(withDoc('COMPLETED', { ...checkedNames, fullNameMatchPercentage: 100 }))['names']).toBe('passed');
        expect(panel(withDoc('FAILED', otherName))['names']).toBe('review');
        expect(panel(withDoc('NEEDS_MANUAL_VERIFICATION', otherName))['names']).toBe('review');
        expect(panel(withDoc('COMPLETED', otherName))).not.toHaveProperty('names');

        expect(panel(withDoc('FAILED', local(true)))['background']).toBe('found');
        expect(panel(withDoc('COMPLETED', local(false)))['background']).toBe('passed');
        expect(bar(withDoc('FAILED', local(true)))).toHaveLength(4);
        expect(extractRiskSignals(withDoc('FAILED', local(true))).map((s) => s.code)).toEqual(['background_hit']);
        expect(
            extractRiskSignals(withDoc('FAILED', { ...checkedNames, namesMatch: false })).map((s) => s.code)
        ).toEqual(['name_mismatch']);
    });

    it('flags an ID that is a photo of a screen and a name that is not the one on the ID', () => {
        const doc = passedRow().documentValidation as Record<string, unknown>;
        const withDoc = (extra: Record<string, unknown>) =>
            passedRow({ status: 'FAILED', documentValidation: { ...doc, ...extra } });
        const codes = (row: AppRegistrationRow) => extractRiskSignals(row).map((s) => s.code);

        expect(panel(withDoc({ documentLiveness: { isLive: false } }))['document']).toBe('review');
        expect(codes(withDoc({ documentLiveness: { isLive: false } }))).toEqual(['doc_issue']);
        expect(panel(withDoc({ documentLiveness: { isLive: true } }))['document']).toBe('passed');
        expect(codes(withDoc({ documentLiveness: { isLive: true } }))).toEqual([]);
        expect(codes(withDoc({ OCRExtraction: { 'Full Name': 'MARI FALQUEZ' } }))).toEqual(['name_mismatch']);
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
