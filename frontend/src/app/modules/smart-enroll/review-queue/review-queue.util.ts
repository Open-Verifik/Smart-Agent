import { buildManualVerificationReasons } from '../projects/app-registration-record.utils';
import type { AppRegistrationDetail } from '../projects/smart-enroll-projects.types';

export interface ReviewQueueReason {
    key: string;
    params?: Record<string, unknown>;
}

/** What `buildManualVerificationReasons` reads, and nothing heavier: photos stay on the server. */
export const REVIEW_QUEUE_POPULATE_SELECTS: Record<string, string> = {
    project: 'name',
    projectFlow:
        'liveness onboardingSettings.document onboardingSettings.liveness documents.criminalHistoryVerification',
    informationValidation: 'fullName firstName lastName email phone',
    documentValidation:
        'status documentType documentCategory manualVerificationReason fullNameMatchPercentage scoreValidated imageValidated manualNameReview criminalData retention',
    documentFace: '_id',
    biometricValidation: 'status livenessScore',
    compareFaceVerification: 'result.score result.passed result.compare_min_score',
    person: 'livenessScore',
};

/** The record page's reasons, in a wording short enough for a table row. */
export const buildQueueReasons = (record: AppRegistrationDetail): ReviewQueueReason[] =>
    buildManualVerificationReasons(record).map(({ key, params }) => ({
        key: `reviewQueue.reason.${key.split('.').pop()}`,
        params,
    }));
