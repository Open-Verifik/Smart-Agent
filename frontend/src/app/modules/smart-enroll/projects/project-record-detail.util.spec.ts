import { describe, expect, it } from 'vitest';
import type { AppRegistrationDetail } from './smart-enroll-projects.types';
import {
    buildRecordChecklist,
    computeRecordVerdictRing,
    humanizeDocumentFieldValue,
    resolveTabDotTone,
} from './project-record-detail.util';

describe('project-record-detail.util', () => {
    it('humanizes raw document metadata values while preserving short official codes', () => {
        expect(humanizeDocumentFieldValue('documentCategory', 'government_id')).toBe('Government ID');
        expect(humanizeDocumentFieldValue('documentCategory', 'proof_of_address')).toBe('Proof of Address');
        expect(humanizeDocumentFieldValue('inputMethod', 'CAMERA')).toBe('Mobile Camera');
        expect(humanizeDocumentFieldValue('inputMethod', 'UPLOAD')).toBe('File Upload');
        expect(humanizeDocumentFieldValue('status', 'ACTIVE')).toBe('Active');
        expect(humanizeDocumentFieldValue('documentType', 'cc')).toBe('CC');
        expect(humanizeDocumentFieldValue('country', 'Colombia')).toBe('Colombia');
    });

    it('builds the 5-stage verification checklist and computes radial verdict rings', () => {
        const completedRecord: AppRegistrationDetail = { _id: 'rec_1', status: 'COMPLETED' };
        const completedList = buildRecordChecklist(completedRecord, {
            consentState: 'ok',
            emailState: 'ok',
            phoneState: 'ok',
            documentState: 'ok',
            biometricsState: 'ok',
            compareState: 'ok',
            livenessPercent: 99,
            humanIdIssued: true,
            hasHumanIdFlow: true,
        });
        expect(completedList.map((i) => [i.key, i.tone])).toEqual([
            ['consent', 'ok'],
            ['contact', 'ok'],
            ['document', 'ok'],
            ['biometrics', 'ok'],
            ['humanId', 'ok'],
        ]);
        expect(completedList[3].detailText).toBe('99%');
        expect(computeRecordVerdictRing(completedRecord, completedList)).toMatchObject({
            percent: 100,
            tone: 'ok',
        });

        const failedRecord: AppRegistrationDetail = { _id: 'rec_2', status: 'FAILED' };
        const failedList = buildRecordChecklist(failedRecord, {
            consentState: 'ok',
            emailState: 'ok',
            phoneState: 'pending',
            documentState: 'ok',
            biometricsState: 'ok',
            compareState: 'error',
            livenessPercent: 90,
            humanIdIssued: false,
            hasHumanIdFlow: true,
        });
        expect(failedList.find((i) => i.key === 'biometrics')?.tone).toBe('error');
        expect(failedList.find((i) => i.key === 'humanId')?.tone).toBe('error');
        const failedRing = computeRecordVerdictRing(failedRecord, failedList);
        expect(failedRing.tone).toBe('error');
        expect(failedRing.percent).toBe(60);

        const reviewRecord: AppRegistrationDetail = { _id: 'rec_3', status: 'NEEDS_MANUAL_VERIFICATION' };
        const reviewList = buildRecordChecklist(reviewRecord, {
            consentState: 'ok',
            emailState: 'ok',
            phoneState: 'ok',
            documentState: 'warn',
            biometricsState: 'ok',
            compareState: 'ok',
            livenessPercent: 93,
            humanIdIssued: false,
            hasHumanIdFlow: false,
        });
        expect(reviewList).toHaveLength(4);
        const reviewRing = computeRecordVerdictRing(reviewRecord, reviewList);
        expect(reviewRing.tone).toBe('review');
        expect(reviewRing.percent).toBeGreaterThanOrEqual(55);
    });

    it('resolves tab dot indicators cleanly for document, biometrics, and names tabs', () => {
        expect(
            resolveTabDotTone('biometrics', {
                documentState: 'ok',
                biometricsState: 'ok',
                compareState: 'error',
                nameState: 'pending',
            })
        ).toBe('error');
        expect(
            resolveTabDotTone('document', {
                documentState: 'warn',
                biometricsState: 'ok',
                compareState: 'ok',
                nameState: 'pending',
            })
        ).toBe('review');
        expect(
            resolveTabDotTone('overview', {
                documentState: 'ok',
                biometricsState: 'ok',
                compareState: 'ok',
                nameState: 'ok',
            })
        ).toBeNull();
    });
});
