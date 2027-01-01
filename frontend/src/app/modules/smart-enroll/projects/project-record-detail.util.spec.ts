import { describe, expect, it } from 'vitest';
import type { AppRegistrationDetail } from './smart-enroll-projects.types';
import {
    buildRecordChecklist,
    canReopenSkippedKyc,
    currentReviewerDecision,
    humanizeDocumentFieldValue,
    resolveRecordVerdict,
    resolveTabDotTone,
    type RecordChecklistInputs,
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

    it('offers a new link on a sign-up that skipped KYC only when its flow asks for an ID or a selfie', () => {
        const record = (status: string, steps?: object, olderSteps?: object) =>
            ({ status, projectFlow: { steps, onboardingSettings: { steps: olderSteps } } }) as unknown as AppRegistrationDetail;
        const optional = { document: 'optional', liveness: 'optional' };
        const skip = { document: 'skip', liveness: 'skip' };

        expect(canReopenSkippedKyc(record('COMPLETED_WITHOUT_KYC', optional))).toBe(true);
        expect(canReopenSkippedKyc(record('COMPLETED_WITHOUT_KYC', undefined, optional))).toBe(true);
        expect(canReopenSkippedKyc(record('COMPLETED_WITHOUT_KYC', skip, optional))).toBe(false);
        expect(canReopenSkippedKyc(record('COMPLETED_WITHOUT_KYC'))).toBe(false);
        expect(canReopenSkippedKyc(record('COMPLETED', optional))).toBe(false);
        expect(canReopenSkippedKyc(null)).toBe(false);
    });

    const passed: RecordChecklistInputs = {
        consentState: 'ok',
        emailState: 'ok',
        phoneState: 'ok',
        documentState: 'ok',
        biometricsState: 'ok',
        compareState: 'ok',
        nameState: 'ok',
        backgroundState: null,
        background: null,
        liveness: 'passed',
        comparePercent: 91,
        humanIdIssued: true,
        hasHumanIdFlow: true,
    };
    const record = (status: string, extra: Partial<AppRegistrationDetail> = {}) =>
        ({ _id: 'rec_1', status, ...extra }) as AppRegistrationDetail;
    const judge = (status: string, inputs: Partial<RecordChecklistInputs> = {}, extra: Partial<AppRegistrationDetail> = {}) => {
        const all = { ...passed, ...inputs };
        const checklist = buildRecordChecklist(record(status, extra), all);
        return {
            row: (key: string) => checklist.find((item) => item.key === key),
            verdict: resolveRecordVerdict(record(status, extra), checklist, all.compareState),
        };
    };
    const headline = (name: string) => `smartEnrollProjects.recordDetail.verdictRail.headline.${name}`;

    it('lists every check as passed on a clean record', () => {
        const checklist = buildRecordChecklist(record('COMPLETED'), passed);

        expect(checklist.map((item) => [item.key, item.tone])).toEqual([
            ['consent', 'ok'],
            ['contact', 'ok'],
            ['document', 'ok'],
            ['names', 'ok'],
            ['biometrics', 'ok'],
            ['humanId', 'ok'],
        ]);
        expect(judge('COMPLETED').verdict).toMatchObject({ tone: 'ok', titleKey: headline('completed'), byReviewer: false });
    });

    it('shows the failed face match, not the liveness score, and does not call the HumanID passed', () => {
        const { row, verdict } = judge('COMPLETED', { compareState: 'error', comparePercent: 50 });

        expect(row('biometrics')).toMatchObject({
            tone: 'error',
            detail: { key: 'smartEnrollProjects.recordDetail.checklist.faceMatchScore', params: { score: 50 } },
        });
        expect(row('humanId')).toMatchObject({
            tone: 'review',
            detail: { key: 'smartEnrollProjects.recordDetail.checklist.humanIdFaceMismatch' },
        });
        expect(verdict).toMatchObject({ tone: 'error', titleKey: headline('completedFace') });
    });

    it('names the check that contradicts a completed record', () => {
        expect(judge('COMPLETED', { nameState: 'error' }).verdict.titleKey).toBe(headline('completedNames'));
        expect(judge('COMPLETED', { nameState: 'error', compareState: 'error' }).verdict.titleKey).toBe(
            headline('completedFaceAndNames')
        );
        expect(judge('COMPLETED', { nameState: 'warn' }).verdict).toMatchObject({
            tone: 'review',
            titleKey: headline('completedCheck'),
        });
    });

    it('says what failed, and leaves the names row out when the flow has no names check', () => {
        expect(judge('FAILED', { compareState: 'error' }).verdict.titleKey).toBe(headline('failedFace'));
        expect(judge('FAILED', { documentState: 'error' }).verdict.titleKey).toBe(headline('failedDocument'));
        expect(judge('FAILED', { biometricsState: 'error', compareState: 'pending' }).verdict.titleKey).toBe(
            headline('failedSelfie')
        );
        expect(judge('NEEDS_MANUAL_VERIFICATION').verdict.titleKey).toBe(headline('review'));
        expect(judge('COMPLETED', { nameState: null }).row('names')).toBeUndefined();
    });

    it('says a check never ran once the sign-up is finished, and pending only while it can still run', () => {
        const never: Partial<RecordChecklistInputs> = { nameState: 'pending', humanIdIssued: false };
        const notChecked = { tone: 'pending', detail: { key: 'smartEnrollProjects.records.stageState.notChecked' } };

        expect(judge('COMPLETED', never).row('names')).toMatchObject(notChecked);
        expect(judge('EXPIRED', never).row('names')).toMatchObject(notChecked);
        expect(judge('COMPLETED', never).row('humanId')).toMatchObject({
            tone: 'pending',
            detail: { key: 'smartEnrollProjects.recordDetail.checklist.humanIdNotIssued' },
        });
        expect(judge('ONGOING', never).row('names')?.detail).toBeUndefined();
        expect(judge('COMPLETED', never).verdict.tone).toBe('ok');
    });

    it('asks for a look at an unverified contact only when somebody can act on it', () => {
        const contact = (status: string, state: 'warn' | 'info') =>
            judge(status, { emailState: state, phoneState: 'pending' }).row('contact');
        const notChecked = { key: 'smartEnrollProjects.records.stageState.notChecked' };

        expect(contact('ONGOING', 'warn')).toMatchObject({ tone: 'pending', detail: undefined });
        expect(contact('EXPIRED', 'warn')).toMatchObject({ tone: 'pending', detail: notChecked });
        expect(contact('NEEDS_MANUAL_VERIFICATION', 'warn')?.tone).toBe('review');
        expect(contact('COMPLETED', 'warn')?.tone).toBe('review');
        expect(contact('ONGOING', 'info')).toMatchObject({ tone: 'pending', detail: notChecked });
    });

    it('credits a reviewer only for the status they set', () => {
        const byStatus = { manualReviewLog: [{ reviewType: 'status', newStatus: 'COMPLETED' }] } as Partial<AppRegistrationDetail>;
        const byNames = { manualReviewLog: [{ reviewType: 'names', newStatus: 'COMPLETED' }] } as Partial<AppRegistrationDetail>;

        expect(judge('COMPLETED', {}, byStatus).verdict.byReviewer).toBe(true);
        expect(judge('FAILED', {}, byStatus).verdict.byReviewer).toBe(false);
        expect(judge('COMPLETED', {}, byNames).verdict.byReviewer).toBe(false);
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

describe('currentReviewerDecision', () => {
    const withLog = (status: string, manualReviewLog: unknown[]) =>
        ({ status, manualReviewLog }) as unknown as Parameters<typeof currentReviewerDecision>[0];

    it('gives the last status decision while it still holds, and skips name decisions', () => {
        const approved = { newStatus: 'COMPLETED', note: 'ok' };
        const names = { reviewType: 'names', newStatus: 'COMPLETED' };
        expect(currentReviewerDecision(withLog('COMPLETED', [{ newStatus: 'FAILED' }, approved, names]))).toBe(approved);
        expect(currentReviewerDecision(withLog('NEEDS_MANUAL_VERIFICATION', [approved]))).toBeNull();
        expect(currentReviewerDecision(withLog('COMPLETED', []))).toBeNull();
        expect(currentReviewerDecision(null)).toBeNull();
    });
});
